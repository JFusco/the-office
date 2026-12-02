import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, vi } from 'vitest';
import { stoppedWriter } from '../attributed-writer/fixture';
import { reads, refs, type Fixture } from '../superseded-base/fixture';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { original } from '../../../../../server/delivery/recovery/attributed-writer/original';
import { admitFreshTarget } from '../../../../../server/delivery/recovery/fresh-target/admit';
import * as release from '../../../../../server/office/release-identity';
import * as publication from '../../../../../server/delivery/publication/read-command';
import { withAmendmentOwnership } from '../../../../../server/delivery/recovery/implementation/delivery-ownership';
import { digest,sha } from '../../../../../server/store/readback-evidence';
import type { Execute } from '../../../../../server/delivery/publication/original-git';
import { Store } from '../../../../../server/store/store';
import { Engine } from '../../../../../server/scheduling/engine';
import { Agents } from '../../../../../server/workers/agents';
import { nativeResult } from '../../../workers/bound-writer/fixtures';
import { freshStageResult } from '../stale-draft/test-result';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';

const checkpoints: Store[] = [];
afterEach(() => { for (const store of checkpoints.splice(0)) store.close(); });

export async function freshFixture(independent=false){
    const f=await stoppedWriter();
    // The original adoption fixture abbreviates the draft evidence. This case also proves the published-head read-back and consumed fourth restart.
    if(independent) {
        f.job.approach!.validation='independent-checks';
        mkdirSync(resolve(f.job.worktree,'node_modules'),{recursive:true});
        Object.assign(original,{approach:digest(f.job.approach)});
    }
    const draft=f.job.steps.find(step=>step.stage==='draft')!.result;
    draft.evidence=[{...f.result.evidence[0],kind:'pr',commit:f.job.head,environment:'Office harness',url:f.job.prUrl}];
    draft.receipts[0].detail='PR #'+f.job.pr+' head '+f.job.head+' read back';
    const funded={...f.job.writerRestarts![0],at:f.job.repairRelease!.consumedAt!,workId:crypto.randomUUID()};
    f.job.writerRestarts!.push(funded);
    Object.assign(f.job.repairRelease!,{stage:'update-base',accepted:f.job.head,workId:funded.workId,subject:f.store.project.id+'/delivery/'+f.job.id});
    Object.assign(original,{steps:digest(f.job.steps),restarts:digest(f.job.writerRestarts),grant:digest(f.job.repairRelease)});
    const input={kind:'original-stopped-update' as const,job:f.job.id,worker:f.worker.id,claim:f.worker.claimId!,
        pr:f.job.pr,stopAt:f.job.stop!.at,stopSha256:digest([f.job.stop,f.job.detail]),published:f.job.head,retained:f.result.commit,
        checkedTarget:original.targetHead,target:refs.current,snapshot:original.targetHead,owner:'JFusco',release:'1'.repeat(40)};
    const serving={status:'verified' as const,commit:input.release,hash:'local-test',manifestDigest:'manifest',operation:'deploy',activatedAt:input.stopAt};
    const startup = { hash: serving.hash };
    vi.spyOn(publication, 'publicationRuntimeHash').mockImplementation(() => startup.hash);
    const releaseCheck = vi.spyOn(release, 'releaseIdentity').mockImplementation(({ loadedHash }) =>
        loadedHash === serving.hash ? serving : { status: 'unknown', reason: 'Startup hash differs from the release records' });
    f.request.status='completed';
    const config=resolve(f.root,'gh-test'); mkdirSync(config);writeFileSync(resolve(config,'config.yml'),'version: 1\n');vi.stubEnv('GH_CONFIG_DIR',config);
    const reader=reads({project:f.store.project,job:f.job,legacy:false} as Fixture);
    Object.assign(reader.state,{checkout:input.retained,source:input.published,prSource:input.published,prBase:input.snapshot,owner:input.owner,acceptedParent:input.published});
    const integrated='2'.repeat(40);
    const commands=['pnpm run verify:ci','pnpm test'];
    f.store.project.checks=[{name:'tests',command:['pnpm','test']}];
    const live={head:input.retained,source:input.published,target:input.target,card:'block',revision:input.stopAt,owner:'JFusco',prNode:'pr61',
        checks:commands,model:0,push:0,moves:0,moreFieldValues:false,unreadableStatus:false,missingStatusOption:false,statusItem:'card',dirtyCheckout:false,omitLast:false,readback:true,prReadsBehind:0,prHead:undefined as string | undefined,reviewHead:integrated,
        checkPoll: undefined as 'passed' | 'text' | 'omitted chars' | 'different session' | 'nonzero' | 'still running' | 'input' | undefined,
        statusValueNodes: undefined as unknown[] | undefined,
        mutationNodes: (values: unknown[]) => values,
        mutationId: (id: string) => id,
        finished:()=>{},before:(()=>{}) as (...args: Parameters<Execute>)=>void};
    const repo=f.store.project.repository,job=f.job;
    const url='https://github.com/'+repo;
    const node=()=>({id:live.statusItem,fieldValues:{nodes:[{field:{id:'status'},id:'field-value',updatedAt:live.revision,optionId:live.missingStatusOption ? undefined : live.card}],pageInfo:{hasNextPage:live.moreFieldValues}}});
    const execute:Execute=async(p,args,opts)=>{
        if (p === 'git' && args[0] === 'push') live.push++;
        live.before(p,args,opts);
        if (opts?.signal && opts.onOutput && (p==='gh' || opts.env?.GIT_OPTIONAL_LOCKS==='0')){
            return (await reader.execute(p,args,opts)).replaceAll(refs.checked,input.checkedTarget);
        }
        if(p==='pnpm' && args.join(' ')==='test'){opts?.onOutput?.('stdout','isolated test passed');return '';}
        if(p==='git'){
            if(args[0]==='ls-remote') {
                if(!live.readback && live.push) throw new Error('synthetic read-back unavailable');
                return args.slice(3).map(r=>(r==='refs/heads/'+job.branch?live.source:live.target)+'\t'+r).join('\n');
            }
            if(args[0]==='remote')return url+'.git';
            if(args.includes('--show-toplevel'))return job.worktree;
            if(args.includes('--is-shallow-repository'))return 'false';
            if(args[0]==='rev-parse')return live.head;
            if(args[0]==='branch')return job.branch;
            if(args[0]==='status')return args.includes('--porcelain=v2')
                ? '# branch.oid '+live.head+'\n# branch.head '+job.branch+(live.dirtyCheckout ? '\n? untracked.txt' : '') : '';
            if(args[0]==='show')return args.includes(input.retained)?input.published+' '+input.checkedTarget:input.retained+' '+input.target;
            if(['cat-file','merge-base','log'].includes(args[0])) return '';
            if(args[0]==='push' && args[2]==='--force-with-lease=refs/heads/'+job.branch+':'+live.source) {
                live.source=integrated;
                return ' \t'+integrated+':refs/heads/'+job.branch+'\t'+input.published.slice(0,7)+'..'+integrated.slice(0,7);
            }
        }
        if(p==='gh'){
            if(args[1]==='user')return JSON.stringify({login:'JFusco'});
            if(args[1]?.endsWith('/issues/23')) return JSON.stringify({number:23,node_id:'issue23',html_url:url+'/issues/23',state:'open',assignees:[{login:live.owner,type:'User'}]});
            if(args[1]?.endsWith('/pulls/61')) return JSON.stringify({number:61,node_id:live.prNode,html_url:job.prUrl,state:'open',draft:false,
                head:{sha:live.prReadsBehind>0 && live.prReadsBehind-- ? input.published : live.prHead ?? live.source,ref:job.branch,repo:{full_name:repo}},base:{sha:input.snapshot,ref:f.store.project.target,repo:{full_name:repo}}});
            if(args[1]?.includes('/compare/'))return JSON.stringify({base:input.snapshot,common:input.snapshot,status:'ahead'});
            if(args[0]==='pr')return JSON.stringify({closingIssuesReferences:[{url:url+'/issues/23'}]});
            if(args[1]==='graphql'){
                const {query,variables}=JSON.parse(opts!.input!);
                if(query.startsWith('mutation')) {
                    live.moves++;live.card=variables.option;live.revision=new Date(Date.parse(live.revision)+1000).toISOString();
                    const item = node(), fieldValues = { ...item.fieldValues, nodes: live.mutationNodes(item.fieldValues.nodes) };
                    return JSON.stringify({data:{updateProjectV2ItemFieldValue:{clientMutationId:live.mutationId(variables.mutation),projectV2Item:{...item, fieldValues}}}});
                }
                if(query.includes('fields(first'))return JSON.stringify({data:{user:{projectV2:{id:'project',fields:{nodes:[
                    {id:'status',name:'Status',options:f.state.lanes}],pageInfo:{hasNextPage:false}}}}}});
                if(query.includes('items(first'))return JSON.stringify({data:{node:{items:{nodes:[{id:'card',content:{__typename:'Issue',number:23,repository:{nameWithOwner:repo}}}],pageInfo:{hasNextPage:false}}}}});
                if (live.unreadableStatus && query.includes('updatedAt optionId')) return '{"data":{"node":';
                const item = node();
                if (live.statusValueNodes && query.includes('updatedAt optionId'))
                    return JSON.stringify({data:{node:{...item, fieldValues:{...item.fieldValues, nodes:live.statusValueNodes}}}});
                return JSON.stringify({data:{node:item}});
            }
        }
        throw new Error('Unexpected fixture command '+p+' '+args.join(' '));
    };
    let store=f.store,engine=f.engine,current=job;
    const bridge=f.bridge as never;
    let delivery=new GitHubDelivery(store,engine,execute,bridge);
    function attach(){
        const runtime=new Agents(store,async(p,args,opts)=>{
            if(p==='git') return execute(p,args,opts);
            if(p!=='codex') throw new Error('Only the fixture Codex provider can run');
            if(args[0]==='mcp') return '[]';
            const review=current.stage==='review', worker=store.state.workLog!.at(-1)!;
            const result={...freshStageResult(current,review?live.reviewHead:integrated,'',false),prerequisites:null,resolution:null};
            const schema=JSON.parse(readFileSync(args[args.indexOf('--output-schema')+1],'utf8'));
            live.model++;
            if(review)result.evidence=structuredClone(current.steps[current.freshTarget!.writer!.index].result.evidence);
            else {
                live.head=integrated;
                const files=live.omitLast?live.checks.slice(0,1):live.checks;
                const transcript:any[]=[];
                result.evidence=files.map((command,i)=>{
                    const file=resolve(args[args.indexOf('--add-dir')+1],'check-'+i+'.log'),bytes='passed: '+command;
                    writeFileSync(file,bytes);
                    const cmd="git rev-parse HEAD && "+command+" > '"+file+"' 2>&1 && shasum -a 256 < '"+file+"' && git rev-parse HEAD";
                    const native = (name: string, id: string, input: object, output: string | object) => {
                        transcript.push({type:'response_item',payload:{type:'function_call',name,call_id:id,arguments:JSON.stringify(input)}},
                            {type:'response_item',payload:{type:'function_call_output',call_id:id,output:typeof output === 'string' ? output : JSON.stringify(output)}});
                    };
                    const exactOutput = integrated + '\n' + sha(bytes) + '  -\n' + integrated;
                    const commandInput = { cmd, workdir: job.worktree };
                    if (!live.checkPoll || i !== 0) {
                        native('exec_command', 'c'+i, commandInput, { exit_code: 0, output: exactOutput });
                    } else {
                        const first = integrated + '\n', rest = exactOutput.slice(first.length), session = 314;
                        const fault = live.checkPoll;
                        native('exec_command', 'c'+i, commandInput, fault === 'text'
                            ? 'Wall time: 1.0 seconds\nProcess running with session ID 314\nOutput:\n' + first
                            : { session_id: session, output: first });
                        if (fault === 'omitted chars')
                            native('write_stdin', 'waiting'+i, { session_id: session }, { session_id: session, output: '' });
                        native('write_stdin', 'poll'+i, { session_id: fault === 'different session' ? 159 : session,
                            ...(fault === 'omitted chars' ? {} : { chars: fault === 'input' ? 'x' : '' }) },
                            fault === 'text' ? 'Process exited with code 0\nFinal output:\n' + rest :
                            fault === 'still running' ? { session_id: session, output: rest } : { exit_code: fault === 'nonzero' ? 1 : 0, output: rest });
                    }
                    return {...result.evidence[0],id:'check-'+i,path:file,summary:command};
                });
                const text=nativeResult({...result,...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})},opts);
                const id=JSON.parse(text.split('\n')[0]).thread_id;
                const dir=resolve(store.dataRoot,'codex-rollouts',worker.startedAt.slice(0,10).replaceAll('-','/'));
                mkdirSync(dir,{recursive:true});
                writeFileSync(resolve(dir,'fixture-'+id+'.jsonl'),[{type:'session_meta',payload:{id,cwd:job.worktree}},...transcript].map(v=>JSON.stringify(v)).join('\n'));
                return text;
            }
            return nativeResult({...result,...(schema.properties.knowledgeCitations?{knowledgeCitations:[]}: {})},opts);
        });
        vi.spyOn(engine.agents,'run').mockImplementation(async (...args)=>{const result=await runtime.run(...args);live.finished();return result;});
    }
    attach();
    const reopen = (checkpoint?: string) => {
        if (checkpoint) {
            store = new Store(checkpoint, store.project, store.dataRoot);
            checkpoints.push(store);
            store.recover();
            engine = new Engine(store);
        } else {
            const opened = f.reopen();
            store = opened.store;
            engine = opened.engine;
        }
        current = store.state.coordination!.jobs!.find(j => j.id === job.id)!;
        delivery = new GitHubDelivery(store, engine, execute, bridge);
        attach();
    };
    const run=()=>withAmendmentOwnership(async () => {
        await f.bridge.refresh();
        return f.bridge.forProject();
    }, () => claimedDelivery(store,current,()=>delivery.step(current),false), () => f.bridge.forProject());
    const admit=(identity:()=>release.ReleaseIdentity=()=>serving)=>admitFreshTarget(store,current.key,input,execute,identity,bridge);
    return {f,live,input,integrated,execute,serving,startup,releaseCheck,admit,run,reopen,get store(){return store;},get job(){return current;},get delivery(){return delivery;},get engine(){return engine;}};
}
