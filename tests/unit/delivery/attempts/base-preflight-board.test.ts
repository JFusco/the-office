import { afterEach, expect, test, vi } from 'vitest';
import { recoverBoardPreflights } from '../../../../server/it/board-preflight-recovery';
import type { ITContext } from '../../../../server/it/context';
import { executeRequest } from '../../../../server/scheduling/requests';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { basePreflightIdentity } from '../../../../server/delivery/attempts/base-preflight-admission';
import * as markerCorrection from '../../../../server/delivery/publication/marker-correction-task';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { cleanupFakes } from '../support/fake-github';
import { basePreflightFixture, HTTP499 } from '../support/base-preflight';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function stopAfterIssueMove(label = 'In progress') {
    const o = basePreflightFixture();
    o.f.state.lanes.find(lane => lane.id === 'progress')!.name = label;
    o.f.state.cards[0].status = 'ready';
    o.f.state.cards[1].status = 'review';
    o.controls.failCardOnce = true;
    await o.pump();
    expect(o.job.detail).toContain(HTTP499);
    expect(o.job.stop?.basePreflight).toMatchObject({ kind: 'board', item: 'pr-card' });
    expect(o.job.boardUpdates).toEqual([expect.objectContaining({ item: o.f.state.cards[0].id, status: 'verified' })]);
    expect(o.worker).not.toHaveBeenCalled();
    return o;
}

function mutations(fixture: ReturnType<typeof basePreflightFixture>) {
    return fixture.f.state.mutations.map(mutation => JSON.parse(mutation.args[0]).item);
}

test.each(['In progress', 'In Progress'])('a scheduled retry for %s moves only the PR card and enters one writer across reloads', async label => {
    const o = await stopAfterIssueMove(label);
    const restarts = structuredClone(o.job.writerRestarts);
    const stopped = o.reopen();
    const start = new Date();
    stopped.tick(start);
    const due = Date.parse(stopped.job.retry!.nextAt);
    expect(due - start.getTime()).toBe(30_000);
    stopped.tick(new Date(due - 1));
    expect(stopped.job.status).toBe('blocked');
    stopped.tick(new Date(due));
    stopped.tick(new Date(due));
    expect(stopped.job.status).toBe('queued');
    const resumed = o.reopen();
    await resumed.pump();
    resumed.tick(new Date(Date.now() + 60_000));

    expect(mutations(o)).toEqual([o.f.state.cards[0].id, 'pr-card']);
    expect(resumed.worker, resumed.job.detail).toHaveBeenCalledTimes(1);
    expect(resumed.worker.mock.calls[0]).toMatchObject(['developer', expect.anything(), expect.anything(),
        { stage: 'github-update-base', requestId: o.job.id, ticket: o.job.key }]);
    expect(resumed.job).toMatchObject({ id: o.job.id, pr: o.job.pr, head: o.job.head, writerRestarts: restarts,
        retry: { attempts: 1, limit: 1, nextAt: '' } });
    expect(resumed.store.state.coordination!.jobs).toHaveLength(1);
});

test.each(['settled issue changed lane', 'settled issue edited back to target', 'PR card moved to Block', 'PR card unknown status'] as const)
    ('%s leaves the retry stopped with no additional writes or worker', async change => {
        const o = await stopAfterIssueMove();
        o.queue();
        if (change === 'settled issue changed lane') o.f.state.cards[0].status = 'ready';
        if (change === 'settled issue edited back to target') o.f.state.cards[0].editedAt = '2026-12-04T18:00:00.000Z';
        if (change === 'PR card moved to Block') o.f.state.cards[1].status = 'block';
        if (change === 'PR card unknown status') o.f.state.cards[1].status = 'unknown';
        await o.pump();
        expect(o.job.status).toBe('blocked');
        expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
        expect(o.worker).not.toHaveBeenCalled();
    });

test('an observable movable-lane edit after the retry read is preserved at dispatch', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    const refresh = vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        o.f.state.cards[1].status = 'ready';
        o.f.state.cards[1].editedAt = '2026-12-04T18:00:00.000Z';
    });
    await o.pump();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(o.job.detail).toMatch(/PR card Status revision changed/);
    expect(o.f.state.cards[1].status).toBe('ready');
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
});

