import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { vi } from 'vitest';
import type { EffectIntent, WorkTime } from '../../../../src/shared';
import { checkDirectory, boundCheckFiles } from '../../../../server/workers/bound-checks';
import type { BoundWriter } from '../../../../server/workers/bound-writer';
import type { QuotaRoute } from '../../../../server/workers/quota/routes';
import { QuotaObservations } from '../../../../server/workers/quota/observations';
import { codexAccounting } from '../../../../server/telemetry/run-accounting';
import { recordQuotaWriterSettings } from '../../../../server/telemetry/record-quota-writer-settings';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { BASE, fakeGitHub } from '../../delivery/support/fake-github';
import { freshStageResult } from '../../delivery/support/fresh-stage-result';
import { records, writeThread } from '../../telemetry/attribution/records';
import { workerProfile } from '../../../../server/workers/worker-profiles';
import { enqueueRequest } from '../../../../server/scheduling/requests';

export async function quotaWriterFixture(scenario: 'proposal' | 'blocked-pr-read' | 'passed-pr-read' | 'historical' | 'earlier-reads' | 'recover' | 'base' = 'proposal',
    partialReviewInput = false) {
    vi.stubEnv('TMPDIR',realpathSync(tmpdir()));
    const blocked = scenario === 'blocked-pr-read';
    const f = fakeGitHub(11,{onDisk:true}), job = f.candidate({stage:'implement',pr:0, ...(blocked ? {head: ''} : {})});
    const store=f.store, root=f.artifactRoot(job);
    if (scenario === 'recover') job.head = '';
    if (scenario === 'base') Object.assign(job, { stage: 'update-base', pr: 110, repairReason: 'conflicts' });
    const recovery = scenario === 'recover' || scenario === 'base';
    const id=crypto.randomUUID(), session=crypto.randomUUID();
    const claim = recovery ? store.claimWork({projectId:store.project.id,kind:'delivery',id:job.id},'fixture',job.stage)!.id : crypto.randomUUID();
    if (recovery) store.finishClaim(claim,'completed');
    const startedAt='2026-11-30T13:00:00.000Z', event={worker:crypto.randomUUID(),project:'other',account:'a'.repeat(64),
        at:'2026-11-30T12:59:00.000Z',until:'2026-11-30T13:15:00.000Z',basis:'cooldown' as const,
        replaySafe:true,window:'seven_day' as const};
    const observations=new QuotaObservations(store.db); observations.record(event);
    const route:QuotaRoute={kind:'quota',project:store.project.id,repository:store.project.repository,job:job.id,ticket:job.key,
        role:'developer',provider:'codex',stage:'implement',model:'gpt-6-astra',effort:'high',observation:event};
    if (scenario === 'base') Object.assign(route, {stage: 'update-base', pr: job.pr, acceptedHead: job.head});
    const binding:BoundWriter={route,episode:null,head:scenario === 'base' ? job.head : job.candidateBase || job.head,claim,cwd:job.worktree,branch:job.branch,
        ...checkDirectory(store,job.id,id,null,true)};
    const check = resolve(binding.outputs, 'checks.txt');
    const proposal = resolve(binding.outputs, 'pr.json');
    const result = freshStageResult(job, blocked ? binding.head : 'e'.repeat(40), check, false);
    writeFileSync(check, 'isolated checks passed');
    if (recovery) result.prerequisites = null;
    if (scenario === 'recover') result.approach = job.approach;
    if (scenario === 'recover' || scenario === 'proposal' || scenario === 'historical' || scenario === 'earlier-reads') {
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
    if (scenario === 'base') result.evidence.push({ ...result.evidence[0], kind: 'pr', id: 'pr-url', path: '',
        url: 'https://github.com/' + store.project.repository + '/pull/' + job.pr });
    if (partialReviewInput) {
        const path = resolve(binding.outputs, 'partial-comparison.txt');
        writeFileSync(path, 'partial comparison evidence');
        Object.assign(result, { resolution: null, knowledgeCitations: [], expectedReviewInputs: [
            { id: 'comparison', locator: 'comparison evidence', path, expectedSha256: null, producer: id, coverage: 'partial' },
        ] });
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
        stage:'github-'+job.stage,status:blocked ? 'blocked' : 'completed',executionStatus:'completed',startedAt,endedAt:'2026-11-30T13:16:00.000Z',
        requestedModel:route.model,requestedEffort:route.effort,quotaWriter:true,writerRouteSha256,
        accounting:await codexAccounting(home,session,startedAt,startedAt)} as WorkTime;
    (store.state.workLog ??= []).push(worker);
    await recordQuotaWriterSettings(store,worker.id,home,worker.accounting!);
    return {...f,worker,job,result,proposal,root,observations,binding,checks};
}

export async function stoppedQuotaWriterFixture(scenario: 'base' | 'recover' = 'recover', partialReviewInput = false) {
    const f = await quotaWriterFixture(scenario, partialReviewInput);
    const { store, job, worker, binding, delivery, observations, result } = f;
    const sha = worker.quotaSettingsSha256!;
    delete worker.quotaSettingsSha256;
    delete worker.observedModel;
    delete worker.observedEffort;
    Object.assign(worker, { lane: 'delivery', processId: 2147483646 });
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    const profile = workerProfile(worker.stage, false), projectId = store.project.id, repository = store.project.repository;
    const save = (name: string, value: unknown) => writeFileSync(resolve(dir, name + '.json'), JSON.stringify(value));
    save('assignment', { writerBinding: binding, id: worker.id, claimId: worker.claimId, work: { projectId, kind: 'delivery', id: job.id },
        role: 'developer', stage: worker.stage, lane: 'delivery', profile: profile.name, scope: { repository, worktree: job.worktree, artifacts: dir } });
    save('provider', { project: projectId, repository, role: 'developer', provider: 'codex', readOnly: false,
        model: worker.requestedModel, effort: worker.requestedEffort, writerRouteSha256: worker.writerRouteSha256 });
    save('assignment-identity', { attemptId: worker.id, requestId: job.id, projectId, repository, role: 'developer', threadId: worker.sessionId });
    save('capabilities', profile);
    Object.assign(job, { status: 'blocked', stop: { at: worker.endedAt, kind: 'error' }, admittedAssignees: ['owner'] });
    mkdirSync(resolve(job.worktree, '.git'), { recursive: true });
    const owner = { fresh: true, complete: true, project: projectId, key: job.key, ownership: { status: 'clear' } };
    const refresh = vi.fn(async () => {});
    Object.assign(delivery, { sessionBridge: { refresh, forProject: () => owner } });
    Object.assign(delivery.engine.agents, { quota: { observations } });
    const request = enqueueRequest(store, scenario === 'base' ? 'reconcile-base-update' : 'reconcile-implementation', job.key, worker.id);
    request.status = 'working';
    const claim = store.claimWork({ projectId, kind: 'reconciliation', id: request.id }, 'fixture', request.action)!;
    const pr = { state: 'open', draft: false, merged_at: null, number: job.pr,
        head: { sha: job.head, ref: job.branch, repo: { full_name: repository } },
        base: { ref: store.project.target, sha: BASE } };
    const verifyPR = vi.spyOn(delivery, 'verifyPR').mockImplementation(async () => structuredClone(pr));
    const runWorker = vi.spyOn(delivery.engine.agents, 'run').mockImplementation(async () => { throw Error('Unexpected worker dispatch'); });
    f.state.local.head = result.commit;
    delivery.execute = vi.fn<typeof delivery.execute>(async (program, args, options) => {
        if (!options?.readOnly) throw Error('Unexpected mutation');
        if (program === 'gh' && args[1]?.endsWith('/issues/11')) return JSON.stringify({ number: 11, html_url: f.issueUrl, state: 'open', assignees: [{ login: 'owner' }] });
        const cmd = args.join(' ');
        if (cmd === 'rev-parse --show-toplevel') return job.worktree;
        if (cmd === 'rev-parse HEAD') return f.state.local.head;
        if (cmd.startsWith('status --porcelain=v2')) return '# branch.oid ' + result.commit + '\n# branch.head ' + job.branch;
        if (cmd.startsWith('merge-base') || cmd.startsWith('rev-list') || cmd.startsWith('log ')) return '';
        return f.execute(program, args, options);
    });
    return { ...f, owner, sha, dir, request, claim, pr, verifyPR, refresh, runWorker };
}

/** Persist a synthetic Effect associated only by the issue or original worker identity. */
export function quotaFixtureEffect(f: Awaited<ReturnType<typeof stoppedQuotaWriterFixture>>, fields: Partial<EffectIntent>) {
    f.store.putEffect({ id: 'fixture-effect', work: { projectId: f.store.project.id, kind: 'reconciliation', id: 'other-work' },
        attemptId: f.worker.id, operation: 'github-issue-comment', target: 'fixture-target', authorization: 'fixture',
        payload: {}, expectedState: {}, status: 'prepared', createdAt: '', dispatchedAt: '', verifiedAt: '',
        receipt: null, error: '', elapsedMs: null, ...fields });
}

/** The isolated Git observations and writes for the ordinary stale-base salvage path. */
export function quotaBaseSalvage(f: Awaited<ReturnType<typeof stoppedQuotaWriterFixture>>) {
    const { delivery, job, result, state, binding } = f;
    const read = delivery.execute;
    let preserved = '';
    vi.spyOn(f.engine.maintenance, 'verifyCandidate').mockResolvedValue(undefined);
    const execute = vi.fn<typeof delivery.execute>(async (program, args, options) => {
        if (program === 'gh' && args[1]?.endsWith('/commits/' + f.store.project.target))
            return JSON.stringify({ sha: BASE });
        if (program === 'git') {
            if (args[0] === 'update-ref') {
                if (preserved || args[2] !== result.commit) throw Error('Unexpected salvage ref write');
                preserved = result.commit;
                return '';
            }
            if (args[0] === 'reset') {
                if (preserved !== result.commit || args[1] !== '--keep' || args[2] !== binding.head)
                    throw Error('Unexpected salvage reset');
                state.local.head = binding.head;
                return '';
            }
            if (args[0] === 'rev-parse' && args.at(-1)?.startsWith('refs/office/salvage/')) return preserved;
            if (args[0] === 'merge-base' && args[1] === BASE) return job.head;
            if (args[0] === 'for-each-ref' || args[0] === 'submodule') return '';
        }
        return read(program, args, options);
    });
    delivery.execute = execute;
    return execute;
}
