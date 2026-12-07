import { expect, test } from 'vitest';
import { investigationFixture } from './fixture';
import { finishedSubjectResolution } from '../../../../server/it/investigations/finished-subject-resolution';
import { investigationResolution } from '../../../../server/it/investigations/ledger';
import { investigationReady } from '../../../../server/it/investigations/readiness';
import { retriedReadResolution } from '../../../../server/it/investigations/retried-read';

const entry = (source: object): any => ({ id: 'investigation', source: { kind: 'worker', id: 'run', requestId: '', ticket: '', failureKind: 'uncertain-effect', workerIds: ['run'], ...source }, status: 'queued', attempts: 0 });

test('an investigation is history once the delivery, ticket or issue its worker ran for is finished', () => {
    const f = investigationFixture();
    try {
        const jobs: any[] = [{ id: 'job-1', key: 'GH-350', status: 'blocked' }, { id: 'job-2', key: 'GH-351', status: 'working' }];
        f.store.state.coordination!.jobs = jobs;
        const byRequest = entry({ requestId: 'job-1', ticket: 'GH-350' });
        expect(finishedSubjectResolution(f.store, byRequest)).toBeUndefined();
        for (const status of ['completed', 'cancelled']) { jobs[0].status = status; expect(finishedSubjectResolution(f.store, byRequest)).toEqual({ kind: 'superseded', sourceId: 'job-1', receipt: `job:job-1:${status}` }); }
        // A worker tied to an issue by ticket only: every delivery for that issue must be finished.
        const byIssue = entry({ requestId: 'notice', ticket: 'GH-351' });
        expect(finishedSubjectResolution(f.store, byIssue)).toBeUndefined();
        jobs[1].status = 'completed';
        expect(finishedSubjectResolution(f.store, byIssue)).toMatchObject({ kind: 'superseded', sourceId: 'job-2' });
        // A Jira/Azure ticket is finished only at its final stage.
        f.store.state.tickets = [{ key: 'CEC-154', stage: 'retest' } as any];
        const byTicket = entry({ ticket: 'CEC-154' });
        expect(finishedSubjectResolution(f.store, byTicket)).toBeUndefined();
        f.store.state.tickets[0].stage = 'complete';
        expect(finishedSubjectResolution(f.store, byTicket)).toEqual({ kind: 'superseded', sourceId: 'CEC-154', receipt: 'ticket:CEC-154:complete' });
        // A pilot the Office released is finished for that pilot's own runs: the investigated worker ran for the ticket under no request and ended before the release.
        const release = { stage: 'mailbox', target: 'To Do', at: '2026-11-20T10:00:00.000Z', result: { receipts: [{ id: 'jira-pilot-release:run-1', verified: true, uncertain: false }] } };
        f.store.state.tickets.push({ key: 'CEC-155', stage: 'understand', progressUpdates: [release] } as any);
        f.store.state.workLog = [{ id: 'before', ticket: 'CEC-155', stage: 'understand', endedAt: '2026-11-20T09:00:00.000Z' }, { id: 'after', ticket: 'CEC-155', stage: 'understand', endedAt: '2026-11-20T11:00:00.000Z' },
            { id: 'chat', ticket: 'CEC-155', stage: 'conversation-readback', requestId: 'message-1', endedAt: '2026-11-20T09:00:00.000Z' }] as any;
        expect(finishedSubjectResolution(f.store, entry({ id: 'before', ticket: 'CEC-155' }))).toEqual({ kind: 'superseded', sourceId: 'CEC-155', receipt: 'ticket:CEC-155:released:2026-11-20T10:00:00.000Z' });
        for (const source of [{ id: 'after' }, { id: 'chat', requestId: 'message-1' }, { id: 'unknown-run' }])
            expect(finishedSubjectResolution(f.store, entry({ ...source, ticket: 'CEC-155' }))).toBeUndefined();
        // Nothing to read as finished: an issue with no delivery, no ticket at all, or a Slack source.
        expect(finishedSubjectResolution(f.store, entry({ ticket: 'GH-999' }))).toBeUndefined();
        expect(finishedSubjectResolution(f.store, entry({}))).toBeUndefined();
        expect(finishedSubjectResolution(f.store, entry({ kind: 'slack', ticket: 'CEC-154' }))).toBeUndefined();
        // A GitHub issue keeps a ticket row that only reaches `complete` at closeout: cancelled deliveries still settle it.
        f.store.state.tickets.push({ key: 'GH-351', stage: 'mailbox' } as any);
        expect(finishedSubjectResolution(f.store, byIssue)).toMatchObject({ kind: 'superseded', sourceId: 'job-2' });
        // A leftover-helper failure is diagnosed once before it can close with its subject, and a proposed Office fix never closes this way.
        const survivor = entry({ ticket: 'CEC-154', failureKind: 'surviving-subprocesses' });
        expect(investigationResolution(f.store, survivor)).toBeUndefined();
        survivor.status = 'working';
        expect(investigationResolution(f.store, survivor)).toBeUndefined();
        // Once it has closed it stays closed: the ledger reads the resolution again on every pass.
        for (const status of ['diagnosed', 'blocked', 'resolved']) {
            survivor.status = status;
            expect(investigationResolution(f.store, survivor)).toMatchObject({ kind: 'superseded', receipt: 'ticket:CEC-154:complete' });
        }
        survivor.report = { officeFix: { status: 'proposed' } };
        expect(investigationResolution(f.store, survivor)).toBeUndefined();
        expect(finishedSubjectResolution(f.store, { ...byTicket, report: { officeFix: { status: 'proposed' } } })).toBeUndefined();
    }
    finally { f.close(); }
});