test.each(['uncertain Effect', 'unknown board write', 'missing Effect', 'mismatched receipt', 'mismatched row', 'missing claim', 'legacy stop'] as const)
    ('%s leaves the post-move stop ineligible', async condition => {
        const o = await stopAfterIssueMove();
        if (condition === 'uncertain Effect')
            o.store.putEffect({ id: 'open', work: { projectId: o.store.project.id, kind: 'delivery', id: o.job.id }, status: 'uncertain' } as any);
        if (condition === 'unknown board write')
            o.job.boardUpdates!.push({ ...o.job.boardUpdates![0], item: 'unknown', status: 'pending' });
        const id = o.job.boardUpdates![0].uncertainEffect!;
        if (condition === 'missing Effect') o.store.db.prepare('DELETE FROM effects WHERE id=?').run(id);
        if (condition === 'mismatched receipt')
            o.store.updateEffect(id, 'verified', effect => { effect.receipt = { item: 'pr-card', option: 'progress' }; });
        if (condition === 'mismatched row') o.job.boardUpdates![0].at = new Date(0).toISOString();
        if (condition === 'missing claim') o.store.db.prepare('DELETE FROM work_claims WHERE id=?').run(o.job.stop!.basePreflight!.claim);
        if (condition === 'legacy stop') delete o.job.stop!.basePreflight;
        o.tick();
        expect(o.job.retry?.nextAt).toBeFalsy();
        expect(o.job.status).toBe('blocked');
        expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
        expect(o.worker).not.toHaveBeenCalled();
    });

test('a post-move proof fails the preceding release candidate identity check', async () => {
    const o = await stopAfterIssueMove();
    expect(o.job.stop?.basePreflight?.identity).not.toBe(basePreflightIdentity(o.store, o.job));
});

test.each([true, false])('a lost mutation reply uses ordinary read-back when available (%s)', async available => {
    const o = basePreflightFixture();
    o.f.state.lanes.find(lane => lane.id === 'progress')!.name = 'In Progress';
    o.f.state.cards[0].status = 'ready';
    let sent = false;
    o.controls.before = ({ mutation, item }) => {
        if (!available && sent && !mutation && item === o.f.state.cards[0].id) throw new Error(HTTP499);
    };
    o.controls.after = ({ mutation }) => {
        if (mutation) {
            sent = true;
            throw new Error(HTTP499);
        }
    };
    await o.pump(); o.tick();
    const update = o.job.boardUpdates![0];
    expect(o.job.stop?.kind).toBe('uncertain-effect');
    expect(o.job.stop?.basePreflight).toBeUndefined();
    expect(o.job.retry?.nextAt).toBeFalsy();
    expect(update.status).toBe(available ? 'verified' : 'uncertain');
    expect(o.store.getEffect(update.uncertainEffect!)?.status).toBe(update.status);
    if (available) {
        expect(update.detail).toContain(HTTP499);
        expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
        expect(o.worker).not.toHaveBeenCalled();
        return;
    }
    const stopped = o.reopen();
    const restored = stopped.job.boardUpdates![0];
    const id = restored.uncertainEffect!;
    stopped.store.state.coordination!.enabled = true;
    const owner = () => ({ complete: true, fresh: true, project: stopped.store.project.id,
        key: stopped.job.key, ownership: { status: 'clear' } });
    stopped.coordinator.sessionBridge = { refresh: async () => undefined, forProject: owner } as unknown as NonNullable<ITContext['coordinator']>['sessionBridge'];
    const context = { store: stopped.store, current: new Set(), it: { recoveries: {} },
        offices: { sessions: stopped.coordinator.sessionBridge }, recover: async (_key: string, _detail: string, run: () => Promise<unknown>) => run(),
    } as unknown as ITContext;
    o.controls.before = () => {};
    const runReadBack = async () => {
        await recoverBoardPreflights(context);
        const request = stopped.store.state.coordination!.requests!.at(-1)!;
        expect(request).toMatchObject({ action: 'reconcile-base-update', status: 'queued', key: stopped.job.key, head: stopped.job.head });
        const claim = stopped.store.claimWork({ projectId: stopped.store.project.id, kind: 'reconciliation', id: request.id },
            'fixture-scheduler', request.action)!;
        try { await withAssignment(claim, 'delivery', () => executeRequest(stopped.store, stopped.engine, stopped.coordinator, request)); }
        finally { stopped.store.finishClaim(claim.id, 'completed'); }
        return request;
    };
    o.controls.response = ({ item, mutation }, response) => {
        if (mutation || item !== restored.item) return response;
        const data = JSON.parse(response), nodes = data.data.node.fieldValues.nodes;
        nodes.push({ ...nodes[0], optionId: 'review' });
        return JSON.stringify(data);
    };
    expect((await runReadBack()).status).toBe('blocked');
    expect(restored.status).toBe('uncertain');
    expect(stopped.store.getEffect(id)?.status).toBe('uncertain');
    o.controls.response = (_call, response) => response;
    expect((await runReadBack()).status).toBe('completed');
    expect(stopped.job.status).toBe('queued');
    expect(restored.status).toBe('verified');
    expect(stopped.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { item: restored.item, option: restored.option } });
    expect(stopped.job.retry?.nextAt).toBeFalsy();
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
    expect(stopped.worker).not.toHaveBeenCalled();
});

