import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Coordinator } from '../../../server/scheduling/coordination';
import { checkpointSuperseded } from '../../../server/maintenance/superseded';
import { reconcileCompletedCheckpoints } from '../../../server/maintenance/completed-checkpoints';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../delivery/support/fake-github';
import { vendorFixture } from '../../fixtures/cms-vendor';
import { CommandFailure } from '../../../server/workers/process';
import { checkHandoffRead, recordHandoffFailure, resumeHandoffRead } from '../../../server/maintenance/handoff-retry';
import { withAssignment } from '../../../server/workers/assignment-context';

afterEach(cleanupFakes);
function blocked() {
    const f = vendorFixture();
    f.store.state.coordination!.enabled = true;
    Object.assign(f.run, { status: 'blocked', endedAt: '2026-12-01T00:00:00Z',
        error: 'Error: gh read timed out; saved observations retained; safe to retry the read' });
    return f;
}

test('a historical read timeout resumes once from the saved handoff and skips both workers', async () => {
    const { store, run, maintenance, engine, posts, state } = blocked();
    state.cards.length = 0;
    const worker = vi.spyOn(engine.agents, 'run');
    resumeHandoffRead(store, new Date('2026-12-01T00:00:59Z'));
    expect(run.status).toBe('blocked');
    for (let i = 0; i < 2; i++) resumeHandoffRead(store, new Date('2026-12-02'));
    expect(run.status).toBe('queued');
    expect(run.issueHandoff?.retry?.history).toHaveLength(1);
    const claim = store.claimWork({ projectId: store.project.id, kind: 'maintenance', id: run.id }, 'owner', run.stage, 'delivery')!;
    await withAssignment(claim, 'delivery', () => maintenance.pump(run.id));
    expect(run.status, run.error).toBe('completed');
    expect(posts()).toBe(1);
    expect(worker).not.toHaveBeenCalled();
});

test.each(['pending', 'effect', 'cursor', 'review', 'paused', 'claim', 'other error', 'changed after admission'])('no retry on %s', mode => {
    const { store, run } = blocked(), now = new Date('2026-12-02');
    if (mode === 'pending') run.issueHandoff!.pending = 0;
    if (mode === 'effect') store.db.prepare("INSERT INTO effects VALUES('attempt','x','uncertain',?)").run(JSON.stringify({ attemptId: run.id }));
    if (mode === 'cursor') run.issueHandoff!.next++;
    if (mode === 'review') run.steps.pop();
    if (mode === 'paused') store.state.paused = true;
    if (mode === 'claim') store.claimWork({ kind: 'maintenance', id: run.id, projectId: store.project.id }, 'other', run.stage);
    if (mode === 'other error') run.error = 'Uncertain write';
    resumeHandoffRead(store, now);
    if (mode === 'changed after admission') {
        run.steps[1].result.summary = 'changed';
        expect(() => checkHandoffRead(store, run)).toThrow('changed');
    } else expect(run.status).toBe('blocked');
});

test('a successful requeue does not reset the three-attempt read budget', () => {
    const { store, run } = blocked();
    for (let i = 0; i < 4; i++) {
        Object.assign(run, { status: 'blocked', endedAt: '2026-12-01' });
        recordHandoffFailure(run, new CommandFailure('provider read', 'transient-read', true));
        resumeHandoffRead(store, new Date('2026-12-02'));
        expect(run.status).toBe(i < 3 ? 'queued' : 'blocked');
    }
});

test.each(['passed', 'blocked'] as const)('the downstream alert clears after the original %s vendor handoff settles', async outcome => {
    const { store, run, maintenance, state, engine } = blocked();
    state.cards.length = 0;
    Object.assign(run.steps[1].result, { outcome, blocker: outcome === 'blocked' ? 'Unresolved observation' : '' });
    const earlier = { id: 'first', date: '2026-12-01', requestedAt: '2026-12-01', startedAt: '2026-12-01',
        endedAt: run.endedAt, dueAt: '2026-12-01', status: 'blocked' as const, runId: run.id, detail: run.error };
    run.checkpointId = earlier.id;
    const later = { ...earlier, id: 'second', date: '2026-12-02', requestedAt: '2026-12-02', startedAt: '2026-12-02',
        endedAt: '2026-12-02', runId: '',
        detail: 'Error: Prior project maintenance needs read-back reconciliation in the outbox; it will not be replayed.' };
    store.state.coordination!.checkpoints.push(earlier, later);
    resumeHandoffRead(store, new Date('2026-12-03'));
    const claim = store.claimWork({ projectId: store.project.id, kind: 'maintenance', id: run.id }, 'owner', run.stage, 'delivery')!;
    await withAssignment(claim, 'delivery', () => maintenance.pump(run.id));
    store.finishClaim(claim.id, 'completed');
    expect(checkpointSuperseded(store.state, later)).toBe(false);
    await reconcileCompletedCheckpoints(store);
    expect(checkpointSuperseded(store.state, later)).toBe(true);
    const coordinator = new Coordinator(store, engine);
    const work = scheduledWork({ store, engine, coordinator, conversations: {} as never }, new Map([[store.project.id, store]]));
    expect(work.find(w => w.work.id === later.id)?.eligibility.state).toBe('terminal');
    expect(later.status).toBe('blocked');
    expect(checkpointSuperseded(store.state, { ...later, detail: 'Different stop' })).toBe(false);
});
