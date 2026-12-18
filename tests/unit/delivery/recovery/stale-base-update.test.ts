import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { BASE, HEAD, cleanupFakes, fakeGitHub } from '../support/fake-github';
import { resumeStaleBaseUpdate } from '../../../../server/delivery/recovery/stale-base-update';
import { conflictRefreshInstruction } from '../../../../server/delivery/harness/stage-instructions';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { inventoryStartupWait } from '../../../../server/scheduling/inventory-startup-wait';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { digest } from '../../../../server/store/readback-evidence';
import { workerProfile } from '../../../../server/workers/worker-profiles';
import type { StageResult, WorkTime } from '../../../../src/shared';

afterEach(cleanupFakes);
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
