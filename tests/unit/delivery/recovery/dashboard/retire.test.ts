import { afterEach, expect, it } from 'vitest';
import { HOLDS } from '../../../../../server/office/config';
import { inspectDashboard } from '../../../../../server/delivery/recovery/dashboard/observation';
import { enqueueDashboardRetirement } from '../../../../../server/delivery/recovery/dashboard/retire';
import { fixture } from './fixture';

const cleanups: (() => void)[] = [];
function setup(card = false) {
    const f = fixture(card);
    cleanups.push(f.close);
    const inspect = () => inspectDashboard(f.delivery, f.c, f.key, f.id);
    const enqueue = async () => enqueueDashboardRetirement(f.delivery, f.c, f.key, (await inspect()).intent);
    return { f, inspect, enqueue };
}
afterEach(() => { while (cleanups.length) cleanups.pop()!(); });

it.each([true, false])('retires one original job through the reconciliation request, with durable history and zero provider writes (stoppedCard %s)', async card => {
    const { f, inspect, enqueue } = setup(card), result = await inspect(), originalSteps = structuredClone(f.job.steps);
    const first = await enqueue(), duplicate = await enqueueDashboardRetirement(f.delivery, f.c, f.key, result.intent);
    expect(first.id).toBe(duplicate.id);
    await f.run(first);
    expect(first.detail).not.toContain('Error');
    expect(first.status).toBe('completed');
    expect(f.job).toMatchObject({ status: 'cancelled', dashboardRetirement: { request: first.id, intent: result.intent,
        board: { disposition: 'preserved-no-continuous-ownership-or-conditional-write', option: 'block' } } });
    expect(f.job.steps).toEqual(originalSteps);
    f.restart();
    const again = await enqueueDashboardRetirement(f.delivery, f.c, f.key, result.intent);
    expect(again).toMatchObject({ id: first.id, status: 'completed' });
    expect(f.store.state.coordination?.requests).toHaveLength(1);
    expect(f.job.worktree).toBeTruthy();
    expect(f.execute.mock.calls.every(call => call[2]?.readOnly)).toBe(true);
});
it('recovers an interrupted request using its original durable identity', async () => {
    const { f, enqueue } = setup();
    const first = await enqueue(); first.status = 'working'; f.restart();
    f.store.recover();
    expect(f.store.state.coordination?.requests?.[0].status).toBe('interrupted');
    const repeated = await enqueue();
    expect(repeated).toMatchObject({ id: first.id, status: 'queued' });
    await f.run(repeated);
    expect(repeated.status).toBe('completed');
});
it('requires the project hold and rejects an identical simultaneous global hold', async () => {
    const { f, inspect, enqueue } = setup(), first = await enqueue();
    const previous = HOLDS[f.key];
    try { HOLDS[f.key] = f.hold; await expect(inspect()).rejects.toThrow(/project-only/); }
    finally { if (previous !== undefined) HOLDS[f.key] = previous; else delete HOLDS[f.key]; }
    f.setHold('different hold');
    await f.run(first);
    expect(first.status).toBe('blocked');
    expect(f.job.status).toBe('blocked');
});
it.each(['dirty', 'published', 'owner', 'refreshed actor', 'fence', 'new-worker', 'pending-cost', 'competing request'])('guards against %s', async change => {
    const { f, enqueue } = setup(), request = await enqueue();
    if (change === 'dirty') f.live.dirty = 'M source.ts';
    if (change === 'published') f.live.remoteBranch = 'c'.repeat(40) + '\trefs/heads/codex/dashboard';
    if (change === 'owner') f.live.owner = 'owned';
    if (change === 'refreshed actor') f.issue.assignees[0].login = 'another';
    if (change === 'fence') f.live.fenced = true;
    if (change === 'new-worker') f.store.state.workLog!.push({ ...f.store.state.workLog![0], id: 'another-writer' });
    if (change === 'pending-cost') f.putEffect({ id: 'cost', work: { projectId: f.store.project.id, kind: 'issue', id: '150' },
        operation: 'github-project-cost', target: 'project:item', status: 'uncertain' });
    if (change === 'competing request') f.store.state.coordination!.requests!.push({ ...request, id: 'another-owner', action: 'reconcile-review' });
    await f.run(request);
    expect(request.status).toBe('blocked');
    expect(f.job.status).toBe('blocked');
    expect(f.job.dashboardRetirement).toBeUndefined();
});
it.each(['moved', 'away-and-back'])('preserves the current field after %s and binds the changed observation', async change => {
    const { f, inspect } = setup(true);
    const old = await inspect();
    f.live.at = '2026-11-30T14:05:00Z';
    if (change === 'moved') f.live.option = 'backlog';
    await expect(enqueueDashboardRetirement(f.delivery, f.c, f.key, old.intent)).rejects.toThrow(/changed/);
    const fresh = await inspect();
    expect(fresh.board.disposition).toBe('preserved-current-field-changed');
    const r = await enqueueDashboardRetirement(f.delivery, f.c, f.key, fresh.intent);
    await f.run(r);
    expect(f.job.dashboardRetirement?.board).toEqual(fresh.board);
});

