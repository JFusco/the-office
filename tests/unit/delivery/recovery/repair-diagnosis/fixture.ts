import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { vi } from 'vitest';
import { Store } from '../../../../../server/store/store';
import { digest, sha } from '../../../../../server/store/readback-evidence';
import { Engine } from '../../../../../server/scheduling/engine';
import { enqueueRequest, executeRequest } from '../../../../../server/scheduling/requests';
import { coordination } from '../../../../../server/scheduling/coordination';
import { workerProfile } from '../../../../../server/workers/worker-profiles';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { projectById } from '../../../../../server/office/projects';
import { diagnosisStop } from '../../../../../server/delivery/recovery/repair-diagnosis/read-diagnosis';
import { approachFingerprint } from '../../../../../server/delivery/repairs/delivery-repairs';
import { registerDeliveryFixture } from '../../../../fixtures/delivery-claim';
import type { HarnessRequest, StageResult, TicketJob, WorkClaim, WorkTime } from '../../../../../src/shared';

export function diagnosisFixture() {
    const root = mkdtempSync(resolve(tmpdir(), 'repair-diagnosis-')), database = resolve(root, 'isolated.sqlite');
    const project = { ...projectById('brain'), repo: resolve(root, 'primary'), repository: 'example/brain' };
    let store = new Store(database, project, root);
    store.state.coordination = coordination();
    store.state.paused = false;
    const head = 'a'.repeat(40), base = 'b'.repeat(40), worktree = resolve(root, 'candidate');
    const branch = 'codex/fixture', ticketRoot = resolve(root, 'ticket-work', 'original');
    mkdirSync(worktree); writeFileSync(resolve(worktree, '.git'), 'gitdir: fixture');
    mkdirSync(ticketRoot, { recursive: true });
    const logfile = resolve(ticketRoot, 'verify.txt'); writeFileSync(logfile, 'focused check evidence');
    const previous = { plan: 'none', review: 'focused', validation: 'independent-checks', reason: 'first', checks: ['focused'] } as const;
    const revised = { ...previous, checks: ['focused','combination probes'], reason: 'repair both conditions' };
    const job = { id: 'original', key: 'GH-464', status: 'blocked', stage: 'review', detail: diagnosisStop,
        branch, worktree, head, candidateBase: base, pr: 0, prUrl: '', steps: [], requestedAt: '2026-11-22T12:00:00Z',
        stop: { kind: 'unclassified', at: '2026-11-22T12:05:00Z' }, approach: revised,
        decisions: [{ at: '2026-11-22T12:00:00Z', role:'developer', stage:'implement', approach:previous }],
        repairCycle: { owner:'developer', phase:'diagnosis', diagnosisAttempted:true, diagnosisRequestId:'diagnosis',
            sourceStage:'review',sourceHead:head, attempts:2, pendingFindingIds:['one','two'],
            findingAttempts:{one:2,two:2}, exhaustedApproach:approachFingerprint(previous as any) } } as unknown as TicketJob;
    registerDeliveryFixture(store, job);
    store.state.coordination.jobs = [job];
    const makeResult = (diagnosis: boolean): StageResult => ({
        outcome: 'blocked', branch, worktree, commit: head, prId: 0, paidRuns: 0, summary: 'independent result', blocker: 'source repair',
        evidence: [{ id:'check',kind:'checks',summary:'retained',path:logfile,url:'',environment:'fixture',commit:head,observedAt:'' }],
        findings: ['one','two','carryA','carryB'].map(id => ({ id, status:'open', summary:id, actual:'x', expected:'y', attempts:0 })),
        resolution: {kind:'source-repair',findingIds:['one','two'],evidenceIds:['check']},
        receipts: [], approach: diagnosis ? revised as any : null, qaRunDir:'', previewUrl:'',
    });
    function worker(id: string, stage: string, claim: WorkClaim, result: unknown, time: number) {
        const session = 'session-' + id, dir = resolve(root, 'sessions', id);
        const at = (seconds: number) => new Date(Date.UTC(2026,10,22,12,0,time + seconds)).toISOString();
        const work = { id, sessionId:session, claimId:claim.id, requestId:job.id, ticket:job.key, stage,
            lane:'delivery', role:'lead', provider:'codex', status:'blocked', executionStatus:'completed',
            startedAt:at(0), endedAt:at(1), processId:2147483647 } as WorkTime;
        (store.state.workLog ??= []).push(work);
        mkdirSync(dir,{recursive:true});
        const put = (name:string, value:unknown) => writeFileSync(resolve(dir,name),JSON.stringify(value));
        const saved = {session,provider:'codex',result};
        put('provider.json',{project:project.id,repository:project.repository,role:'lead',provider:'codex',readOnly:true});
        put('result.json',saved);
        put('execution-completion.json',{workerId:id,session,provider:'codex',resultSha256:sha(JSON.stringify(saved))});
        put('capabilities.json',workerProfile(stage,true));
        put('assignment.json',{id,role:'lead',stage,lane:'delivery',claimId:claim.id,work:claim.work,profile:'reader',
            scope:{repository:project.repository,worktree,artifacts:dir}});
        put('assignment-identity.json',{attemptId:id,requestId:job.id,projectId:project.id,repository:project.repository,role:'lead',threadId:session});
    }
    for (const [i,id] of ['preceding','diagnosis'].entries()) {
        const claim=store.claimWork({projectId:project.id,kind:'delivery',id:job.id},'scheduler','review','delivery')!;
        const raw=makeResult(i === 1);
        worker(id,'github-review',claim,raw,i*60+2);store.finishClaim(claim.id,'completed');
        const stored=structuredClone(raw), path=resolve(ticketRoot,`code-review-${i}.json`);
        writeFileSync(path,JSON.stringify({head,review:raw}));
        stored.evidence.push({id:randomUUID(),kind:'review',summary:'Saved independent candidate review',url:'',path,commit:head,environment:'Office code review',observedAt:''});
        if (!i) {
            const aid=randomUUID(), path=resolve(ticketRoot,'repair-assessment-'+aid+'.json');
            stored.approach=previous as any;
            writeFileSync(path,JSON.stringify({stage:'review',head,reportedAssessment:stored}));
            stored.evidence.push({id:'repair-assessment:'+aid,kind:'review',summary:'Retained',url:'',path,commit:head,environment:'Office read-only assessment',observedAt:''});
        }
        job.steps.push({stage:i?'repair-diagnosis':'review',result:stored});
    }
    store.save();
    const state = { target:base, remote:'', head, owner:'JFusco', calls:0, afterReader:() => {}, finalPRRead:() => {}, finalStatus:() => {}, reject:false, stopAfterReader:false };
    const execute = async (bin:string,args:string[]) => {
        if (bin==='gh' && args[1]==='repos/example/brain/issues/464')
            return JSON.stringify({id:464,number:464,state:'open',html_url:'https://github.com/example/brain/issues/464',title:'Original request',body:'scope',assignees:[{login:state.owner}]});
        if (bin === 'gh' && args[0] === 'pr' && args[1] === 'list') { if (state.calls) state.finalPRRead(); return '[]'; }
        if (bin==='git') switch(args[0]) {
            case 'ls-remote': return state.target + '\trefs/heads/main' + state.remote;
            case 'merge-base': return '';
            case 'remote': return 'https://github.com/example/brain.git';
            case 'rev-parse': return state.head;
            case 'branch': return branch;
            case 'status': if (state.calls) state.finalStatus(); return '';
        }
        throw Error('Unexpected provider operation ' + digest([bin,args]));
    };
    const run = async () => {
        const request = enqueueRequest(store,'reconcile-review',job.key,'diagnosis');
        const claim = store.claimWork({projectId:project.id,kind:'reconciliation',id:request.id},'scheduler',request.action,'delivery')!;
        const engine = new Engine(store);
        vi.spyOn(engine.agents,'run').mockImplementation(async (_role,prompt) => {
            state.calls++;
            const packet = /packet hash ([0-9a-f]{64})/.exec(prompt)![1];
            const result = {packet,outcome:state.reject?'blocked':'confirmed',summary:'I checked both fixes and both advisories'};
            worker('reader','repair-diagnosis-readback',currentAssignment()!.claim,result,180);
            store.save();state.afterReader();
            if(state.stopAfterReader) throw Error('fixture interruption after completed read');
            return result as never;
        });
        await withAssignment(claim,'delivery',()=>executeRequest(store,engine,{execute} as any,request));
        store.finishClaim(claim.id,'completed');store.save();return request;
    };
    return {get store(){return store;},get job(){return store.state.coordination!.jobs![0];},root,logfile,state,run,
        reopen(){store.close();store=new Store(database,project,root);},
        close(){store.close();rmSync(root,{recursive:true,force:true});},
        request(): HarnessRequest {return enqueueRequest(store,'reconcile-review',job.key,'diagnosis');} };
}