test('each released pilot gives its own workers their first release receipt even after a later pilot completes', () => {
    const f = investigationFixture();
    try {
        const first = '2026-11-20T10:00:00.000Z', second = '2026-11-20T12:00:00.000Z';
        const release = (id: string, at: string, verified = true) => ({
            stage: 'mailbox', target: 'To Do', at, result: { receipts: [{ id: `jira-pilot-release:${id}`, verified, uncertain: !verified }] },
        });
        const key = 'CEC-155';
        f.store.state.tickets = [{ key, stage: 'understand', progressUpdates: [
            release('unverified', '2026-11-20T09:30:00.000Z', false), release('pilot-1', first), release('pilot-2', second),
        ] } as any];
        f.store.state.workLog = [
            { id: 'first-worker', ticket: key, stage: 'understand', status: 'failed', endedAt: '2026-11-20T09:00:00Z' },
            { id: 'second-worker', ticket: key, stage: 'understand', status: 'failed', endedAt: '2026-11-20T11:00:00Z' },
            { id: 'fresh-worker', ticket: key, stage: 'understand', status: 'failed', endedAt: '2026-11-20T13:00:00Z' },
        ] as any;
        const resolve = (id: string) => investigationResolution(f.store, entry({ id, ticket: key, workerIds: [id] }));
        const receipt = (at: string) => ({ kind: 'superseded', sourceId: key, receipt: `ticket:${key}:released:${at}` });
        expect(resolve('first-worker')).toEqual(receipt(first));
        expect(resolve('second-worker')).toEqual(receipt(second));
        expect(resolve('fresh-worker')).toBeUndefined();
        f.store.state.tickets[0].stage = 'complete';
        expect(resolve('first-worker')).toEqual(receipt(first));
        expect(resolve('second-worker')).toEqual(receipt(second));
        expect(resolve('fresh-worker')).toMatchObject({ receipt: `ticket:${key}:complete` });
    }
    finally { f.close(); }
});

test('a worker recorded without a request is investigated on its own, and a later run of the same ticket stage settles its read failure', () => {
    const f = investigationFixture();
    try {
        const dead = () => false, stage = (id: string, extra: object): any => ({ id, requestId: '', ticket: 'CEC-154', stage: 'reconcile', role: 'pm', status: 'failed', processId: 2147483600, startedAt: '2026-11-15T05:00:00Z', endedAt: '2026-11-15T05:45:00Z', failure: { category: 'transient-read', dispatched: true, detail: 'read timed out' }, ...extra });
        // Other request-less runs, one with no recorded process and one still running, are not this run's "request".
        f.store.state.workLog = [stage('run', {}), stage('intake', { ticket: 'CEC-101', stage: 'understand', processId: undefined }), stage('live', { ticket: 'CEC-200', stage: 'implement', status: 'running' })];
        const item = entry({ failureKind: 'transient-read', ticket: 'CEC-154' });
        expect(investigationReady(f.store, item, dead)).toBe(true);
        expect(investigationReady(f.store, item, () => true)).toBe(false);
        expect(retriedReadResolution(f.store, item)).toBeUndefined();
        f.store.state.workLog.push(stage('other-ticket', { ticket: 'CEC-200', status: 'completed', failure: undefined, startedAt: '2026-11-15T06:00:00Z' }));
        expect(retriedReadResolution(f.store, item)).toBeUndefined();
        f.store.state.workLog.push(stage('rerun', { status: 'completed', failure: undefined, startedAt: '2026-11-15T06:10:00Z' }));
        expect(retriedReadResolution(f.store, item)).toEqual({ kind: 'confirmed', sourceId: 'rerun', receipt: 'worker:rerun' });
    }
    finally { f.close(); }
});
