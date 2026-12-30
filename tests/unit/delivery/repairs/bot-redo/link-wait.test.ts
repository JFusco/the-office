import { afterEach, expect, test } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { linkRepairPending, MISSING_NATIVE_LINK } from '../../../../../server/delivery/repairs/bot-redo/link-wait';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { statusRevision } from '../../../../../server/delivery/stopped-card/status-revision';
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

async function blockWithoutComment(f: Awaited<ReturnType<typeof pinReplacement>>) {
    await f.observe();
    f.advance(180);
    scheduleStoppedCards(f.store);
    const card = f.job.stoppedCard!;
    f.state.fail = (_, args) => f.state.cards[0].status === 'block' && args[1] === `repos/${card.repository}/issues/5`
        ? 'Issue ownership read unavailable' : false;
    await expect(run(f.delivery)).rejects.toThrow('Issue ownership read unavailable');
    f.state.fail = () => false;
    f.store.state.coordination!.requests!.at(-1)!.status = 'queued';
    expect(f.store.getEffect(`harness:${f.job.id}:stopped-card:${card.id}:block`)?.status).toBe('verified');
    expect(card.phase).toBe('moved');
    expect(f.state.comments).toEqual([]);
    return card;
}

test.each([true, false])('H3 with native link=%s suppresses the original Block episode after polling', async linked => {
    const f = await pinReplacement();
    const card = await blockWithoutComment(f);
    const wait = structuredClone(f.redo.linkWait);
    f.advance(1);
    f.publish(H3, { checks: 'pass' });
    f.state.nativeLinks[200] = linked;
    await f.poll();
    expect(f.redo.linkWait).toEqual({ ...wait, restored: true });
    expect(f.redo.settled).toBeUndefined();
    const writes = structuredClone(f.state.mutations);
    scheduleStoppedCards(f.store);
    await run(f.delivery);
    expect(f.state.mutations).toEqual(writes);
    expect(f.store.state.coordination!.requests).toHaveLength(1);
    expect(currentOutbox(f.store).filter(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')).toEqual([]);
    await f.observe();
    expect(f.redo.settled).toMatchObject({ replacement: H3, linkStopCard: card.id });
    scheduleStoppedCards(f.store);
    await run(f.delivery);
    expect(card.phase).toBe('released');
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.comments).toEqual([]);
});

test('a settled link repair exposes the replacement stop when merges are disabled', async () => {
    const f = await pinReplacement();
    await f.observe();
    expect(f.redo.linkWait).toBeDefined();
    const { pr, issue, bot, branch, issueUrl } = f.redo;
    f.adoption.redos!.push({ sha: H2, pr, issue, bot, branch, issueUrl, firstSeenAt: f.store.clock.now().toISOString() });
    f.pr.mergeable = false;
    f.store.state.coordination!.merges!.enabled = false;
    f.state.nativeLinks[pr] = true;
    const writes = structuredClone(f.state.mutations);

    for (let i = 0; i < 3; i++) {
        await f.observe();
        expect(f.redo.settled?.replacement).toBe(H2);
        expect(f.redo.linkWait).toBeUndefined();
        expect(f.job.status).toBe('blocked');
        expect(f.job.mergeCommit).toBeFalsy();
        expect(currentOutbox(f.store).filter(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')).toHaveLength(1);
        scheduleStoppedCards(f.store);
        expect(f.job.stoppedCard?.phase).toBe('pending');
        expect(f.store.state.coordination!.requests).toHaveLength(1);
        expect(f.store.state.coordination!.requests![0].head).toBe(f.job.stoppedCard?.id);
    }
    expect(f.state.mutations).toEqual(writes);
});

test('a linked replacement with lagging commits keeps watching until its commits catch up', async () => {
    const f = await pinReplacement();
    const pr = f.job.pr, [commit] = f.state.prCommits[pr] as Record<string, unknown>[];
    f.state.nativeLinks[pr] = true;
    f.state.prCommits[pr] = [{ ...commit, sha: H1 }];
    const writes = structuredClone(f.state.mutations);

    await f.observe();
    scheduleStoppedCards(f.store);
    expect(f.job).toMatchObject({ status: 'watching', head: H1 });
    expect(f.redo.linkWait).toBeUndefined();
    expect(f.redo.settled).toBeUndefined();
    expect(f.job.stoppedCard).toBeUndefined();
    expect(currentOutbox(f.store).filter(a => a.ticket === f.job.key && a.status === 'open')).toEqual([]);
    expect(f.state.mutations).toEqual(writes);

    f.state.prCommits[pr] = [commit];
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    expect(f.state.mutations).toEqual(writes);
});

test('native link restoration waits for verified commits and promptly surfaces a foreign commit', async () => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    expect(wait).toBeDefined();
    const pr = f.job.pr, [commit] = f.state.prCommits[pr] as Record<string, unknown>[];
    f.state.nativeLinks[pr] = true;
    f.state.prCommits[pr] = [{ ...commit, sha: H1 }];
    const writes = structuredClone(f.state.mutations);

    for (let i = 0; i < 2; i++) {
        f.advance(65);
        await f.poll();
        await f.observe();
        expect(f.redo.linkWait).toEqual(wait);
        expect(f.redo.settled).toBeUndefined();
        expect(f.job).toMatchObject({ status: 'blocked', head: H1, detail: MISSING_NATIVE_LINK });
    }
    f.state.prCommits[pr] = [{ ...commit, author: { login: 'foreign' } }];
    await f.observe();
    expect(f.redo.settled).toBeUndefined();
    expect(f.job).toMatchObject({ status: 'blocked', head: H1 });
    const refusal = 'commits are not exclusively pin-courier authored and GitHub verified';
    expect(f.job.detail).toContain(refusal);
    expect(linkRepairPending(f.store.state, f.job, f.store.clock.now())).toBe(false);
    expect(currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')?.detail).toContain(refusal);
    expect(f.state.mutations).toEqual(writes);

    f.state.prCommits[pr] = [commit];
    await f.poll();
    await f.observe();
    expect(f.redo.linkWait).toBeUndefined();
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    expect(f.state.mutations).toEqual(writes);
});

async function saveMoveReceipt(f: Awaited<ReturnType<typeof pinReplacement>>, id: string) {
    const { item, field } = f.job.stoppedCard!.route!;
    const receipt = { item, ...await statusRevision(f.store, f.execute, item, field) };
    f.store.updateEffect(id, 'uncertain', effect => { effect.receipt = receipt; });
    return receipt;
}

test.each([
    ['block', 'receiptless'], ['block', 'saved receipt'], ['block', 'changed revision'],
    ['comment', 'original route'], ['comment', 'missing route'], ['comment', 'changed item'], ['comment', 'changed field'],
] as const)('a link wait reads the original %s after the live stop changes (%s)', async (operation, binding) => {
    const f = await pinReplacement();
    Object.assign(f.job, { status: 'blocked', detail: 'Earlier merge stop' });
    scheduleStoppedCards(f.store);
    const card = f.job.stoppedCard!, request = f.store.state.coordination!.requests!.at(-1)!;
    const id = `harness:${f.job.id}:stopped-card:${card.id}:${operation}`;
    f.state.loseResponse = (_, args) => operation === 'block' ? args[1] === 'graphql' : args.includes('POST');
    await expect(run(f.delivery)).rejects.toThrow('Synthetic lost response');
    f.state.loseResponse = () => false;
    const receipt = binding === 'saved receipt' || binding === 'changed revision' ? await saveMoveReceipt(f, id) : undefined;
    const original = f.store.getEffect(id)!;
    expect(original.status).toBe('uncertain');
    expect(original.dispatchedAt).toBeTruthy();
    request.status = 'completed';
    f.job.status = 'watching';
    f.advance(1);
    await f.observe();
    f.job.stop = { kind: 'unclassified', at: f.store.clock.now().toISOString() };
    expect(stoppedAt(f.job)).not.toBe(card.stop);
    const wait = structuredClone(f.redo.linkWait), writes = structuredClone(f.state.mutations);
    expect(linkRepairPending(f.store.state, f.job, f.store.clock.now())).toBe(true);
    scheduleStoppedCards(f.store);
    expect(request.status).toBe('queued');
    if (binding === 'changed revision') {
        f.state.cards[0].editedAt = f.store.clock.now().toISOString();
        await expect(run(f.delivery)).rejects.toThrow('is unverified after read-back');
        expect(f.store.getEffect(id)).toEqual(original);
        expect(f.redo.linkWait).toEqual(wait);

        f.state.nativeLinks[f.job.pr] = true;
        await f.observe();
        expect(f.redo.settled?.replacement).toBe(H2);
        await expect(run(f.delivery)).rejects.toThrow('is unverified after read-back');
        expect(f.store.getEffect(id)).toEqual(original);
        expect(f.state.cards[0].status).toBe(card.route!.block);
        expect(f.state.mutations).toEqual(writes);
        return;
    }
    const route = card.route;
    if (binding === 'missing route') delete card.route;
    if (binding === 'changed item') card.route = { ...route!, item: 'other-item' };
    if (binding === 'changed field') card.route = { ...route!, field: 'other-field' };
    if (card.route !== route) {
        await expect(run(f.delivery)).rejects.toThrow('Missing settled board move and comment for the original stopped card');
        expect(f.store.getEffect(id)).toEqual(original);
        expect(card.phase).toBe('moved');
        expect(f.state.mutations).toEqual(writes);
        card.route = route;
    }
    await run(f.delivery);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', dispatchedAt: original.dispatchedAt,
        payload: original.payload, expectedState: original.expectedState });
    if (receipt) expect(f.store.getEffect(id)?.receipt).toEqual(receipt);
    if (operation === 'comment') expect(card.phase).toBe('commented');
    expect(f.state.mutations).toEqual(writes);
    expect(f.redo.linkWait).toEqual(wait);
});

test.each(['original', 'changed card', 'mismatched intent', 'saved receipt', 'changed revision'] as const)('a link wait reads the saved lane return with %s', async binding => {
    const f = await pinReplacement();
    Object.assign(f.job, { status: 'blocked', detail: 'Earlier merge stop' });
    scheduleStoppedCards(f.store);
    const card = f.job.stoppedCard!;
    const request = f.store.state.coordination!.requests!.at(-1)!;
    await run(f.delivery);
    expect(card.phase).toBe('commented');
    f.job.status = 'watching';
    scheduleStoppedCards(f.store);
    f.state.loseResponse = (_, args) => args[1] === 'graphql';
    await expect(run(f.delivery)).rejects.toThrow('Synthetic lost response');
    f.state.loseResponse = () => false;
    expect(f.state.cards[0].status).toBe(card.route!.source);
    const id = `harness:${f.job.id}:stopped-card:${card.id}:return`;
    const receipt = binding === 'saved receipt' || binding === 'changed revision' ? await saveMoveReceipt(f, id) : undefined;
    const original = f.store.getEffect(id)!;
    expect(original).toMatchObject({ status: 'uncertain', target: `${card.route!.project}:${card.route!.item}` });
    expect(original.dispatchedAt).toBeTruthy();

    request.status = 'completed';
    f.advance(1);
    await f.observe();
    f.job.stop = { kind: 'unclassified', at: f.store.clock.now().toISOString() };
    expect(stoppedAt(f.job)).not.toBe(card.stop);
    const wait = structuredClone(f.redo.linkWait);
    expect(f.job.detail).toBe(MISSING_NATIVE_LINK);
    expect(linkRepairPending(f.store.state, f.job, f.store.clock.now())).toBe(true);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests).toEqual([request]);
    expect(request.status).toBe('queued');
    const writes = structuredClone(f.state.mutations);

    if (binding === 'changed card') {
        f.state.fail = (_, args) => {
            if (args[1] === 'graphql') card.route!.source = 'ready';
            return false;
        };
        await expect(run(f.delivery)).rejects.toThrow('Original stopped-card episode changed');
    } else if (binding === 'mismatched intent') {
        f.store.updateEffect(id, 'uncertain', effect => { effect.target = 'project:other'; });
        await expect(run(f.delivery)).rejects.toThrow('differs from its original board intent');
    } else if (binding === 'changed revision') {
        f.state.cards[0].editedAt = f.store.clock.now().toISOString();
        await expect(run(f.delivery)).rejects.toThrow('is unverified after read-back');
    } else {
        await run(f.delivery);
        expect(f.store.getEffect(id)?.receipt).toMatchObject({ item: card.route!.item, option: card.route!.source });
    }
    expect(f.store.getEffect(id)).toMatchObject({
        status: binding === 'original' || binding === 'saved receipt' ? 'verified' : 'uncertain', dispatchedAt: original.dispatchedAt,
        payload: original.payload, expectedState: original.expectedState,
    });
    if (receipt) expect(f.store.getEffect(id)?.receipt).toEqual(receipt);
    expect(f.state.mutations).toEqual(writes);
    expect(f.redo.linkWait).toEqual(wait);
});

