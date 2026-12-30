import { randomUUID } from 'node:crypto';
import type { ReadAttempt } from '../scheduling/read-observation';
import { workflowComparison } from './workflow-comparison';
import { projectOwnerQuery } from '../triage/github-cutoff';
import { boardStatusIdentity, issueBoardValue } from './issue-board-value';
import { command } from '../workers/process';
import type { Store } from '../store/store';
import { githubInventoryMatchesProject, type GitHubBoard, type GitHubPR, type GitHubState, type Ticket } from '../../src/shared';
import { withGitHubSource } from './call-scope';
import { listedOpenIssues } from './open-issue-list';
import { readOpenPRs } from './pr-observation-graphql';
import { graphqlPR } from './pr-observation-shape';
import { checkProvenance } from './check-provenance';
import { terminalPRs } from './pr-transitions';
import { GRAPHQL_WORK, type QuotaGate, type QuotaHold } from './quota-governor';
import { heldBy, quotaCheck, type QuotaCheck } from './quota-hold';
import { boardReadFailure } from './board-read-failure';
import { PRInventoryError } from './pr-inventory-error';
import { rememberSupersededProofs } from '../knowledge/sharing/committed-proof';
import { rememberProviderRecoverySuccess } from '../conversations/provider-refresh';

export class GitHubMonitor {
  polling=false;
  constructor(public store:Store,private execute:typeof command=command,private quota?:QuotaGate){}
  async api(path:string,paginate=false):Promise<any>{
    const args=['api',`repos/${this.store.project.repository}/${path}`];
    if(paginate)args.push('--paginate','--slurp');
    const data=JSON.parse(await this.execute('gh',args,{cwd:this.store.project.repo,timeout:60000,readOnly:true}));
    return paginate?data.flat():data;
  }
  /**
   * `check` is a background caller's quota check, asked before each page; a hold it raises is rethrown, never a board
   * error. A page's stated rate-limit refusal is kept for this read's diagnostic (`./board-read-failure.ts`) and its
   * text told once to `onGitHubRefusal`. `onFirstPage` timestamps the first admitted page at runner invocation.
   */
  async board(check?:QuotaCheck,onGitHubRefusal?:(message:string)=>void,onFirstPage?:()=>void):Promise<GitHubBoard|undefined>{
    const config=this.store.project.githubProject;if(!config)return;
    const saved=this.store.state.github?.board,previous=saved?.url===config.url?saved:undefined;
    let refusal:string|undefined;
    const refused=(message:string)=>{refusal=message;onGitHubRefusal?.(message);};
    try{
      let after:string|null=null,board:GitHubBoard|undefined,firstIdentity:string|undefined,consistent=true;
      const cursors=new Set<string>();
      do{
        check?.();
        const query=`query($owner:String!,$number:Int!,$after:String){rateLimit{cost} ${projectOwnerQuery(config.url, '$owner')}{projectV2(number:$number){id title url shortDescription readme fields(first:100){nodes{... on ProjectV2SingleSelectField{id name options{id name}}} pageInfo{hasNextPage}} items(first:100,after:$after){nodes{id isArchived fieldValues(first:100){nodes{... on ProjectV2ItemFieldSingleSelectValue{id updatedAt optionId name field{... on ProjectV2SingleSelectField{id name}}}} pageInfo{hasNextPage}} content{... on Issue{number title url state repository{nameWithOwner}}}} pageInfo{hasNextPage endCursor}}}}}`;
        const args=['api','graphql','-f',`query=${query}`,'-f',`owner=${config.owner}`,'-F',`number=${config.number}`];
        if(after)args.push('-f',`after=${after}`);
        if(after===null)onFirstPage?.();
        const response=JSON.parse(await this.execute('gh',args,{cwd:this.store.project.repo,timeout:60000,readOnly:true,onGitHubRefusal:refused}));
        if(response.errors?.length)throw new Error(response.errors.map((e:any)=>e.message).join('; '));
        const p=response.data?.user?.projectV2;if(!p)throw new Error(`${this.store.project.name} project is unavailable`);
        if(p.fields.pageInfo.hasNextPage)throw new Error('Project field pagination is incomplete');
        const status=p.fields.nodes.find((f:any)=>f?.name==='Status');
        if(!status?.options?.length)throw new Error('Project Status lanes are unavailable');
        board??={projectId:p.id,title:p.title,url:p.url,description:p.shortDescription||'',readme:p.readme||'',observedAt:new Date().toISOString(),error:'',lanes:status.options.map((o:any)=>o.name),items:[]};
        const identity=p.url===config.url ? boardStatusIdentity(p) : undefined;
        const key=JSON.stringify(identity);
        if(after===null)firstIdentity=key;
        else if(key!==firstIdentity)consistent=false;
        for(const item of p.items.nodes){
          if(item.fieldValues.pageInfo.hasNextPage)throw new Error('Project item fields are incomplete');
          const issue=item.content;if(!issue?.repository || item.isArchived === true)continue;
          const pickupBoard=issueBoardValue(identity,item);
          const priority=config.priorityFieldId && item.fieldValues.nodes.find((value:any)=>value.field?.id===config.priorityFieldId)?.name;
          board.items.push({...(pickupBoard && {pickupBoard}),...(priority && {priority}),id:item.id,number:issue.number,title:issue.title,url:issue.url,repository:issue.repository.nameWithOwner,state:issue.state,status:item.fieldValues.nodes.find((v:any)=>v.field?.name==='Status')?.name||'No status'});
        }
        const next=p.items.pageInfo;
        if(this.store.state.coordination?.triage?.enabled && typeof next?.hasNextPage !== 'boolean')
          throw new Error('Project item pagination lacks an explicit terminal result');
        if(next.hasNextPage&&(typeof next.endCursor !== 'string'||!next.endCursor.trim()||cursors.has(next.endCursor)))throw new Error('Project item pagination did not advance');
        if(next.hasNextPage)cursors.add(next.endCursor);
        after=next.hasNextPage?next.endCursor:null;
      }while(after);
      if(this.store.state.coordination?.triage?.enabled &&
        (!consistent || !firstIdentity || this.store.state.coordination.triage.githubCutoff && board?.projectId !== this.store.state.coordination.triage.githubCutoff.project || board?.url !== config.url || new Set(board?.items.map(item => item.id)).size !== board?.items.length))
        throw new Error('Project board identity or membership was incomplete');
      if(!consistent)for(const item of board!.items)delete item.pickupBoard;
      return board;
    }catch(e){if(heldBy(e))throw e;return {...previous,title:previous?.title||this.store.project.name,url:config.url,description:previous?.description||'',readme:previous?.readme||'',observedAt:previous?.observedAt||'',lanes:previous?.lanes||[],items:previous?.items||[],error:boardReadFailure(e,refusal)};}
  }
  /**
   * Counted as `monitor` in the Office's GitHub call ledger, whoever asks for it. It reads GraphQL, so it asks for
   * both resources on entry, before each GraphQL page and before publishing. A hold is returned with the prior
   * observation, time, status and error intact.
   */
  async poll(attempt?:ReadAttempt):Promise<QuotaHold|undefined>{
    const held=this.quota?.hold(GRAPHQL_WORK);if(held)return held;
    try{await withGitHubSource('monitor',()=>this.observe(attempt),{project:this.store.project.id});}
    catch(e){const hold=heldBy(e);if(hold)return hold;throw e;}
  }
  private async observe(attempt?:ReadAttempt){
    if(this.polling)return;this.polling=true;
    const {id:project,repository}=this.store.project;
    const origin={project,repository,...(attempt?.requestId && {requestId:attempt.requestId})};
    const standing=this.store.state.github&&{status:this.store.state.github.status,error:this.store.state.github.error};
    const prior=this.store.state.github??={status:'idle',observedAt:'',error:'',issues:[],prs:[],runs:[]};
    const predecessor=githubInventoryMatchesProject({github:prior,project:this.store.project})?prior:undefined;
    prior.status='working';this.store.save();
    const check=quotaCheck(this.store.project,this.quota);
    try{
      // The open PRs come from one complete GraphQL inventory (./pr-observation-graphql.ts); a PR it no longer lists
      // gets its terminal REST read (./pr-transitions.ts). A missing or failed page blocks the observation instead of replacing it.
      // The open issues ride the inventory's first page (./open-issue-list.ts). Only a page that cannot prove its list
      // complete is followed, once both reads have succeeded and the open PRs are projected, by the checked REST list;
      // the two are never mixed.
      let listed:ReturnType<typeof listedOpenIssues>;
      const checks=checkProvenance(this.store.project.repository.toLowerCase(),prior);
      // The first GraphQL page can already contain checks, even if later pages are slow.
      const startedAt=new Date().toISOString();
      const results=await Promise.allSettled([
        readOpenPRs(this.store,this.execute,check,repository=>{listed=listedOpenIssues(repository,this.store.project.repository);}),this.api('actions/runs?per_page=100'),
      ]);
      for(const r of results)if(r.status==='rejected')throw r.reason;
      const [open,runs]=results.map(r=>(r as PromiseFulfilledResult<any>).value);
      const openPRs:GitHubPR[]=open.map((pr:Parameters<typeof graphqlPR>[0])=>{
        checks.record(pr.node.number,pr.node.headRefOid,startedAt);
        return graphqlPR(pr);
      });
      const issues:any[]=listed??(check(),await this.api('issues?state=open&per_page=100',true));
      const prs:GitHubPR[]=[...openPRs,...await terminalPRs(predecessor?.prs??[],new Set(openPRs.map(p=>p.number)),(path,paginate)=>this.api(path,paginate),check,checks)];
      const observedAt=new Date().toISOString();
      const allIssues=issues.filter((i:any)=>!i.pull_request);
      for(const old of predecessor?.issues??[])if(old.state==='open'&&!allIssues.some((i:any)=>i.number===old.number)){check();allIssues.push(await this.api(`issues/${old.number}`));}
      // A refused board page has already started the shared hold, so the check below holds; the refusal is still a
      // failed read of this observation, recorded with the board's diagnostic, and later held polls keep it.
      let boardRefusal:string|undefined;
      const board=await this.board(check,message=>{boardRefusal=message;});
      try{check();}
      catch(e){
        if(heldBy(e)&&board?.error&&boardRefusal!==undefined)throw new Error(board.error.includes(boardRefusal)?board.error:`${boardRefusal} ${board.error}`);
        throw e;
      }
      const state:GitHubState={status:'idle',observedAt,inventoryOrigin:origin,error:'',prs,checkProvenance:checks.byPR,board,issues:allIssues.map((i:any)=>({number:i.number,key:`GH-${i.number}`,title:i.title,state:i.state,url:i.html_url,updatedAt:i.updated_at})),
        runs:runs.workflow_runs.map((r:any)=>({id:r.id,workflowId:r.workflow_id,comparison:workflowComparison(r),name:r.name||r.display_title,status:r.status,conclusion:r.conclusion||'',head:r.head_sha,branch:r.head_branch,event:r.event,attempt:r.run_attempt,url:r.html_url,createdAt:r.created_at,updatedAt:r.updated_at,startedAt:r.run_started_at||''}))};
      if(!attempt&&!board?.error)state.directObservation={project,repository,observedAt};
      rememberSupersededProofs(this.store, [...prior.runs, ...state.runs]);
      this.store.state.github=state;
      if(state.directObservation)rememberProviderRecoverySuccess(this.store.state,this.store.project,this.store.clock.now());
      for(const issue of state.issues){
        const existing=this.store.state.tickets.find(t=>t.key===issue.key);
        if(existing){Object.assign(existing,{summary:issue.title,status:issue.state,updated:issue.updatedAt,observedAt});continue;}
        if(issue.state!=='open')continue;
        this.store.state.tickets.push({key:issue.key,summary:issue.title,type:'GitHub issue',status:issue.state,statusId:'',assignee:'',subtask:false,boardMember:true,url:issue.url,updated:issue.updatedAt,stage:'mailbox',activity:'waiting',blocker:'',runId:'',attempt:0,commit:'',branch:'',worktree:'',previewUrl:'',prId:0,results:{},findings:[],evidence:[],pilot:false,observedAt} satisfies Ticket);
      }
      this.store.emit('github-observed',`GitHub: ${state.issues.filter(i=>i.state==='open').length} open issues, ${prs.filter(p=>p.state==='open').length} open PRs; Actions tied to observed commits.`,'pm');
      if(attempt){attempt.read=board?.error?'partial':'fresh';attempt.observedAt=observedAt;}
    }catch(e){
      // A hold met mid-read is a deferral: the status and error before the read stand, and a first observation stays absent.
      if(heldBy(e)){if(standing)Object.assign(prior,standing);else delete this.store.state.github;throw e;}
      if(attempt)attempt.read='failed';
      prior.status='blocked';prior.error=String(e);
      prior.failureOrigin=origin;
      delete prior.mailboxQuotaUntil;
      if(attempt)delete prior.directFailure;
      else prior.directFailure={project,repository,id:randomUUID()};
      if(e instanceof PRInventoryError)prior.observationFailure='pr-inventory';else delete prior.observationFailure;
      this.store.state.github=prior;this.store.emit('github-blocked',prior.error,'pm');
    }
    finally{this.polling=false;this.store.save();}
  }
}
