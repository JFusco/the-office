import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { vi } from 'vitest';
import { systemClock } from '../../../../../server/office/clock';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { BASE, HEAD, fakeGitHub } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { digest } from '../../../../../server/store/readback-evidence';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import { admitWikiBase } from '../../../../../server/delivery/recovery/wiki-base/admission';
import type { StageResult, WorkTime, HarnessRequest } from '../../../../../src/shared';

export const CLEAN='1'.repeat(40), BLOB='2'.repeat(40);
export const LOCAL='c'.repeat(40), OLD='d'.repeat(40), TREE='e'.repeat(40), NEW='f'.repeat(40);
export function fixture(finding='pr-metadata') {
    const f = fakeGitHub();
    const {store,delivery,state,engine} = f;
    store.state.coordination!.enabled = true;
    const job = f.candidate({admittedAssignees:['JFusco'], stage: 'update-base', repairReason: 'conflicts', status: 'blocked', pr: 42 });
    job.prUrl = 'https://github.com/' + f.store.project.repository + '/pull/42';
    job.stop = { kind: 'uncertain-effect', at: f.store.clock.now().toISOString() };
    const subject = { projectId: f.store.project.id, kind: 'delivery' as const, id: job.id };
    const retired = f.store.claimWork(subject, 'developer', 'update-base', 'delivery')!;
    f.store.finishClaim(retired.id, 'completed');
    const worker = {
        id: crypto.randomUUID(), requestId: job.id, ticket: job.key, stage: 'github-update-base',
        role: 'developer', status: 'completed', executionStatus: 'completed', provider: 'claude',
        processId: 2147483646, endedAt: f.store.clock.now().toISOString(), sessionId: crypto.randomUUID(),
        lane: 'delivery', claimId: retired.id,
    } as WorkTime;
    f.store.state.workLog = [worker];
    const checks = resolve(f.store.dataRoot, 'ticket-work', job.id, 'required-checks.txt');
    mkdirSync(resolve(checks, '..'), { recursive: true });
    writeFileSync(checks, 'The saved candidate passed its checks.');
    const result: StageResult = {
        commit: LOCAL, branch: job.branch, worktree: job.worktree, prId: job.pr, outcome: 'passed',
        summary: 'Merged the old base', blocker: '', paidRuns: 0, previewUrl: '', qaRunDir: '', receipts: [], findings: [],
        evidence: [{ id: 'checks', kind: 'checks', commit: LOCAL, path: checks, summary: 'Required checks',
            environment: 'isolated test', url: '', observedAt: f.store.clock.now().toISOString() }],
    };
    result.findings = [{id:finding,status:'open',advisory:false,summary:'Stale counts',actual:'old',expected:'new',attempts:0}];
    job.approach!.review='none';
    job.steps = [BASE, HEAD, LOCAL].map(commit=>({stage:'update-base',result:{...result,commit}}));
    job.steps.splice(2,0,{stage:'lead-pr',result:{...result,commit:HEAD}});
    const dir = resolve(f.store.dataRoot, 'sessions', worker.id);
    mkdirSync(dir, { recursive: true });
    const put = (file: string, value: unknown) => writeFileSync(resolve(dir, file), JSON.stringify(value));
    const saved = { session: worker.sessionId, result };
    const project = f.store.project;
    const profile = workerProfile(worker.stage, false);
    put('result.json', saved);
    put('execution-completion.json', { workerId: worker.id, session: worker.sessionId, provider: 'claude', resultSha256: digest(saved) });
    put('provider.json', { project: project.id, provider: 'claude', session: worker.sessionId,
        repository: project.repository, role: worker.role, readOnly: false });
    put('assignment.json', { candidate:{head:job.head,branch:job.branch,worktree:job.worktree}, id: worker.id, stage: worker.stage, role: worker.role, claimId: retired.id,
        lane: 'delivery', work: subject, scope: { repository: project.repository, worktree: job.worktree, artifacts: dir }, profile: profile.name });
    put('capabilities.json', profile);
    put('assignment-identity.json', { attemptId: worker.id, requestId: job.id, projectId: project.id,
        repository: project.repository, role: worker.role, threadId: worker.sessionId });

    const repo={full_name:project.repository};
    const pull={number:job.pr,html_url:job.prUrl,state:'open',draft:false,merged_at:null,mergeable:false as boolean | null,mergeable_state:'dirty',
        head:{sha:HEAD,ref:job.branch,repo},base:{sha:BASE,ref:project.target,repo},body:'Closes #5'};
    state.prs.push(pull);
    state.remote[job.branch]=HEAD;
    state.local.head=LOCAL;
    const card=state.cards[0], episode=crypto.randomUUID(), now=store.clock.now().toISOString();
    card.status='block';
    card.editedAt=now;
    const route={project:'project',item:card.id,field:'status',source:'progress',block:'block'};
    job.stoppedCard={id:episode,stage:'update-base',stop:stoppedAt(job),reason:job.detail,repository:project.repository,phase:'commented',route};
    const stem='harness:'+job.id+':stopped-card:'+episode+':';
    const effect={work:subject,attemptId:job.id,authorization:'office-harness' as const,status:'verified' as const,createdAt:now,
        dispatchedAt:now,verifiedAt:now,error:'',elapsedMs:null};
    store.putEffect({...effect,id:stem+'block',operation:'github-project-status',target:'project:'+card.id,expectedState:{key:'stopped-card:'+episode+':block'},
        payload:{project:route.project,item:card.id,field:route.field,option:route.block},
        receipt:{item:card.id,option:'block',revision:JSON.stringify(['value-'+card.id,now])}});
    store.putEffect({...effect,id:stem+'comment',operation:'github-issue-comment',target:f.issueUrl,expectedState:{key:'stopped-card:'+episode+':comment'},
        payload:{},receipt:{id:33,url:f.issueUrl+'#issuecomment-33'}});
    const uncertainPush = (related = true) => {
        const branch = related ? job.branch : 'codex/unrelated';
        const work = related ? subject : {...subject,id:crypto.randomUUID()};
        store.putEffect({...effect,id:crypto.randomUUID(),work,attemptId:work.id,operation:'git-push',
            target:project.repository+':'+branch,payload:{branch},expectedState:{head:HEAD},
            status:'uncertain',receipt:null,verifiedAt:''});
    };
    const selected={job:job.id,worker:worker.id,local:LOCAL,published:HEAD,target:BASE,episode,graphBlob:BLOB};
    const git={old:HEAD+' '+OLD,next:OLD+' '+NEW,tree:CLEAN,base:OLD,final:[TREE,LOCAL,BASE].join(' '),kept:'',
        graph:'100644 blob '+OLD+'\tscripts/wiki/graph/data/graph.json\0',
        patch:':100644 100644 '+OLD+' '+BLOB+' M\0scripts/wiki/graph/data/graph.json\0',
        delta:':100644 100644 '+OLD+' '+BASE+' M\0wiki/journal/one.md\0'};
    const visibility={complete:true,fresh:true,ownership:{status:'clear'},prOwnership:{status:'clear'}};
    delivery.sessionBridge={refresh:async()=>{},firstCompleteAt:now,forProject:(_:unknown,key:string)=>({
        ...visibility,ownership:key==='GH-'+job.pr && visibility.prOwnership.status!=='clear' ? visibility.prOwnership : visibility.ownership,
        project:project.id,key})} as never;
    vi.spyOn(engine.maintenance,'verifyCandidate').mockImplementation(async ({head,branch})=>{
        if(state.local.dirty || state.local.head!==head || state.local.branch!==branch) throw Error('Candidate changed');
    });
    delivery.execute=async (program,args,options)=>{
        if(program==='gh' && args[0]==='api' && args[1]==='repos/'+project.repository+'/commits/'+project.target)
            return JSON.stringify({sha:state.targetTip});
        if(program==='git'){
            const [op,second]=args;
            if(op==='init'||op==='submodule') return '';
            if(op==='merge-tree') return git.tree;
            if(op==='ls-tree' && second==='-z') return git.graph;
            if(op==='read-tree' || op==='update-index' || op==='write-tree'){
                if(!options?.cwd || [project.repo,job.worktree].includes(options.cwd)) throw Error('Unexpected checkout write');
                if(op==='read-tree' && second===CLEAN) return '';
                if(op==='update-index' && args[2]==='100644,'+BLOB+',scripts/wiki/graph/data/graph.json') return '';
                if(op==='write-tree' && second==='--missing-ok') return TREE;
                throw Error('Unexpected temporary index operation');
            }
            if(op==='diff-tree') return args.at(-2)===CLEAN ? git.patch : git.delta;
            if(op==='show') return args.at(-1)===LOCAL ? git.old : args.at(-1)===BASE ? git.next : git.final;
            if(op==='merge-base') return git.base;
            if(op==='rev-parse' && args.at(-1)?.includes('refs/office/salvage/')) return git.kept;
            if(op==='update-ref'){git.kept=args[2];return '';}
            if(op==='reset' && second==='--keep'){state.local.head=args[2];return '';}
        }
        return f.execute(program,args,options);
    };
    const coordinator=new Coordinator(store,engine,delivery.execute);
    coordinator.sessionBridge=delivery.sessionBridge as never;
    const admit=()=>admitWikiBase(delivery,job.key,selected,enqueueRequest,()=>false);
    const run=async (request:HarnessRequest)=>{
        const claim=store.claimWork({projectId:project.id,kind:'reconciliation',id:request.id},'pm',request.action,'delivery')!;
        await withAssignment(claim,'delivery',()=>executeRequest(store,engine,coordinator,request));
        store.finishClaim(claim.id,'completed');
    };
    return {f,job,worker,run,git,coordinator,visibility,admit,selected,checks,stem,pull,result,card,uncertainPush};
}

