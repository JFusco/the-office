import type { DatabaseSync } from 'node:sqlite';
import { afterEach, expect, test, vi } from 'vitest';
import { writerOutbox } from '../../../../server/conversations/writer-outbox';
import { deliveryTeamQueue } from '../../../../server/scheduling/delivery-team-queue';
import { pmQueueItems } from '../../../../src/work/pm-queue';
import { writerRecoveryView } from '../../../../server/delivery/attempts/writer-recovery-view';
import { writerRestartCandidate } from '../../../../server/delivery/attempts/restart-writer';
import { admitWriterRelease } from '../../../../server/incidents/repair/dispatch-writer-release';
import { LOCAL_BINDINGS } from '../../../../server/office/config';
import type { Store } from '../../../../server/store/store';
import { SessionBridge } from '../../../../server/workers/session-bridge';
import type { WorkTime } from '../../../../src/shared';
import { deployedWorld } from '../../incidents/repair/resume-fixture';
import { later } from '../../incidents/repair/repair-wait-fixture';
import { cleanupFakes } from '../support/fake-github';
import { refusedWriter } from './quota/refused-writer';

const stores: Store[] = [], databases: DatabaseSync[] = [];
const originalDelivery = LOCAL_BINDINGS.delivery;
afterEach(() => {
    LOCAL_BINDINGS.delivery = originalDelivery;
    vi.restoreAllMocks();
    vi.useRealTimers();
    cleanupFakes();
    stores.splice(0).forEach(store => store.close());
    databases.splice(0).forEach(db => db.close());
});

test('a reload and a newly configured fallback leave the inclusive ordinary deadline and original stop intact', () => {
    const { f, job, work } = refusedWriter();
    LOCAL_BINDINGS.delivery = undefined;
    job.writerRestartReadError = 'Issue ownership evidence is incomplete';
    const inside = writerRecoveryView(f.store, job, f.store.clock.now());
    expect(inside).toMatchObject({ phase: 'Stopped · ordinary restart window open', owner: 'Morgan' });
    expect(inside?.detail).toContain('No quota fallback is configured');
    expect(inside?.detail).toContain('Issue ownership evidence is incomplete');
    expect(inside?.detail).toContain('Original writer refused');
    // Keep a different accepted-head attempt as audit history without charging it to this window.
    job.writerRestarts = [{ workId: 'earlier', stage: job.stage, accepted: 'b'.repeat(40), at: work.startedAt,
        abandoned: 'c'.repeat(40), ref: 'refs/office/salvage/earlier' }];
    delete job.writerRestartReadError;
    f.store.save();
    const { store } = f.reopen();
    const saved = store.state.coordination!.jobs!.find(j => j.id === job.id)!;
    LOCAL_BINDINGS.delivery = { quotaRoutes: [{ role: 'developer', stage: 'implement', provider: 'codex', model: 'gpt-6-astra', effort: 'high' }] };
    const deadline = new Date(Date.parse(work.endedAt) + 6 * 3600000);
    const expired = new Date(deadline.getTime() + 1);
    const before = structuredClone(store.state);
    expect(writerRestartCandidate(store, saved, deadline, () => false)?.released).toBe(false);
    expect(writerRestartCandidate(store, saved, expired, () => false)).toBeNull();
    expect(writerRecoveryView(store, saved, deadline)?.phase).toBe('Stopped · ordinary restart window open');
    const view = writerRecoveryView(store, saved, expired);
    expect(view).toMatchObject({ phase: 'Stopped · ordinary restart window expired', owner: 'Morgan' });
    expect(view?.detail).toContain('Restarts recorded for this stage and accepted head: 0. Ordinary limit: 3.');
    expect(view?.detail).toContain('Original writer refused');
    expect(view?.next).toContain('A route change alone cannot reopen');
    expect(store.state).toEqual(before);
    expect(f.state.calls).toEqual([]);
});

async function admittedWriter() {
    const w = await deployedWorld(stores, databases, ['1'], () => ({
        action: 'release-writer', payload: { key: 'GH-1', head: 'stopped-run' }, expectedStage: 'implement',
    }), {
        job: { stage: 'implement', stop: { kind: 'uncertain-effect', at: 't1' }, branch: 'codex/1-writer',
            worktree: '/tmp/office-writer', head: 'a'.repeat(40), steps: [], detail: 'Original writer timed out' },
        declare: bound => bound.disposition === 'route' ? { ...bound, boundary: { kind: 'stage-left', stage: 'implement' } } : bound,
    });
    const job = w.jobs()[0], ended = later(-420).toISOString();
    const work = { id: 'stopped-run', requestId: job.id, stage: 'github-implement', role: 'developer',
        status: 'interrupted', startedAt: ended, endedAt: ended, processId: 2147483646,
        failure: { category: 'uncertain-effect', dispatched: true, detail: 'Timeout' } } as WorkTime;
    w.store.state.workLog = [work];
    expect(admitWriterRelease(w.store, w.intent('1'), later(5), undefined, () => false)).toMatchObject({
        admitted: { action: 'release-writer', status: 'completed' },
    });
    return { w, job, work };
}