test('an unsent Block for the restored link cannot run on a later observation error', async () => {
    const f = await pinReplacement();
    await f.observe();
    f.advance(180);
    scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard?.phase).toBe('pending');
    await f.poll();
    expect(f.redo.linkWait?.restored).toBe(true);
    f.state.fail = (_, args) => args[1] === `repos/${f.store.project.repository}/pulls/200` ? 'Replacement observation timed out' : false;
    await f.observe();
    expect(f.job.detail).toContain('Replacement observation timed out');
    const writes = structuredClone(f.state.mutations);
    await run(f.delivery);
    expect(f.state.mutations).toEqual(writes);
    expect(f.state.comments).toEqual([]);
    expect(currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')?.detail).toContain('Replacement observation timed out');
});

test.each([true, false])('settlement retires only the exact unsent Block move (same target: %s)', async same => {
    const f = await pinReplacement();
    await f.observe();
    f.advance(180);
    scheduleStoppedCards(f.store);
    const card = f.job.stoppedCard!;
    card.route = { project: 'project', item: 'item', field: 'lane', source: 'review', block: 'block' };
    const key = 'stopped-card:' + card.id + ':block', id = 'harness:' + f.job.id + ':' + key;
    f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id,
        operation: 'github-project-status', target: same ? 'project:item' : 'project:other', authorization: 'office-harness',
        payload: { project: 'project', item: 'item', field: 'lane', option: 'block' }, expectedState: { key },
        status: 'prepared', createdAt: f.store.clock.now().toISOString(), dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: 0 });
    const writes = structuredClone(f.state.mutations);
    f.state.nativeLinks[200] = true;
    await f.observe();
    expect(f.redo.settled?.linkStopCard).toBe(card.id);
    expect(f.store.getEffect(id)).toMatchObject({ status: same ? 'rejected' : 'prepared', dispatchedAt: '' });
    expect(f.state.mutations).toEqual(writes);
});