test('a same-option human edit at recheck before the lane write invalidates the sibling baseline', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        o.f.state.cards[1].editedAt = '2026-12-04T18:00:00.000Z';
    });
    await o.pump();
    expect(o.job.detail).toContain('PR card Status revision changed');
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
});

test('a board move at the final worker boundary is preserved', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    const checkpoint = vi.spyOn(markerCorrection, 'runMarkerCorrection').mockImplementationOnce(async () => {
        o.f.state.cards[1].status = 'ready';
        return undefined;
    });
    await o.pump();
    expect(checkpoint).toHaveBeenCalledTimes(1);
    expect(o.job.detail).toContain('PR card Status revision changed');
    expect(o.f.state.cards[1].status).toBe('ready');
    expect(mutations(o)).toEqual([o.f.state.cards[0].id, 'pr-card']);
    expect(o.worker).not.toHaveBeenCalled();
});

test('a different PR card cannot use the failed read as authority', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    o.f.state.cards[1].id = 'replacement-pr-card';
    await o.pump();
    expect(o.job.detail).toContain('board card, field or lane changed');
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
});

test('a second transient read exhausts the same counted allowance after the issue move', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    o.controls.before = ({ item, mutation }) => {
        if (item === 'pr-card' && !mutation) throw new Error(HTTP499);
    };
    await o.pump();
    const next = o.reopen();
    next.tick(new Date(Date.now() + 60_000));
    expect(next.job).toMatchObject({ status: 'blocked', retry: { attempts: 1, limit: 1, exhausted: true, nextAt: '' } });
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
});

test('an HTTP 499 in the lane after retry admission records the exhausted allowance', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        o.controls.failCard = true;
    });
    await o.pump();
    const reopened = o.reopen();
    reopened.tick(new Date(Date.now() + 60_000));
    expect(reopened.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('retry exhausted'),
        retry: { attempts: 1, limit: 1, exhausted: true, nextAt: '' } });
    expect(mutations(o)).toEqual([o.f.state.cards[0].id]);
    expect(o.worker).not.toHaveBeenCalled();
});

test('a lost PR mutation reply under a bound retry settles the original Effect only by read-back', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    o.controls.after = ({ item, mutation }) => { if (mutation && item === 'pr-card') throw new Error(HTTP499); };
    await o.pump();
    const reopened = o.reopen();
    reopened.tick(new Date(Date.now() + 60_000));
    const update = reopened.job.boardUpdates!.find(row => row.item === 'pr-card')!;
    expect(update).toMatchObject({ status: 'verified', detail: expect.stringContaining(HTTP499) });
    const effect = reopened.store.getEffect(update.uncertainEffect!)!;
    expect(effect.status).toBe('verified');
    expect(effect.receipt).toEqual({ item: 'pr-card', option: 'progress' });
    expect(reopened.job.stop?.kind).toBe('uncertain-effect');
    expect(reopened.job.retry?.nextAt).toBe('');
    expect(mutations(o)).toEqual([o.f.state.cards[0].id, 'pr-card']);
    expect(o.worker).not.toHaveBeenCalled();
});

test('the original PR target option binds the outgoing mutation as well as the later guard read', async () => {
    const o = await stopAfterIssueMove();
    o.queue();
    const issue = o.f.state.cards[0].id;
    const target = o.f.state.lanes.find(lane => lane.id === 'progress')!;
    vi.spyOn(GitHubDelivery.prototype, 'refreshDependencies').mockImplementationOnce(async () => {
        o.f.state.cards.reverse();
        target.name = 'Other lane';
        o.f.state.lanes.push({ id: 'other-progress', name: 'In progress' });
        o.controls.before = ({ item, mutation }) => {
            if (item !== 'pr-card' || mutation) return;
            target.name = 'In progress';
            o.f.state.lanes.pop();
            o.controls.before = () => {};
        };
    });
    await o.pump();
    expect(o.job.detail).toContain('bound board card, Status field or target option changed');
    expect(mutations(o)).toEqual([issue]);
    expect(o.worker).not.toHaveBeenCalled();
});