test('an exact admitted release can fund a later restart while mismatched, missing and consumed proof cannot', async () => {
    const { w, job, work } = await admittedWriter();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(later(5));
    const { store } = w, read = (at = later(5)) => writerRecoveryView(store, job, at, { sessionOwnership: () => 'clear' });
    const before = w.saved();
    expect(read()).toMatchObject({ phase: 'Stopped · repair restart granted', owner: 'Office' });
    expect(read()?.next).toContain('Office runs');
    const sessions = new SessionBridge(() => [store]);
    sessions.current = {
        observedAt: later(5).toISOString(), expiresAt: later(9).toISOString(),
        complete: true, sessions: [], sources: [],
    };
    const surfaces = () => {
        const teamQueue = deliveryTeamQueue(store, [], sessions);
        return {
            pm: pmQueueItems({ ...store.state, teamQueue })[0],
            outbox: writerOutbox(store, store.state, teamQueue).find(item => item.id === 'ticket-job:' + job.id),
        };
    };
    const request = w.requests()[0], receipt = request.repairResume!;
    expect(receipt.release.commit).not.toBe(receipt.commit);
    request.repairResume = { ...receipt, release: { ...receipt.release, commit: 'unknown' } };
    expect(surfaces()).toMatchObject({
        pm: { phase: 'Stopped · ordinary restart window expired' },
        outbox: { title: expect.stringContaining('ordinary restart window expired') },
    });
    request.repairResume = receipt;
    expect(surfaces()).toMatchObject({
        pm: { phase: 'Stopped · repair restart granted' },
        outbox: { nextAction: expect.stringContaining('Office runs the ownership') },
    });
    expect(w.saved()).toBe(before);
    expect(read(new Date(Date.parse(work.endedAt) + 3600000))?.phase).toBe('Stopped · ordinary restart window open');
    // A spent ordinary allowance uses the same five-minute release delay.
    job.writerRestarts = [1, 2, 3].map(n => ({ workId: 'prior-' + n, stage: job.stage, accepted: job.head,
        at: work.startedAt, abandoned: job.head, ref: '' }));
    const stoppedAt = Date.parse(work.endedAt);
    expect(read(new Date(stoppedAt + 299999))?.next).toContain('Office rechecks the repair restart from');
    expect(read(new Date(stoppedAt + 300000))?.next).toContain('Office runs the ownership');
    request.repairResume = { ...receipt, payload: 'other-run' };
    expect(read()?.detail).toContain('no verified, unspent repair release');
    request.repairResume = receipt;
    store.state.coordination!.requests = [];
    expect(read()?.phase).toBe('Stopped · ordinary restart window expired');
    store.state.coordination!.requests = [request];
    job.repairRelease!.consumedAt = later(6).toISOString();
    expect(read()?.phase).toBe('Stopped · ordinary restart window expired');

    job.writerRestarts.push({ ...job.writerRestarts[0], workId: work.id, at: job.repairRelease!.consumedAt });
    const laterRunAt = later(7).toISOString();
    store.state.workLog!.push({ ...work, id: 'released-restart-stopped', startedAt: laterRunAt, endedAt: laterRunAt });
    vi.setSystemTime(later(8));
    const count = 'Restarts recorded for this stage and accepted head: 4. Ordinary limit: 3.';
    expect(surfaces()).toMatchObject({
        pm: { phase: 'Stopped · ordinary restart allowance spent', detail: expect.stringContaining(count) },
        outbox: { title: expect.stringContaining('ordinary restart allowance spent'), detail: expect.stringContaining(count) },
    });
    expect(job.writerRestarts.map(entry => entry.workId)).toEqual(['prior-1', 'prior-2', 'prior-3', work.id]);
});

test('a granted quota writer retains replay and related Effect restrictions', async () => {
    const { w, job, work } = await admittedWriter();
    work.provider = 'codex';
    work.quotaWriter = true;
    const read = () => writerRecoveryView(w.store, job, later(5));
    expect(read()).toMatchObject({ phase: 'Stopped · ordinary restart window expired', owner: 'Morgan',
        detail: expect.stringContaining('verified repair release granted one restart') });
    expect(read()?.detail).toContain('original worker and stopped job do not match');
    w.store.putEffect({ id: 'related', work: { projectId: w.store.project.id, kind: 'issue', id: '1' },
        attemptId: work.id, operation: 'github-issue-comment', target: job.key, authorization: 'office-harness',
        payload: {}, expectedState: {}, status: 'uncertain', createdAt: work.startedAt, dispatchedAt: work.endedAt,
        verifiedAt: '', receipt: null, error: 'lost response', elapsedMs: null });
    const before = w.saved();
    expect(read()?.detail).toContain('Original github-issue-comment remains with its own read-back');
    expect(read()?.next).toContain('Morgan reads back');
    const teamQueue = deliveryTeamQueue(w.store, []);
    expect(pmQueueItems({ ...w.store.state, teamQueue })[0]?.detail).toContain('verified repair release granted one restart');
    expect(writerOutbox(w.store, w.store.state, teamQueue).find(item => item.id === 'ticket-job:' + job.id)?.nextAction)
        .toContain('Morgan reads back');
    expect(w.saved()).toBe(before);
});