it.each(['missing mutation', 'moved', 'native match'])('only settles an original dispatched board Effect with an attributed current field (%s)', async mode => {
    const { f, inspect, enqueue } = setup(true), existing = f.store.getEffect('harness:' + f.id + ':stopped-card:' + f.job.stoppedCard!.id + ':block')!;
    const operation = 'stopped-card:' + f.job.stoppedCard!.id + ':return', id = 'harness:' + f.id + ':' + operation;
    f.live.option = 'active';
    f.putEffect({ id, status: 'uncertain', payload: { project: 'project', field: 'field', item: 'item', option: 'active' }, expectedState: { key: operation }, authorization: 'office-harness',
        receipt: mode === 'missing mutation' ? existing.receipt : { mutation: id, field: 'field', item: 'item', option: 'active',
            revision: JSON.stringify(['value', mode === 'moved' ? '2026-01-01T00:00:00Z' : f.live.at]) } });
    if (mode !== 'native match') {
        await expect(inspect()).rejects.toThrow(/read-back|revision/);
        expect(f.store.getEffect(id)?.status).toBe('uncertain');
        expect(f.job.status).toBe('blocked');
        return;
    }
    const r = await enqueue(); await f.run(r);
    expect(r.status, r.detail).toBe('completed');
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(f.job.dashboardRetirement?.board.disposition).toMatch(/preserved/);
    expect(f.execute.mock.calls.every(call => call[2]?.readOnly)).toBe(true);
});

it('accepts historical optional worker provenance only when the named worker and native result digest match', async () => {
    const { digest } = await import('../../../../../server/store/readback-evidence');
    const { f, inspect } = setup();
    const step = f.job.steps[0];
    step.workerId = 'worker';
    step.nativeResultSha256 = digest(step.result);
    await expect(inspect()).resolves.toMatchObject({ intent: { job: f.id } });
    step.nativeResultSha256 = 'b'.repeat(64);
    await expect(inspect()).rejects.toThrow(/workers/);
});

it('leaves a missing original comment receipt and another unsettled field write visible', async () => {
    const { f, inspect } = setup();
    const id = 'harness:' + f.id + ':park-comment:1', original = f.store.getEffect(id)!;
    f.store.putEffect({ ...original, receipt: null });
    await expect(inspect()).rejects.toThrow(/comment receipt/);
    f.store.putEffect(original);
    f.store.state.coordination!.jobs!.push({ ...f.job, id: 'other', key: 'GH-123', status: 'interrupted', worktree: 'other', branch: 'another',
        boardUpdates: [{ ...f.job.boardUpdates![0], status: 'uncertain' }] });
    await expect(inspect()).rejects.toThrow(/board write/);
    expect(f.job.status).toBe('blocked');
});
