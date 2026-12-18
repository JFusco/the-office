import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { BASE, HEAD, cleanupFakes, fakeGitHub } from '../support/fake-github';
import { resumeStaleBaseUpdate, savedStaleBaseWriter } from '../../../../server/delivery/recovery/stale-base-update';
import { recoverCompletedQuota } from '../../../../server/delivery/attempts/quota/recover-completed';
import { stoppedQuotaWriterFixture, quotaFixtureEffect, quotaBaseSalvage } from '../../workers/quota/writer-evidence-fixture';
import { conflictRefreshInstruction } from '../../../../server/delivery/harness/stage-instructions';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { inventoryStartupWait } from '../../../../server/scheduling/inventory-startup-wait';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { digest } from '../../../../server/store/readback-evidence';
import { workerProfile } from '../../../../server/workers/worker-profiles';
import type { StageResult, WorkTime } from '../../../../src/shared';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });
const LOCAL = 'c'.repeat(40);

function fixture() {
    const f = fakeGitHub();
    const job = f.candidate({ stage: 'update-base', repairReason: 'conflicts', status: 'blocked', pr: 42 });
    job.prUrl = 'https://github.com/' + f.store.project.repository + '/pull/42';
    job.stop = { kind: 'uncertain-effect', at: f.store.clock.now().toISOString() };
    const subject = { projectId: f.store.project.id, kind: 'delivery' as const, id: job.id };
    const retired = f.store.claimWork(subject, 'developer', 'update-base', 'delivery')!;
    f.store.finishClaim(retired.id, 'completed');
    const worker = {
        id: 'original-writer', requestId: job.id, ticket: job.key, stage: 'github-update-base',
        role: 'developer', status: 'completed', executionStatus: 'completed', provider: 'claude',
        processId: 2147483646, endedAt: f.store.clock.now().toISOString(), sessionId: 'original-writer',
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
    job.steps = [{ stage: 'update-base', result }];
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
    put('assignment.json', { id: worker.id, stage: worker.stage, role: worker.role, claimId: retired.id,
        lane: 'delivery', work: subject, scope: { repository: project.repository, worktree: job.worktree, artifacts: dir }, profile: profile.name });
    put('capabilities.json', profile);
    put('assignment-identity.json', { attemptId: worker.id, requestId: job.id, projectId: project.id,
        repository: project.repository, role: worker.role, threadId: worker.sessionId });

    const pr = { state: 'open', draft: false, merged_at: null,
        head: { sha: HEAD, ref: job.branch }, base: { sha: BASE, ref: project.target } };
    vi.spyOn(f.delivery, 'verifyPR').mockImplementation(async () => structuredClone(pr));
    vi.spyOn(f.delivery, 'api').mockResolvedValue({ sha: BASE });
    vi.spyOn(f.engine.maintenance, 'verifyCandidate').mockImplementation(async () => {
        if (f.state.local.dirty) throw new Error('Worktree changed');
    });
    f.delivery.sessionBridge = {
        refresh: vi.fn(async () => {}),
        forProject: vi.fn(() => ({ fresh: true, complete: true, project: project.id, key: job.key, ownership: { status: 'clear' } })),
    } as never;
    let mergeBase = HEAD, preserved = '';
    f.state.local.head = LOCAL;
    f.delivery.execute = vi.fn(async (program, args, options) => {
        expect(program).toBe('git');
        if (args[0] === 'update-ref') {
            expect(args[2]).toBe(LOCAL);
            expect(preserved).toBe('');
            preserved = LOCAL;
            return '';
        }
        if (args[0] === 'reset') {
            expect(preserved).toBe(LOCAL);
            expect(args).toEqual(['reset', '--keep', HEAD]);
            f.state.local.head = HEAD;
            return '';
        }
        if (args[0] === 'clean') return '';
        expect(options?.readOnly).toBe(true);
        if (args[0] === 'rev-parse') {
            if (args[1] === 'HEAD') return f.state.local.head;
            if (args.at(-1)?.startsWith('refs/office/salvage/')) return preserved;
            return BASE;
        }
        if (args[0] === 'merge-base') return mergeBase;
        if (args[0] === 'for-each-ref' || args[0] === 'cat-file' || args[0] === 'status' || args[0] === 'submodule') return '';
        if (args[0] === 'branch') return job.branch;
        throw new Error('Unexpected command ' + args.join(' '));
    });
    const request = enqueueRequest(f.store, 'reconcile-base-update', job.key, worker.id);
    request.status = 'working';
    const claim = f.store.claimWork({ projectId: project.id, kind: 'reconciliation', id: request.id }, 'pm', request.action, 'delivery')!;
    const resume = () => withAssignment(claim, 'delivery', () => resumeStaleBaseUpdate(f.delivery, request, job));
    return { f, job, pr, resume, request, result, upToDate: () => { mergeBase = BASE; } };
}

test('queues the original PR with the saved local merge and keeps all prior results', async () => {
    const x = fixture(), history = structuredClone(x.job.steps);
    await x.resume();
    expect(x.job).toMatchObject({ status: 'queued', stage: 'update-base', head: HEAD,
        steps: history, baseRefreshResume: { localHead: LOCAL, publishedHead: HEAD, requestId: x.request.id } });
    const prompt = conflictRefreshInstruction(x.f.store.project, x.job, x.f.store.dataRoot);
    expect(prompt).toContain('reviewed at ' + HEAD);
    expect(prompt).toContain('HEAD is exactly ' + HEAD);
    expect(prompt).toContain('preserved merge ' + LOCAL);
    expect(x.f.state.local.head).toBe(HEAD);
    await expect(x.resume()).rejects.toThrow('stopped, finished conflict update');
});

test.each(['published head', 'uncertain receipt', 'dirty worktree', 'changed proof', 'held owner'])(
    'preserves the stop when the %s precondition fails', async reason => {
        const x = fixture();
        if (reason === 'published head') x.pr.head.sha = 'd'.repeat(40);
        if (reason === 'uncertain receipt') x.result.receipts.push({ id: 'uncertain', uncertain: true } as StageResult['receipts'][number]);
        if (reason === 'dirty worktree') x.f.state.local.dirty = true;
        if (reason === 'changed proof') x.result.receipts.push({ id: 'added', verified: true, uncertain: false } as StageResult['receipts'][number]);
        if (reason === 'held owner') vi.mocked(x.f.delivery.sessionBridge!.forProject).mockReturnValueOnce({
            fresh: true, complete: true, project: x.f.store.project.id, key: x.job.key, ownership: { status: 'owned' },
        } as never);
        const before = structuredClone(x.job);
        await expect(x.resume()).rejects.toThrow();
        expect(x.job).toEqual(before);
    },
);

test('leaves an up-to-date result for normal reconciliation without moving the checkout', async () => {
    const x = fixture(), before = structuredClone(x.job);
    x.upToDate();
    await expect(x.resume()).resolves.toBe(false);
    expect(x.job).toEqual(before);
    expect(x.f.state.local.head).toBe(LOCAL);
});


test('the admitted reconciliation waits in the queue while another session owns the original ticket', () => {
    const x = fixture();
    x.request.status = 'queued';
    const report = { fresh: true, complete: true, ownership: { status: 'owned' } };
    const bridge = { firstCompleteAt: new Date().toISOString(), forProject: () => report } as never;
    expect(inventoryStartupWait(x.f.store, x.request, bridge)).toMatchObject({ state: 'waiting' });
    expect(x.request.status).toBe('queued');
    report.ownership.status = 'clear';
    expect(inventoryStartupWait(x.f.store, x.request, bridge)).toBeNull();
});

async function quotaFixture() {
    const f = await stoppedQuotaWriterFixture('base');
    await expect(withAssignment(f.claim, 'delivery', () => recoverCompletedQuota(f.delivery, f.request))).resolves.toBe(true);
    const execute = quotaBaseSalvage(f);
    return { ...f, execute, resume: () => withAssignment(f.claim, 'delivery', () => resumeStaleBaseUpdate(f.delivery, f.request, f.job)) };
}

test('savedStaleBaseWriter admits only a matching sealed quota step and settings', async () => {
    const f = await quotaFixture(), step = f.job.steps.at(-1)!;
    expect(savedStaleBaseWriter(f.store, f.job)).toEqual({ worker: f.worker, result: f.result });
    const original = structuredClone(step);
    // Missing workerId reaches the quota-specific refusal even though the generic guard permits it.
    for (const changed of [{ workerId: undefined }, { workerId: 'another-worker' }, { boundWriterSha256: 'a'.repeat(64) },
        { nativeResultSha256: 'b'.repeat(64) }, { quotaWriter: undefined }]) {
        Object.assign(step, changed);
        expect(savedStaleBaseWriter(f.store, f.job)).toBeUndefined();
        Object.assign(step, original);
    }
    delete f.worker.quotaSettingsSha256;
    expect(savedStaleBaseWriter(f.store, f.job)).toBeUndefined();
    f.worker.quotaSettingsSha256 = f.sha;
    expect(savedStaleBaseWriter(f.store, f.job)).toBeDefined();
});

test.each(['head', 'result'] as const)('candidate refuses a quota step with changed %s despite its matching digest', async change => {
    const f = await quotaFixture();
    if (change === 'head') f.job.head = 'd'.repeat(40);
    else {
        const step = f.job.steps.at(-1)!;
        step.result.summary = 'Changed sealed summary';
        step.nativeResultSha256 = digest(step.result);
    }
    expect(savedStaleBaseWriter(f.store, f.job)).toBeDefined();
    f.verifyPR.mockClear();
    await expect(f.resume()).rejects.toThrow('Original sealed quota writer or published head differs');
    expect(f.verifyPR).not.toHaveBeenCalled();
    expect(f.job.baseRefreshResume).toBeUndefined();
});

test('unchanged quota evidence permits ordinary stale-base salvage', async () => {
    const f = await quotaFixture(), history = structuredClone(f.job.steps);
    await expect(f.resume()).resolves.toBe(true);
    expect(f.job).toMatchObject({ status: 'queued', steps: history,
        baseRefreshResume: { localHead: f.result.commit, publishedHead: f.binding.head, requestId: f.request.id } });
    expect(f.state.local.head).toBe(f.binding.head);
    expect(f.worker.quotaSettingsSha256).toBe(f.sha);
    expect(f.runWorker).not.toHaveBeenCalled();
});

test.each([undefined, 'other/repository'])('stale-base read-back refuses unbound initial PR repository %s', async repository => {
    const f = await quotaFixture(), before = structuredClone(f.job);
    f.verifyPR.mockClear();
    f.verifyPR.mockResolvedValueOnce({ ...f.pr, head: { ...f.pr.head, repo: repository && { full_name: repository } } });
    await expect(f.resume()).rejects.toThrow('open PR or its target changed');
    expect(f.verifyPR).toHaveBeenCalledTimes(1);
    expect(f.execute.mock.calls.filter(([program, , options]) => program === 'git' && !options?.readOnly)).toEqual([]);
    expect(f.job).toEqual(before);
});

test.each(['repository', 'checks', 'worker effect', 'issue effect'] as const)(
    'late %s drift refuses quota salvage before any Git write', async change => {
        const f = await quotaFixture(), before = structuredClone(f.job);
        f.verifyPR.mockClear();
        f.verifyPR.mockImplementationOnce(async () => structuredClone(f.pr)).mockImplementationOnce(async () => {
            if (change === 'repository') return { ...f.pr, head: { ...f.pr.head, repo: { full_name: 'other/repository' } } };
            if (change === 'checks') writeFileSync(f.checks[0].file.path, 'changed after candidate proof');
            if (change === 'worker effect') quotaFixtureEffect(f, { status: 'prepared' });
            if (change === 'issue effect') quotaFixtureEffect(f, {
                work: { projectId: f.store.project.id, kind: 'issue', id: f.job.key.slice(3) },
                attemptId: 'another-worker', status: 'uncertain',
            });
            return structuredClone(f.pr);
        });
        await expect(f.resume()).rejects.toThrow(change === 'repository' ? 'published head or current target changed' :
            change === 'checks' ? 'exact-head check output changed' : 'subject write still needs read-back');
        expect(f.verifyPR).toHaveBeenCalledTimes(2);
        expect(f.execute.mock.calls.filter(([program, , options]) => program === 'git' && !options?.readOnly)).toEqual([]);
        expect(f.job).toEqual(before);
        expect(f.job.baseRefreshResume).toBeUndefined();
        expect(f.state.local.head).toBe(f.result.commit);
        expect(f.worker.quotaSettingsSha256).toBe(f.sha);
        expect(f.runWorker).not.toHaveBeenCalled();
    },
);

const historical = '7'.repeat(40);
function conflict() {
    const x = fixture(), { delivery, store } = x.f, { repository, target } = store.project;
    const repo = { full_name: repository }, graphRepo = { nameWithOwner: repository };
    Object.assign(x.pr.head, { repo });
    Object.assign(x.pr.base, { repo, sha: historical });
    Object.assign(x.pr, { number: 42, html_url: x.job.prUrl, merged_at: null, mergeable: false, mergeable_state: 'dirty' });
    const comparison = { status: 'ahead', behind_by: 0, ahead_by: 2, base_commit: { sha: historical }, merge_base_commit: { sha: historical } };
    const pull = { number: 42, url: x.job.prUrl, state: 'OPEN', isDraft: false, headRefOid: HEAD, headRefName: x.job.branch,
        baseRefOid: historical, baseRefName: target, mergeable: 'CONFLICTING', mergeStateStatus: 'DIRTY',
        headRepository: graphRepo, baseRepository: graphRepo, baseRef: { target: { oid: BASE } } };
    const branch = { target: { oid: BASE } };
    const execute = delivery.execute;
    let reads = 0;
    vi.mocked(delivery.api).mockImplementation(async path => {
        if (path === 'commits/' + target) return { sha: BASE };
        expect(path).toBe('compare/' + historical + '...' + BASE);
        return comparison;
    });
    const signals = { change: () => {} };
    delivery.execute = async (program, args, options) => {
        if (program !== 'gh') return execute(program, args, options);
        expect(args).toEqual(['api','graphql','--input','-']);
        expect(options?.readOnly).toBe(true);
        expect(JSON.parse(String(options?.input)).variables.ref).toBe('refs/heads/' + target);
        if (++reads === 2) signals.change();
        return JSON.stringify({ data: { repository: { ref: branch, pullRequest: pull } } });
    };
    return { ...x, comparison, pull, branch, signals, reads: () => reads };
}

test('uses two independent live references and preserves the merge only for local refresh', async () => {
    const x = conflict();
    await expect(x.resume()).resolves.toBe(true);
    expect(x.reads()).toBe(2);
    expect(x.job.baseRefreshResume?.localHead).toBe(LOCAL);
    expect(x.f.state.local.head).toBe(HEAD);
});

test.each(['fork','unrelated','moved branch','moved PR target','head','draft','clean','current candidate'])(
    'holds a historical conflict without touching the checkout on %s', async change => {
        const x = conflict();
        if (change === 'fork') Object.assign(x.pr.head, { repo: { full_name: 'fork/example' } });
        if (change === 'unrelated') x.comparison.merge_base_commit.sha = HEAD;
        if (change === 'current candidate') x.upToDate();
        x.signals.change = () => {
            if (change === 'moved branch') x.branch.target.oid = HEAD;
            if (change === 'moved PR target') x.pull.baseRef.target.oid = HEAD;
            if (change === 'head') x.pull.headRefOid = LOCAL;
            if (change === 'draft') x.pull.isDraft = true;
            if (change === 'clean') x.pull.mergeable = 'MERGEABLE';
        };
        await expect(x.resume()).rejects.toThrow();
        expect(x.f.state.local.head).toBe(LOCAL);
        expect(x.job.baseRefreshResume).toBeUndefined();
    });

test.each([false, true])('checks both conflict observations for a sealed quota writer, final REST drift %s', async drift => {
    const f = await quotaFixture();
    const { job, store, delivery } = f;
    const repo = store.project.repository, target = store.project.target;
    const url = 'https://github.com/' + repo + '/pull/' + job.pr;
    job.prUrl = url;
    const pr = { ...f.pr, html_url: url, mergeable: false, mergeable_state: 'dirty',
        base: { ref: target, sha: historical, repo: { full_name: repo } } };
    f.verifyPR.mockClear().mockResolvedValueOnce(pr).mockResolvedValueOnce(
        drift ? { ...pr, base: { ...pr.base, sha: BASE } } : pr);
    const branch = { target: { oid: BASE } };
    const pullRequest = { number: job.pr, url, state: 'OPEN', isDraft: false, headRefOid: job.head,
        headRefName: job.branch, baseRefName: target, baseRefOid: historical, baseRef: branch, mergeable: 'CONFLICTING',
        mergeStateStatus: 'DIRTY', headRepository: { nameWithOwner: repo }, baseRepository: { nameWithOwner: repo } };
    let reads = 0;
    delivery.execute = async (program, args, options) => {
        if (program === 'gh' && args[1] === 'graphql') {
            expect(options?.readOnly).toBe(true);
            reads++;
            return JSON.stringify({ data: { repository: { ref: branch, pullRequest } } });
        }
        if (program === 'gh' && args[1]?.endsWith('/compare/' + historical + '...' + BASE)) {
            expect(options?.readOnly).toBe(true);
            return JSON.stringify({ status: 'ahead', behind_by: 0, ahead_by: 1,
                base_commit: { sha: historical }, merge_base_commit: { sha: historical } });
        }
        return f.execute(program, args, options);
    };
    if (drift) {
        await expect(f.resume()).rejects.toThrow('published head or current target changed');
        expect(f.execute.mock.calls.some(([program,, options]) => program === 'git' && !options?.readOnly)).toBe(false);
        expect(job.baseRefreshResume).toBeUndefined();
    } else {
        await expect(f.resume()).resolves.toBe(true);
        expect(reads).toBe(2);
        expect(job.baseRefreshResume?.localHead).toBe(f.result.commit);
    }
    expect(f.runWorker).not.toHaveBeenCalled();
});
