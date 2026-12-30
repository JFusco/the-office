import { randomUUID } from 'node:crypto';
import { onTestFinished, vi } from 'vitest';
import type { DailyCheckpoint, HarnessRequest, MaintenanceRun, Receipt, WorkTime } from '../../../src/shared';
import { projectById } from '../../../server/office/projects';
import { enqueueHistoryRetirement, historicalRecordDigest, retireIncompleteHistory } from '../../../server/operations/retire-history';
import { coordination } from '../../../server/scheduling/coordination';
import { sha } from '../../../server/store/readback-evidence';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';

const reason = 'active-run-needs-reconciliation';
const stopped = () => false;

/** One original publication and two later blocked Office workers. All provider and file reads are fixtures. */
export function nativeRefusalFixture() {
    let now = new Date('2026-01-01T10:00:00Z');
    const store = new Store(':memory:', { ...projectById('brain'), repo: '/fixture/brain' }, undefined,
        { now: () => now, monotonic: () => 0 });
    onTestFinished(() => store.close());
    const state = store.state;
    state.coordination = { ...coordination(), enabled: true, notices: { entries: [], policy: {
        enabled: true, enabledAt: now.toISOString(), recipients: 'assignee', workspace: 'fixture', mappings: '',
        goals: { enabled: true, enabledAt: now.toISOString(), version: 'test', targetId: 'U123', targetName: 'Fixture', workspaceId: 'T123' },
    } } };
    state.maintenance = { runs: [], lastDaily: '', lastWeekly: '', ledger: 'Incomplete transcript evidence' };
    state.workLog = [];
    const nativeRunId = randomUUID();
    function attempt(day: number) {
        const id = randomUUID(), date = '2026-01-0' + day, startedAt = date + 'T10:00:00Z', endedAt = date + 'T10:05:00Z';
        const refused = day > 1;
        now = new Date(startedAt);
        const claim = store.claimWork({ projectId: store.project.id, kind: 'maintenance', id }, 'scheduler', 'brain-maintenance')!;
        now = new Date(endedAt);
        store.finishClaim(claim.id, 'completed');
        const worker = { id: randomUUID(), claimId: claim.id, sessionId: randomUUID(), requestId: id, role: 'pm', lane: 'delivery',
            stage: 'brain-maintenance', processId: 8000 + day, startedAt, endedAt, status: 'blocked' } as WorkTime;
        const point: DailyCheckpoint = { id: randomUUID(), date, runId: id, dueAt: startedAt, requestedAt: startedAt,
            startedAt, endedAt, status: 'blocked', detail: 'Historical failure' };
        const receipt: Receipt = { id: 'claim', action: 'native-claim', target: nativeRunId, verified: !refused, uncertain: false,
            detail: refused ? reason : 'Original claim acquired' };
        const run: MaintenanceRun = {
            id, nativeRunId, startedAt, requestedAt: startedAt, endedAt, status: 'blocked', checkpointId: point.id, weekly: false,
            stage: 'brain-maintenance', error: 'Historical evidence incomplete',
            readbackRetry: { attempts: 3, history: [{ at: endedAt, detail: 'Missing transcript' }], nextAt: '', exhausted: true },
            gateBefore: { slotDate: date, attempts: 0, active: refused ? nativeRunId : '', completed: '', head: 'd'.repeat(40), changes: '' },
            steps: [{ role: 'pm', stage: 'brain-maintenance', at: endedAt, result: { outcome: 'blocked', summary: 'Original result',
                ledger: '', receipts: [receipt], candidates: [], blocker: refused ? reason : 'Verification incomplete' } },
            { role: 'pm', stage: 'maintenance-readback', at: endedAt, result: { outcome: 'blocked', summary: 'Missing transcript',
                ledger: '', receipts: [], candidates: [], blocker: 'Missing native history' } }],
        };
        state.workLog!.push(worker);
        state.coordination!.checkpoints.push(point);
        state.maintenance!.runs.push(run);
        return { run, point, worker, receipt };
    }
    const owner = attempt(1), first = attempt(2), second = attempt(3);
    now = new Date('2026-01-05T10:00:00Z');
    const publicationRunId = randomUUID(), authorId = owner.worker.sessionId;
    const response = { claimed: false, reason, active: { id: nativeRunId, slotDate: owner.point.date, authorId, publicationRunId, phase: 'started' } };
    second.receipt.detail = JSON.stringify(response);
    second.receipt.action = 'node scripts/nightly.mjs claim --trigger scheduled-agent --author-id ' + second.worker.sessionId;
    const prs = ['a', 'b'].map((head, i) => ({
        number: i + 1, headSha: head.repeat(40), mergeCommit: (i ? 'd' : 'c').repeat(40),
        files: [{ path: 'knowledge/example-' + i + '.md', sha256: sha('bytes-' + i) }],
    }));
    const report = { runId: nativeRunId, publicationRunId, authorId, outcome: 'published',
        prs: prs.map(({ number, headSha, files }) => ({ number, headSha, files })) };
    const native = { id: nativeRunId, authorId, publicationRunId, slotDate: owner.point.date, phase: 'completed', outcome: 'published',
        completedAt: '2026-01-04T11:00:00Z', reportSha256: sha(JSON.stringify(report)), prs };
    const ledger = { active: null as unknown, completed: { [native.slotDate]: native } as Record<string, unknown>,
        manual: undefined as Record<string, unknown> | undefined };
    const follow = { runId: native.id, publicationRunId, authorId, state: 'completed', steps: [{ status: 'completed' }],
        captures: prs.map(p => ({ id: String(p.number).repeat(24), pr: p.number, paths: [p.files[0].path], status: 'accepted' })),
        cleanup: prs.map(p => ({ head: p.headSha, status: 'completed' })) };
    const harvest = { candidates: Object.fromEntries(prs.map((p, i) => [follow.captures[i].id, { disposition: {
        as: 'accepted', at: native.completedAt, pr: p.number, mergeCommit: p.mergeCommit,
        publications: [{ path: p.files[0].path, commit: p.mergeCommit, contentSha256: p.files[0].sha256 }],
    } }])) };
    const read = vi.fn((path: string) => {
        if (path === '/fixture/brain/.state/nightly.json') return JSON.stringify(ledger);
        if (path === '/fixture/brain/.state/harvest.json') return JSON.stringify(harvest);
        if (path === `/fixture/brain/.state/nightly/reports/${native.id}.json`) return JSON.stringify(report);
        if (path === `/fixture/brain/.state/nightly/follow-up/${native.id}.json`) return JSON.stringify(follow);
        throw Error('Unexpected private read');
    });
    const provider = { bytes: ['bytes-0', 'bytes-1'], cleanup: true, merged: true };
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        if (!options?.readOnly || options.cwd !== store.project.repo) throw Error('Expected a read-only command');
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'view') {
            const pr = prs[Number(args[2]) - 1];
            return JSON.stringify({ state: provider.merged ? 'MERGED' : 'OPEN', headRefOid: pr.headSha, mergeCommit: { oid: pr.mergeCommit } });
        }
        if (program === 'git') {
            if (args[0] === 'ls-remote') return 'e'.repeat(40) + '\trefs/heads/main\n';
            if (args[0] === 'worktree') return provider.cleanup ? '' : 'HEAD ' + prs[1].headSha + '\n';
            if (args[0] === 'merge-base' || args[0] === 'for-each-ref') return '';
            if (args[0] === 'show') return provider.bytes[prs.findIndex(p => args[1] === p.mergeCommit + ':' + p.files[0].path)];
        }
        throw Error('Unexpected command');
    });
    const intent = (run = owner.run) => ({ acceptIncompleteHistory: true, reason: 'Accept incomplete historical transcript evidence.',
        targets: [{ kind: 'maintenance', completedNative: true, id: run.id, sha256: historicalRecordDigest(run) }] });
    const enqueue = (run = owner.run) => enqueueHistoryRetirement(store, intent(run), stopped);
    const executeRequest = async (request: HarnessRequest) => {
        request.status = 'working';
        await retireIncompleteHistory(store, request, stopped, execute, undefined, read);
    };
    return { store, owner, first, second, response, intent, enqueue, executeRequest, read, execute, provider, native, ledger, report, follow, harvest };
}
