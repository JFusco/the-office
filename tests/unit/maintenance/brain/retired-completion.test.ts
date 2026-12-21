import { enqueueHistoryRetirement, historicalRecordDigest, retireIncompleteHistory } from '../../../../server/operations/retire-history';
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
    const harvest = { candidates: {[capture]: {disposition}} };
    const read = vi.fn((path: string) => {
        if (path.endsWith('/nightly.json')) return JSON.stringify(state);
        if (path.includes('/follow-up/')) return JSON.stringify(follow);
        if (path.includes('/reports/')) return JSON.stringify(report);
        if (path.endsWith('/harvest.json')) return JSON.stringify(harvest);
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
    return {store, checkpoint, run, native, worker, state, follow, report, disposition, harvest, read, execute, git};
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

function pendingPublication() {
    const a = fixture();
    delete a.run.retirement;
    a.worker.processId = 12345;
    Object.assign(a.report, { authorId: a.native.authorId, publicationRunId: a.native.publicationRunId,
        prs: a.native.prs.map(({number, headSha, files}: any) => ({number, headSha, files})) });
    a.native.reportSha256 = hash(JSON.stringify(a.report));
    const target = {kind: 'maintenance', id: a.run.id, sha256: historicalRecordDigest(a.run), completedNative: true};
    const intent = {acceptIncompleteHistory: true, reason: 'The operator accepts the missing original history.', targets: [target]};
    return {...a, intent};
}

function approvePublication(a = pendingPublication()) {
    const request = enqueueHistoryRetirement(a.store, a.intent, () => false);
    request.status = 'working';
    return {...a, request, recover: async () => retireIncompleteHistory(a.store, request, () => false, a.execute, undefined, a.read)};
}

test('explicit recovery verifies publication and retains incomplete history exactly once', async () => {
    const a = approvePublication(), original = structuredClone(a.run);
    await a.recover();
    expect(a.run.retirement.requestId).toBe(a.request.id);
    expect(a.run.retirement.completedNative).toBe(true);
    expect(a.run.nativeCompletion.historicalEvidence).toBe('incomplete');
    expect(a.run.error).toBe('Missing history');
    expect(a.run.readbackRetry).toEqual(original.readbackRetry);
    expect(a.run.steps.slice(0, -1)).toEqual(original.steps);
    expect(a.checkpoint.status).toBe('completed');
    expect(enqueueHistoryRetirement(a.store, a.intent, () => false)).toBe(a.request);
    expect(a.run.steps).toHaveLength(2);
});

test.each(['merged bytes', 'missing capture', 'omitted pending capture', 'contradictory capture merge', 'report identity', 'approval during read', 'checkpoint during read', 'checkpoint replaced during read', 'coordination disabled during read', 'duplicate native slot', 'duplicate publication slot', 'cleanup during file read'])('rejects changed %s without retiring', async fault => {
    const a = approvePublication(), original = structuredClone(a.run);
    if (fault === 'missing capture' || fault === 'omitted pending capture' || fault === 'contradictory capture merge') a.follow.captures = [];
    if (fault === 'omitted pending capture') a.disposition.as = 'pending';
    if (fault === 'contradictory capture merge') a.disposition.pr = 999;
    if (fault === 'merged bytes') a.git.bytes = 'changed';
    if (fault === 'report identity') {
        a.report.authorId = a.native.publicationRunId;
        a.native.reportSha256 = hash(JSON.stringify(a.report));
    }
    if (fault === 'approval during read') a.execute.mockImplementationOnce(async () => {
        a.request.historyRetirement!.reason = 'changed';
        return `${'e'.repeat(40)}\trefs/heads/main\n`;
    });
    if (fault === 'checkpoint during read') a.execute.mockImplementationOnce(async () => {
        a.checkpoint.detail = 'changed';
        return `${'e'.repeat(40)}\trefs/heads/main\n`;
    });
    if (fault === 'checkpoint replaced during read') a.execute.mockImplementationOnce(async () => {
        a.store.state.coordination!.checkpoints[0] = structuredClone(a.checkpoint);
        return `${'e'.repeat(40)}\trefs/heads/main\n`;
    });
    if (fault === 'coordination disabled during read') a.execute.mockImplementationOnce(async () => {
        a.store.state.coordination!.enabled = false;
        return `${'e'.repeat(40)}\trefs/heads/main\n`;
    });
    if (fault === 'duplicate native slot' || fault === 'duplicate publication slot') {
        a.state.completed['2026-11-02'] = {...a.native, slotDate: '2026-11-02',
            ...(fault === 'duplicate native slot' ? {publicationRunId: crypto.randomUUID()} : {id: crypto.randomUUID()})};
    }
    if (fault === 'cleanup during file read') {
        const execute = a.execute.getMockImplementation()!;
        a.execute.mockImplementation(async (program: string, args: string[], options: unknown) => {
            const result = await execute(program, args, options);
            if (program === 'git' && args[0] === 'show') a.git.left = true;
            return result;
        });
    }
    await expect(a.recover()).rejects.toThrow('could not be verified');
    expect(a.store.state.maintenance!.runs[0]).toEqual(original);
    expect(a.store.state.coordination!.checkpoints[0].status).toBe('blocked');
});

type PendingPublication = ReturnType<typeof pendingPublication>;

function unsettled(a: PendingPublication, key: string, status: string, attemptId: string) {
    a.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
        .run('effect', key, status, JSON.stringify({attemptId}));
}

const competingWork: [string, (a: PendingPublication) => void][] = [
    ['uncertain checkpoint Effect', a => unsettled(a, `brain:checkpoint:${a.checkpoint.id}`, 'uncertain', 'other')],
    ['uncertain recovery Effect', a => unsettled(a, `brain:reconciliation:recovery:${a.run.id}`, 'uncertain', 'other')],
    ['dispatching native attempt Effect', a => unsettled(a, 'brain:issue:312', 'dispatching', a.run.nativeRunId)],
    ['dispatching run attempt Effect', a => unsettled(a, 'brain:issue:312', 'dispatching', a.run.id)],
    ['dispatching worker attempt Effect', a => unsettled(a, 'brain:issue:312', 'dispatching', a.worker.id)],
    ['working maintenance reconciliation', a => {
        (a.store.state.coordination!.requests ??= []).push({id: 'reconcile', key: a.run.id, action: 'reconcile-maintenance', status: 'working'} as any);
    }],
    ['queued checkpoint retry', a => {
        (a.store.state.coordination!.requests ??= []).push({id: 'retry', key: a.checkpoint.id, action: 'retry-checkpoint', status: 'queued'} as any);
    }],
    ['running recovery claim', a => {
        a.store.claimWork({projectId: 'brain', kind: 'reconciliation', id: `recovery:${a.run.id}`}, 'scheduler', 'maintenance-readback');
    }],
    ['stopping recovery claim', a => {
        const claim = a.store.claimWork({projectId: 'brain', kind: 'reconciliation', id: `recovery:${a.run.id}`}, 'scheduler', 'maintenance-readback')!;
        a.store.finishClaim(claim.id, 'stopping');
    }],
    ['active recovery worker', a => {
        (a.store.state.coordination!.requests ??= []).push({id: 'reconcile', key: a.run.id, action: 'reconcile-maintenance', status: 'completed'} as any);
        a.store.state.workLog!.push({...a.worker, id: 'recovery-worker', requestId: 'reconcile', status: 'running'});
    }],
    ['queued successor maintenance run', a => {
        a.store.state.maintenance!.runs.push({...a.run, id: 'next', checkpointId: 'next-checkpoint', nativeRunId: undefined, status: 'queued'});
    }],
    ['working successor maintenance run', a => {
        a.store.state.maintenance!.runs.push({...a.run, id: 'next', checkpointId: 'next-checkpoint', nativeRunId: undefined, status: 'working'});
    }],
    ['duplicate checkpoint owner', a => {
        a.store.state.maintenance!.runs.push({...a.run, id: 'other-run', nativeRunId: 'other-native'});
    }],
    ['duplicate native owner', a => {
        a.store.state.maintenance!.runs.push({...a.run, id: 'other-run', checkpointId: 'other-checkpoint'});
    }],
];

test.each(competingWork)('explicit recovery rejects %s at admission and during evidence reads', async (_name, conflict) => {
    const pending = pendingPublication(), original = structuredClone(pending.run), checkpoint = structuredClone(pending.checkpoint);
    conflict(pending);
    expect(() => approvePublication(pending)).toThrow(/Competing|Unsettled original external writes|Original workers and related claims/);
    expect(pending.execute).not.toHaveBeenCalled();
    expect(pending.store.state.maintenance!.runs[0]).toEqual(original);
    expect(pending.store.state.coordination!.checkpoints[0]).toEqual(checkpoint);

    const a = approvePublication();
    a.execute.mockImplementationOnce(async () => {
        conflict(a);
        return `${'e'.repeat(40)}\trefs/heads/main\n`;
    });
    await expect(a.recover()).rejects.toThrow(/Competing|Unsettled original external writes|Original workers and related claims|could not be verified/);
    expect(a.execute).toHaveBeenCalledWith('git', ['show', `${a.native.prs[0].mergeCommit}:${a.native.prs[0].files[0].path}`], expect.anything());
    expect(a.store.state.maintenance!.runs[0]).toEqual(original);
    expect(a.store.state.coordination!.checkpoints[0]).toEqual(checkpoint);
});

test('explicit recovery permits unrelated settled history, Effects and harvest candidates', async () => {
    const pending = pendingPublication();
    pending.store.state.maintenance!.runs.push({...pending.run, id: 'other-run', nativeRunId: 'other-native', checkpointId: 'other-checkpoint', status: 'completed'});
    unsettled(pending, 'brain:issue:999', 'uncertain', 'other-attempt');
    pending.harvest.candidates['f'.repeat(24)] = {disposition: {as: 'pending', pr: 999, mergeCommit: 'f'.repeat(40)}};
    const a = approvePublication(pending);
    await a.recover();
    expect(a.run.retirement.completedNative).toBe(true);
    expect(a.checkpoint.status).toBe('completed');
});
