import { afterEach, expect, test, vi } from 'vitest';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import * as correction from '../../../../server/delivery/publication/marker-correction-task';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { basePreflightFixture, HTTP499 } from '../support/base-preflight';
import { cleanupFakes } from '../support/fake-github';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('a pump without the scheduler claim leaves the bound retry queued for its owner', async () => {
    const o = basePreflightFixture();
    await o.pump(); o.queue();
    const before = structuredClone(o.job);
    await new Coordinator(o.store, o.f.engine, o.f.execute).pump({ kind: 'delivery', id: o.job.id });
    expect(o.job).toEqual(before);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['cancelled', 'replaced'] as const)('a failed claimed read preserves a %s job', async change => {
    const o = basePreflightFixture();
    await o.pump(); o.queue();
    const stop = structuredClone(o.job.stop);
    o.controls.before = ({ item }) => {
        if (item !== 'pr-card') return;
        const live = change === 'replaced' ? structuredClone(o.job) : o.job;
        Object.assign(live, { status: 'cancelled', detail: 'Operator cancelled during the retry' });
        o.store.state.coordination!.jobs![0] = live;
        o.store.save();
    };
    await o.pump();
    expect(o.reopen().job).toMatchObject({ status: 'cancelled', detail: 'Operator cancelled during the retry', stop, retry: { exhausted: false } });
    if (change === 'replaced') expect(o.job.retry!.exhausted).toBe(false);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test('a failed read for an earlier issue owner withdraws the original retry without attributing a new stop', async () => {
    const o = basePreflightFixture();
    await o.pump(); o.queue();
    const stop = structuredClone(o.job.stop);
    o.controls.before = ({ item }) => { if (item === 'pr-card') o.job.admittedAssignees = ['new-owner']; };
    await o.pump();
    expect(o.job).toMatchObject({ status: 'blocked', stop, admittedAssignees: ['new-owner'], retry: { exhausted: false } });
    expect(o.job.retry!.withdrawn?.reason).toContain('ownership');
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each([true, false])('a cancelled retry retains its disposition when dependency refresh settles (failed=%s)', async failed => {
    const o = basePreflightFixture();
    await o.pump(); o.queue(); o.controls.failCard = false;
    const stop = structuredClone(o.job.stop);
    const refresh = vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        Object.assign(o.job, { status: 'cancelled', detail: 'Cancelled during dependency refresh' });
        o.store.save();
        if (failed) throw new Error(HTTP499);
    });
    await o.pump();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(o.reopen().job).toMatchObject({ status: 'cancelled', detail: 'Cancelled during dependency refresh', stop, retry: { exhausted: false } });
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test.each(['cancel', 'revoke claim', 'change binding'] as const)('%s after the preceding worker authority check prevents dispatch', async change => {
    const o = basePreflightFixture();
    await o.pump(); o.queue(); o.controls.failCard = false;
    const checkpoint = vi.spyOn(correction, 'runMarkerCorrection').mockImplementationOnce(async () => {
        if (change === 'cancel') o.job.status = 'cancelled';
        if (change === 'revoke claim') o.store.finishClaim(currentAssignment()!.claim.id, 'interrupted');
        if (change === 'change binding') o.job.retry!.binding!.stop = 'superseding retry';
        o.job.detail = 'New disposition at the final worker boundary';
        o.store.save();
        return undefined;
    });
    await o.pump();
    expect(checkpoint).toHaveBeenCalledTimes(1);
    expect(o.job.detail).toBe('New disposition at the final worker boundary');
    expect(o.job.stop).toBeUndefined();
    expect(o.job.retry!.exhausted).toBe(false);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});
