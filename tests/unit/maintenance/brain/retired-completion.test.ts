import { afterEach, expect, test, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { coordination } from '../../../../server/scheduling/coordination';
import { reconcileCompletedCheckpoints } from '../../../../server/maintenance/completed-checkpoints';
import { maintenanceUpdate } from '../../../../src/work/maintenance-update';
import { supersedablePriorRuns } from '../../../../server/maintenance/unverified-prior-runs';
import { workKey } from '../../../../src/shared';

const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(store => store.close()));
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
function fixture() {
    const store = new Store(':memory:', projectById('brain')); stores.push(store);
    store.state.coordination = { ...coordination(), enabled: true };
    const native: any = { id: '82f25902-1434-4b29-af9a-51d048042ae7', authorId: '01a1a36d-8487-7b70-8921-28c0d1261940', publicationRunId: '3eb465ed-8941-43be-bd91-c633c9239829', slotDate: '2026-11-03', phase: 'completed', completedAt: '2026-11-04T10:30:00Z', outcome: 'published', reportSha256: '', prs: [{ number: 313, headSha: 'b'.repeat(40), mergeCommit: 'c'.repeat(40), files: [{path: 'knowledge/tooling/test.md', sha256: hash('published\n')}] }] };
    const checkpoint: any = { id: 'checkpoint', runId: 'run', date: native.slotDate, status: 'blocked', detail: 'Missing history', endedAt: 'old' };
    const run: any = { id: 'run', checkpointId: 'checkpoint', nativeRunId: native.id, status: 'blocked', stage: 'brain-maintenance', endedAt: '2026-11-03T23:00:00Z', error: 'Missing history', retirement: { kind: 'incomplete-history', at: '2026-11-04T12:00:00Z', reason: 'History is incomplete' }, readbackRetry: {attempts: 3, exhausted: true, history: ['original']}, steps: [{ stage: 'brain-maintenance', result: { outcome: 'blocked', summary: 'Closes #312', ledger: '', blocker: 'Missing history', receipts: [{id: 'uncertain', action: 'old write', target: 'old', verified: false, uncertain: true, detail: 'Not resolved'}], candidates: [] } }] };
    const worker: any = { id: 'worker', requestId: 'run', sessionId: native.authorId, stage: 'brain-maintenance', status: 'failed', startedAt: '2026-11-03T22:00:00Z', endedAt: run.endedAt };
    store.state.workLog = [worker]; store.state.coordination.checkpoints = [checkpoint];
    store.state.maintenance = { runs: [run], lastDaily: '2026-11-01', lastWeekly: '', ledger: 'Original gaps' };
    const state: any = { completed: { [native.slotDate]: native }, active: null };
    const capture = 'a'.repeat(24), follow: any = { runId: native.id, authorId: native.authorId, publicationRunId: native.publicationRunId, state: 'completed', steps: [{status: 'completed'}], captures: [{id: capture, pr: 313, paths: ['knowledge/tooling/test.md'], status: 'accepted'}], cleanup: [{head: native.prs[0].headSha, status: 'completed'}] };
    const report: any = {runId: native.id, outcome: 'published'};
    native.reportSha256 = hash(JSON.stringify(report));
    const disposition: any = {as: 'accepted', at: '2026-11-04T10:31:00Z', pr: 313, mergeCommit: native.prs[0].mergeCommit, publications: [{path: 'knowledge/tooling/test.md', commit: native.prs[0].mergeCommit, contentSha256: native.prs[0].files[0].sha256}]};
    const read = vi.fn((path: string) => {
        if (path.endsWith('/nightly.json')) return JSON.stringify(state);
        if (path.includes('/follow-up/')) return JSON.stringify(follow);
        if (path.includes('/reports/')) return JSON.stringify(report);
        if (path.endsWith('/harvest.json')) return JSON.stringify({candidates: {[capture]: {disposition}}});
        throw new Error(`Unexpected private read ${path}`);
    });
    const git = { left: false, bytes: 'published\n', merged: true };
    const execute: any = vi.fn(async (program: string, args: string[]) => {
        if (program === 'gh') return JSON.stringify({state: git.merged ? 'MERGED' : 'OPEN', headRefOid: native.prs[0].headSha, mergeCommit: {oid: native.prs[0].mergeCommit}});
        if (args[0] === 'ls-remote') return `${'e'.repeat(40)}\trefs/heads/main\n`;
        if (args[0] === 'worktree') return git.left ? `HEAD ${native.prs[0].headSha}\n` : '';
        if (args[0] === 'show') return git.bytes;
        return '';
    });
    return {store, checkpoint, run, native, worker, state, follow, report, disposition, read, execute, git};
}

test.each(['blocked', 'interrupted'])('an archived failed native run remains %s without opening any completion evidence', async status => {
    const a = fixture();
    a.run.status = status;
    a.run.retirement.failedNative = { caseKey: hash('original case'), evidence: hash('held'), proof: hash('failed') };
    const before = structuredClone(a.store.state);
    const now = a.store.clock.now().getTime();
    // This same synthetic ledger would establish later completion for a legacy retirement below.
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute, now);
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute, now + 6 * 60_000);
    expect(a.read).not.toHaveBeenCalled();
    expect(a.execute).not.toHaveBeenCalled();
    expect(a.store.state).toEqual(before);
});