test('a failed replacement observation preserves the original card for a later successful settlement', async () => {
    const f = await pinReplacement();
    const card = await blockWithoutComment(f);
    await f.poll();
    expect(f.redo.linkWait?.restored).toBe(true);
    f.state.fail = (_, args) => args[1] === `repos/${card.repository}/pulls/200` ? 'Replacement observation timed out' : false;
    await f.observe();
    expect(f.job.detail).toContain('Replacement observation timed out');
    expect(f.job.detail).not.toContain(MISSING_NATIVE_LINK);
    scheduleStoppedCards(f.store);
    await run(f.delivery);
    expect(f.state.comments).toEqual([]);
    expect(f.state.mutations.some(m => m.method === 'POST')).toBe(false);
    expect(currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')?.detail).toContain('Replacement observation timed out');
    f.state.fail = () => false;
    await f.observe();
    expect(f.redo.settled).toMatchObject({ replacement: H2, linkStopCard: card.id });
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    const boardWrites = () => f.state.mutations.filter(m => m.method === 'GRAPHQL').length;
    const before = boardWrites();
    scheduleStoppedCards(f.store);
    await run(f.delivery);
    scheduleStoppedCards(f.store);
    expect(boardWrites()).toBe(before + 1);
    expect(card.phase).toBe('released');
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.comments).toEqual([]);
    expect(f.state.mutations.some(m => m.method === 'POST')).toBe(false);

    Object.assign(f.job, { stage: 'validate', status: 'blocked', detail: 'QA failed on the replacement' });
    scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard).toMatchObject({ stage: 'validate', phase: 'pending' });
    expect(f.job.stoppedCard?.id).not.toBe(card.id);
    expect(currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open')?.detail).toContain('QA failed');
});

