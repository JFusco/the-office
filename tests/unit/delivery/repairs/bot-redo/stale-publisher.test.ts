import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, BASE } from '../../support/fake-github';
import { laggingMerge } from '../../support/stale-publisher';
import { fakeBotPR, H1, RENOVATE_BOX } from '../../support/fake-bot-pr';
import { publisherTarget } from '../../../../../server/delivery/readiness/publisher-target';
import { markAwaitingRepair, unmark } from '../../../incidents/repair/mark-fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['stale', 'preflight-drift', 'recovered', 'different-target', 'lost-link', 'head-changed', 'uncertain', 'mirror'] as const)(
    'a clean Pin Courier publisher with %s evidence can only request its own rebase once', async scenario => {
        const f = fakeBotPR('pin-courier');
        f.publish(H1, { checks: 'pass' });
        const { testMerge, branch } = laggingMerge(f.delivery, f.pr);
        await expect(publisherTarget(f.delivery, f.job, f.pr)).rejects.toThrow('test merge');
        if (scenario === 'uncertain') f.adoption.relinkError = 'unverified body edit';
        if (scenario === 'mirror') f.pr.head.repo.full_name = 'other/repo';
        await f.observe();
        expect(f.writes()).toEqual([]);
        if (scenario === 'uncertain' || scenario === 'mirror') {
            expect(f.adoption.redos?.length || 0).toBe(0);
            return;
        }
        expect(f.job.status, f.job.detail).toBe('queued');
        expect(f.adoption.redos).toHaveLength(1);
        if (scenario === 'recovered') testMerge.parents[0].sha = branch.sha;
        if (scenario === 'different-target') branch.sha = BASE;
        if (scenario === 'lost-link') f.pr.body = RENOVATE_BOX;
        if (scenario === 'head-changed') f.pr.head.sha = '8'.repeat(40);
        if (scenario === 'preflight-drift') {
            let reads = 0;
            const tip = branch.sha;
            Object.defineProperty(branch, 'sha', { enumerable: true, get: () => ++reads <= 2 ? tip : '7'.repeat(40) });
        }
        await f.step();
        if (scenario === 'preflight-drift') expect(f.job.detail).toContain('Publisher test merge changed');
        if (scenario === 'stale') {
            expect(f.writes().map(m => m.method), f.job.detail).toEqual(['PATCH']);
            expect(f.pr.body).toContain('- [x] <!-- rebase-check -->');
            await f.observe();
            expect(f.writes()).toHaveLength(1);
        } else expect(f.writes()).toEqual([]);
        expect(f.pushes()).toEqual([]);
        expect(f.job.mergeAttempt).toBeFalsy();
    });

test.each(['before observation', 'during qualification'])('a repair wait installed %s preserves the blocked Pin Courier job', async when => {
    const f = fakeBotPR('pin-courier'), { job, store } = f;
    f.publish(H1, { checks: 'pass' });
    const { api } = laggingMerge(f.delivery, f.pr);
    const at = store.clock.now().toISOString();
    Object.assign(job, { status: 'blocked', detail: 'Publisher merge stopped', stop: { kind: 'unclassified', at } });
    const before = structuredClone(job);
    const mark = () => structuredClone(markAwaitingRepair(store.state, store.project.id,
        { kind: 'delivery', id: job.id }, 'merge', { since: at, progressAt: at }));
    let wait: ReturnType<typeof mark> | undefined;
    if (when === 'before observation') wait = mark();
    else f.state.fail = (_program, args) => {
        if (!wait && args.some(arg => arg.endsWith('/pulls/200/commits?per_page=100'))) wait = mark();
        return false;
    };

    await f.observe();
    expect(wait).toBeDefined();
    expect(store.state.coordination!.repairWaits?.[`delivery/${job.id}`]).toEqual(wait);
    expect(job).toEqual(before);
    expect(f.adoption.redos ?? []).toEqual([]);
    expect(store.state.events.filter(event => event.kind === 'bot-redo-conflict')).toHaveLength(0);
    expect(f.writes()).toEqual([]);
    if (when === 'before observation') expect(api).not.toHaveBeenCalledWith('commits/main');

    unmark(store.state);
    await f.observe();
    expect(job).toMatchObject({ stage: 'merge', status: 'queued' });
    expect(job.stop).toBeUndefined();
    expect(f.adoption.redos).toHaveLength(1);
    expect(f.writes()).toEqual([]);
});

test.each([
    ['draft state missing', { draft: undefined }],
    ['merged state missing', { merged: undefined }],
    ['merge timestamp missing', { merged_at: undefined }],
    ['PR URL changed', { html_url: 'https://github.com/JFusco/cms-field-vocabulary/pull/201' }],
] as const)('Pin Courier redo sends nothing when the final PR read has %s', async (_case, drift) => {
    const f = fakeBotPR('pin-courier');
    f.publish(H1, { checks: 'pass' });
    laggingMerge(f.delivery, f.pr);
    await f.observe();
    expect(f.job.status).toBe('queued');

    const verify = f.delivery.verifyPR.bind(f.delivery);
    const reads = vi.spyOn(f.delivery, 'verifyPR')
        .mockImplementationOnce(verify) // Merge claim
        .mockImplementationOnce(verify) // Effect preflight
        .mockImplementationOnce(async (...args) => ({ ...await verify(...args), ...drift }));
    await f.step();
    expect(reads).toHaveBeenCalledTimes(3);
    expect(f.job.detail).toContain('Publisher PR changed before the rebase request');
    expect(f.store.getEffect(f.adoption.redos![0].effectId!)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.writes()).toEqual([]);
    expect(f.pushes()).toEqual([]);
});