/** Reproduce the historical stop after preservation and the first verified return, before Alex started. */
export async function ownershipStop() {
    // Start on a whole second. The fake board advances its field edit by one second per move.
    const clock = vi.spyOn(systemClock, 'now').mockReturnValue(new Date('2026-12-18T18:00:00Z'));
    const x = fixture(), { f: { store }, job, card, admit, run } = x;
    let tick = 0;
    clock.mockImplementation(() => new Date(Date.parse(card.editedAt!) + ++tick));
    await admit();
    const requests = store.state.coordination!.requests!, request = requests[0];
    await run(request);
    scheduleStoppedCards(store);
    await run(requests.find(r => r.action === 'reconcile-stopped-card')!);
    await claimedDelivery(store, job, async () => {
        job.status = 'blocked';
        job.detail = 'Error: The issue and PR both require fresh, clear ownership';
        job.stop = { kind: 'unclassified', at: store.clock.now().toISOString() };
        store.save();
    });
    scheduleStoppedCards(store);
    const stopEpisode = job.stoppedCard!.id;
    const secondCardRequest = requests.find(r => r.action === 'reconcile-stopped-card' && r.head === stopEpisode)!;
    await run(secondCardRequest);
    if (job.stoppedCard?.phase !== 'commented') throw Error(secondCardRequest.detail);
    return { ...x, request, stopEpisode, secondCardRequest };
}