test('later native completion closes the retired attempt without certifying its missing history, and is idempotent', async () => {
    const a = fixture(), original = structuredClone(a.run);
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute);
    expect(a.run.status).toBe('completed'); expect(a.checkpoint.status).toBe('completed');
    expect(a.run.nativeCompletion).toMatchObject({historicalEvidence: 'incomplete', completedAt: a.native.completedAt});
    for (const key of ['error', 'endedAt', 'retirement', 'readbackRetry']) expect(a.run[key]).toEqual(original[key]);
    expect(a.run.steps.slice(0, -1)).toEqual(original.steps);
    a.run.steps[0].result.receipts.push({id: 'issue', action: 'read', target: 'https://github.com/JFusco/brain/issues/312', verified: true, uncertain: false, detail: ''});
    expect(maintenanceUpdate({...a.store.state, project: a.store.project})?.next).toContain('Historical Office evidence gaps');
    a.run.steps[0].result.receipts.pop();
    expect(a.store.state.maintenance!.ledger).toBe('Original gaps');
    expect(a.store.state.maintenance!.lastDaily).toBe('2026-11-03');
    expect(supersedablePriorRuns(a.store, [a.run], true)).toEqual([]);
    const readCount = a.read.mock.calls.length;
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute);
    expect(a.read).toHaveBeenCalledTimes(readCount); expect(a.run.steps).toHaveLength(2);
    expect(a.execute.mock.calls.every((call: any[]) => call[2].readOnly === true)).toBe(true);
    expect(JSON.parse(a.run.steps.at(-1).result.receipts[0].detail).priorRun.status).toBe('blocked');
});

test.each(['not-retired', 'wrong-run', 'wrong-author', 'wrong-date', 'wrong-publication', 'active-native', 'active-worker', 'active-recovery', 'uncertain-effect', 'incomplete-followup', 'pending-capture', 'wrong-capture-hash', 'wrong-report', 'cleanup-left', 'wrong-merged-bytes', 'unmerged-pr', 'paused', 'draining', 'missing-file', 'changed-ledger'])('keeps %s blocked', async scenario => {
    const a = fixture();
    if (scenario === 'not-retired') delete a.run.retirement;
    if (scenario === 'wrong-run') a.run.nativeRunId = 'other';
    if (scenario === 'wrong-author') a.worker.sessionId = 'other';
    if (scenario === 'wrong-date') a.native.slotDate = '2026-11-02';
    if (scenario === 'wrong-publication') a.follow.publicationRunId = '82f25902-1434-4b29-af9a-51d048042ae7';
    if (scenario === 'active-native') a.state.active = a.native;
    if (scenario === 'active-worker') a.worker.status = 'running';
    if (scenario === 'active-recovery') a.store.state.coordination!.requests = [{id: 'r', key: 'checkpoint', action: 'retry-checkpoint', status: 'working'} as any];
    if (scenario === 'uncertain-effect') a.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)').run('effect', workKey({projectId: 'brain', kind: 'maintenance', id: a.run.id}), 'uncertain', '{}');
    if (scenario === 'incomplete-followup') a.follow.steps[0].status = 'pending';
    if (scenario === 'pending-capture') a.disposition.as = 'pending';
    if (scenario === 'wrong-capture-hash') a.disposition.publications[0].contentSha256 = 'f'.repeat(64);
    if (scenario === 'wrong-report') a.report.outcome = 'unchanged';
    if (scenario === 'cleanup-left') a.git.left = true;
    if (scenario === 'wrong-merged-bytes') a.git.bytes = 'different\n';
    if (scenario === 'unmerged-pr') a.git.merged = false;
    if (scenario === 'paused') a.store.state.paused = true;
    if (scenario === 'draining') a.store.state.draining = true;
    if (scenario === 'missing-file') a.read.mockImplementation(() => {throw new Error('unreadable');});
    if (scenario === 'changed-ledger') {
        const execute = a.execute.getMockImplementation()!;
        a.execute.mockImplementation(async (...args: any[]) => {const result = await execute(...args); a.state.extra = 'changed'; return result;});
    }
    const before = structuredClone(a.store.state);
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute);
    expect(a.store.state).toEqual(before);
});

test.each(['status', 'nativeRunId', 'retirement'])('a changed %s during evidence reads cannot be applied to the new state', async field => {
    const a = fixture(), execute = a.execute.getMockImplementation()!;
    a.execute.mockImplementation(async (...args: any[]) => {const result = await execute(...args); a.run[field] = field === 'status' ? 'working' : 'changed'; return result;});
    await reconcileCompletedCheckpoints(a.store, a.read, a.execute);
    expect(a.checkpoint.status).toBe('blocked'); expect(a.run.nativeCompletion).toBeUndefined();
});