test.each(['prepared', 'uncertain'] as const)('settlement handles the original %s comment after a restart and returns the card once', async status => {
    const f = await pinReplacement(true);
    const card = await blockWithoutComment(f);
    const key = `stopped-card:${card.id}:comment`, id = `harness:${f.job.id}:${key}`;
    const body = `Delivery paused. See the saved stop ${card.id}.`;
    if (status === 'prepared') {
        f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id,
            operation: 'github-issue-comment', target: f.issueUrl, authorization: 'office-harness', payload: { body }, expectedState: { key },
            status, createdAt: f.store.clock.now().toISOString(), dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: 0 });
    } else {
        f.state.loseResponse = (_, args) => args.includes('POST');
        await expect(run(f.delivery)).rejects.toThrow('Synthetic lost response');
        f.state.loseResponse = () => false;
        f.store.state.coordination!.requests!.at(-1)!.status = 'queued';
        const comment = f.state.comments.at(-1)!;
        comment.body = body;
        f.store.updateEffect<{ body: string }>(id, 'uncertain', note => {
            note.payload.body = body;
            note.receipt = { id: comment.id, url: comment.html_url };
        });
    }
    const clock = f.store.clock;
    f.store.save();
    const { store, delivery } = f.reopen();
    store.clock = clock;
    const original = store.getEffect(id);
    expect(original?.status).toBe(status);
    f.state.nativeLinks[200] = true;
    const before = f.state.mutations.length;
    await delivery.observe();
    const job = delivery.jobs[0], redo = store.state.coordination!.adoptions![0].redos![0];
    expect(redo.settled).toMatchObject({ replacement: H2, linkStopCard: card.id });
    if (status === 'prepared') {
        expect(store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '', payload: { body }, expectedState: { key } });
    } else {
        expect(store.getEffect(id)).toEqual(original);
        const receipt = original!.receipt as { id: number; url: string };
        for (const changed of [{ ...receipt, id: receipt.id + 1 }, { ...receipt, url: receipt.url + '0' }]) {
            store.updateEffect(id, 'uncertain', note => { note.receipt = changed; });
            await expect(run(delivery)).rejects.toThrow('Stopped delivery comment needs reconciliation');
            expect(store.getEffect(id)).toEqual({ ...original, receipt: changed });
            expect(job.stoppedCard?.phase).toBe('moved');
            expect(f.state.mutations).toHaveLength(before);
        }
        store.updateEffect(id, 'uncertain', note => { note.receipt = receipt; });

        const route = job.stoppedCard!.route!;
        job.stoppedCard!.route = { ...route, field: 'changed-field' };
        await expect(run(delivery)).rejects.toThrow('Missing settled board move and comment for the original stopped card');
        expect(store.getEffect(id)).toEqual(original);
        expect(job.stoppedCard?.phase).toBe('moved');
        expect(f.state.mutations).toHaveLength(before);
        job.stoppedCard!.route = route;

        await run(delivery);
        expect(store.getEffect(id)).toMatchObject({
            status: 'verified', dispatchedAt: original!.dispatchedAt, payload: { body }, expectedState: { key }, receipt,
        });
        await delivery.observe();
    }
    scheduleStoppedCards(store);
    await run(delivery);
    await delivery.observe();
    scheduleStoppedCards(store);
    expect(job).toMatchObject({ head: H2, status: 'queued', stoppedCard: { id: card.id, phase: 'released' } });
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations.slice(before).map(m => m.method)).toEqual(['GRAPHQL']);
    expect(f.state.comments).toHaveLength(status === 'prepared' ? 0 : 1);
});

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
