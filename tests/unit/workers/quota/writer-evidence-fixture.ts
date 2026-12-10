import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { vi } from 'vitest';
import type { WorkTime } from '../../../../src/shared';
import { checkDirectory, boundCheckFiles } from '../../../../server/workers/bound-checks';
import type { BoundWriter } from '../../../../server/workers/bound-writer';
import type { QuotaRoute } from '../../../../server/workers/quota/routes';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { codexAccounting } from '../../../../server/telemetry/run-accounting';
import { recordQuotaWriterSettings } from '../../../../server/telemetry/record-quota-writer-settings';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { fakeGitHub } from '../../delivery/support/fake-github';
import { freshStageResult } from '../../delivery/support/fresh-stage-result';
import { records, writeThread } from '../../telemetry/attribution/records';

export async function quotaWriterFixture(scenario: 'proposal' | 'blocked-pr-read' | 'passed-pr-read' | 'historical' | 'earlier-reads' = 'proposal') {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const blocked = scenario === 'blocked-pr-read';
    const f = fakeGitHub(11,{onDisk:true}), job = f.candidate({stage:'implement',pr:0, ...(blocked ? {head: ''} : {})});
    const store=f.store, root=f.artifactRoot(job);
    const id=crypto.randomUUID(), session=crypto.randomUUID(), claim=crypto.randomUUID();
    const startedAt='2026-11-30T13:00:00.000Z', event={worker:crypto.randomUUID(),project:'other',account:'a'.repeat(64),
        at:'2026-11-30T12:59:00.000Z',until:'2026-11-30T13:15:00.000Z',basis:'cooldown' as const,
        replaySafe:true,window:'seven_day' as const};
    const observations=new QuotaObservations(store.db); observations.record(event);
    const route:QuotaRoute={kind:'quota',project:store.project.id,repository:store.project.repository,job:job.id,ticket:job.key,
        role:'developer',provider:'codex',stage:'implement',model:'gpt-6-astra',effort:'high',observation:event};
    const binding:BoundWriter={route,episode:null,head:job.candidateBase || job.head,claim,cwd:job.worktree,branch:job.branch,
        ...checkDirectory(store,job.id,id,null,true)};
    const check = resolve(binding.outputs, 'checks.txt');
    const proposal = resolve(binding.outputs, 'pr.json');
    const result = freshStageResult(job, blocked ? binding.head : 'e'.repeat(40), check, false);
    writeFileSync(check, 'isolated checks passed');
    if (scenario === 'proposal' || scenario === 'historical' || scenario === 'earlier-reads') {
        writeFileSync(proposal, JSON.stringify({title: 'fix: quota fixture', body: 'Closes #11'}));
        result.evidence.push({...result.evidence[0], kind: 'pr', id: 'pr', path: proposal});
        if (scenario === 'earlier-reads') {
            // A read of the existing PR at its own head, and a check kept from an earlier commit.
            const read = resolve(binding.outputs, 'existing-pr.json'), earlier = resolve(binding.outputs, 'earlier-checks.txt');
            writeFileSync(read, JSON.stringify({number: 110, state: 'OPEN', headRefOid: 'a'.repeat(40)}));
            writeFileSync(earlier, 'checks at the earlier PR head');
            result.evidence.push({...result.evidence[0], kind: 'pr-read', id: 'existing', path: read, commit: 'a'.repeat(40)},
                {...result.evidence[0], kind: 'checks', id: 'earlier', path: earlier, commit: 'a'.repeat(40)});
        }
        if (scenario === 'historical') {
            result.prerequisites = [];
            result.evidence.splice(1, 0, {...result.evidence[0], kind: 'provider', id: 'provider', path: ''});
        }
    } else {
        const path = resolve(binding.outputs, 'existing-pr.json');
        writeFileSync(path, JSON.stringify({number: 110, state: 'MERGED'}));
        const observation = {...result.evidence[0], kind: 'pr-read' as const, id: 'existing', path};
        if (blocked) {
            result.outcome = 'blocked';
            result.blocker = 'Merged PR #110 already fixed the dependency.';
            result.evidence = [observation];
        } else result.evidence.push(observation);
    }
    const home=resolve(f.root,'native');
    vi.stubEnv('CODEX_HOME',home);
    writeThread(home,startedAt,session,null,records(session,null).map(r => r.type === 'session_meta' ? {...r,payload:{...r.payload,cwd:job.worktree}} :
        r.payload.type === 'task_complete' ? {...r,payload:{...r.payload,last_agent_message:JSON.stringify(result)}} : r));
    const writerRouteSha256=digest(binding), dir=resolve(store.dataRoot,'sessions',id);
    mkdirSync(dir,{recursive:true});
    const checks=boundCheckFiles(store,binding,result);
    writeFileSync(resolve(dir,'result.json'),JSON.stringify({result,session,provider:'codex',writerRouteSha256,checks}));
    writeFileSync(resolve(dir,'execution-completion.json'),JSON.stringify({workerId:id,session,provider:'codex',resultSha256:artifact(store,resolve(dir,'result.json')).sha256}));
    writeFileSync(resolve(dir,'assignment.json'),JSON.stringify({writerBinding:binding}));
    const worker={id,requestId:job.id,ticket:job.key,claimId:claim,sessionId:session,provider:'codex',role:'developer',
        stage:'github-implement',status:blocked ? 'blocked' : 'completed',executionStatus:'completed',startedAt,endedAt:'2026-11-30T13:16:00.000Z',
        requestedModel:route.model,requestedEffort:route.effort,quotaWriter:true,writerRouteSha256,
        accounting:await codexAccounting(home,session,startedAt,startedAt)} as WorkTime;
    (store.state.workLog ??= []).push(worker);
    await recordQuotaWriterSettings(store,worker.id,home,worker.accounting!);
    return {...f,worker,job,result,proposal,root,observations,binding,checks};
}
