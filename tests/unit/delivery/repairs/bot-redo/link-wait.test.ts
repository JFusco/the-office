import { afterEach, expect, test } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { linkRepairPending } from '../../../../../server/delivery/repairs/bot-redo/link-wait';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { cleanupFakes } from '../../support/fake-github';
import { H1, H2, H3 } from '../../support/fake-bot-pr';
import { pinReplacement } from '../../support/fake-pin-replacement';

afterEach(cleanupFakes);

async function run(delivery: GitHubDelivery) {
    const { store } = delivery;
    const request = store.state.coordination!.requests!.at(-1)!;
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, request));
        request.status = 'completed';
    } finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test('a restart midway through the wait preserves its deadline and one ordinary escalation on expiry', async () => {
    const f = await pinReplacement(true);
    await f.observe();
    const saved = structuredClone(f.redo.linkWait);
    const clock = f.store.clock;
    f.advance(90);
    const { store, delivery } = f.reopen();
    store.clock = clock;
    const job = delivery.jobs[0], redo = store.state.coordination!.adoptions![0].redos![0];
    const actions = () => currentOutbox(store).filter(a => a.status === 'open' && a.ticket === job.key);
    for (const seconds of [0, 89]) {
        f.advance(seconds);
        await delivery.observe();
        scheduleStoppedCards(store);
        expect(redo.linkWait).toEqual(saved);
        expect(actions()).toEqual([]);
        expect(job.stoppedCard).toBeUndefined();
        expect(job).toMatchObject({ status: 'blocked', head: H1 });
    }
    f.advance(1);
    await delivery.observe();
    scheduleStoppedCards(store);
    expect(actions()).toHaveLength(1);
    expect(job.stoppedCard?.phase).toBe('pending');
    await run(delivery);
    const writes = structuredClone(f.state.mutations);
    for (let i = 0; i < 3; i++) {
        await delivery.observe();
        scheduleStoppedCards(store);
        expect(actions()).toHaveLength(1);
        expect(store.state.coordination!.requests!.map(r => r.status)).toEqual(['completed']);
        expect(f.state.mutations).toEqual(writes);
    }
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.comments).toHaveLength(1);
    expect(job.status).toBe('blocked');
    expect(redo.settled).toBeUndefined();
});

test.each([
    ['queued', H2], ['block', H2], ['comment', H2], ['block', H3],
])('a %s operation admitted before recognition only checks its original attempt when %s restores the link', async (operation, restored) => {
    const f = await pinReplacement();
    await f.observe();
    const wait = f.redo.linkWait;
    delete f.redo.linkWait;
    scheduleStoppedCards(f.store);
    const request = f.store.state.coordination!.requests!.at(-1)!;
    const effect = 'harness:' + f.job.id + ':stopped-card:' + f.job.stoppedCard!.id + ':' + operation;
    if (operation !== 'queued') {
        f.state.loseResponse = (_, args) => operation === 'block' ? args[1] === 'graphql' : args.includes('POST');
        await expect(run(f.delivery)).rejects.toThrow();
        expect(f.store.getEffect(effect)?.status).toBe('uncertain');
        request.status = 'blocked';
        f.state.loseResponse = () => false;
    }
    f.redo.linkWait = wait;
    const writes = structuredClone(f.state.mutations);
    scheduleStoppedCards(f.store);
    expect(request.status).toBe('queued');
    await run(f.delivery);
    scheduleStoppedCards(f.store);
    expect(request.status).toBe('completed');
    expect(f.state.mutations).toEqual(writes);
    if (operation !== 'queued') expect(f.store.getEffect(effect)?.status).toBe('verified');
    if (restored === H3) {
        f.publish(H3, { checks: 'pass' });
        f.state.nativeLinks[f.job.pr] = true;
    }
    await f.poll();
    await f.observe();
    expect(f.redo.linkWait).toBeUndefined();
    expect(f.redo.settled?.replacement).toBe(restored);
    scheduleStoppedCards(f.store);
    expect(request.status).toBe('queued');
    await run(f.delivery);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.comments).toHaveLength(operation === 'comment' ? 1 : 0);
    if (operation !== 'queued') {
        expect(f.store.getEffect(effect)?.status).toBe('verified');
        expect(f.job.stoppedCard?.phase).toBe('released');
    }
});

test('a changed binding or stop never borrows the delay and a different replacement cannot reset it', async () => {
    const f = await pinReplacement();
    await f.observe();
    const matches = () => linkRepairPending(f.store.state, f.job, f.store.clock.now());
    const wait = f.redo.linkWait!;
    expect(matches()).toBe(true);
    for (const mismatch of [{ job: 'foreign' }, { adoption: 'other' }, { issue: 25 }, { effect: 'replacement' }, { pr: 100 },
        { branch: 'renovate/wrong' }, { sha: H2 }, { deadline: '2026-11-27T00:00:00Z' }]) {
        f.redo.linkWait = { ...wait, ...mismatch };
        expect(matches()).toBe(false);
    }
    f.redo.linkWait = wait;
    f.publish(H3);
    await f.observe();
    expect(wait.replacement).toBe(H2);
    expect(matches()).toBe(false);
});
