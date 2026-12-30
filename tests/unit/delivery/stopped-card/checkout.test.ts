import { afterEach, expect, test, vi } from 'vitest';
import { executeRequest } from '../../../../server/scheduling/requests';
import { admissionCursor } from '../../../../server/store/admission-journal';
import { SessionBridge } from '../../../../server/workers/session-bridge';
import type { Coordinator } from '../../../../server/scheduling/coordination';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { settledOriginalBoard, settledWrites } from '../../../../server/delivery/recovery/owner-completion/settled-writes';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { withAssignment } from '../../../../server/workers/assignment-context';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { checkoutFixture } from '../support/checkout-fixture';
import { cleanupFakes } from '../support/fake-github';

afterEach(cleanupFakes);

function stopped() {
    const f = checkoutFixture(true);
    const job = f.candidate({ status: 'blocked', stage: 'implement', detail: 'Writer needs a decision.',
        stop: { kind: 'unclassified', at: f.store.clock.now().toISOString() } });
    f.state.cards[0].status = 'review';
    f.inventory.refs.add(job.branch);
    const schedule = () => scheduleStoppedCards(f.store, f.delivery);
    return { ...f, job, schedule };
}

async function run(delivery: GitHubDelivery, afterClaim?: () => void, coordinator?: Coordinator) {
    const { store } = delivery;
    const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card')!;
    if (!coordinator) request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        afterClaim?.();
        await withAssignment(claim, 'delivery', () => coordinator
            ? executeRequest(store, delivery.engine, coordinator, request) : runStoppedCardRequest(delivery, request));
        if (!coordinator) request.status = 'completed';
    } catch (error) { request.status = 'blocked'; throw error; }
    finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test.each(['reserved', 'unavailable', 'uncertain', 'owned'])('the tick withholds a stopped card for %s ownership and rechecks on release', async reason => {
    const f = stopped();
    if (reason === 'reserved') f.reserve();
    else if (reason === 'unavailable') f.inventory.unavailable = true;
    else f.inventory.session = reason;
    await f.office.tick();
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
    expect(f.store.state.events.some(event => event.kind === 'checkout-held')).toBe(true);
    expect(f.job.detail).toBe('Writer needs a decision.');
    f.inventory.refs.delete('codex/5-private-investigation');
    f.inventory.unavailable = false;
    f.inventory.session = 'clear';
    f.inventory.refs.add('codex/55-other-ticket');
    await f.office.tick();
    expect(f.job.stoppedCard?.phase).toBe('pending');
    await run(f.delivery);
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.comments[0].body).not.toMatch(/private|secret|codex\//);
    expect(f.inventory.refs.has(f.job.branch)).toBe(true);
});

test('an existing PR keeps its separate ownership rules', async () => {
    const f = stopped();
    Object.assign(f.job, { existingPR: true, pr: 123, prUrl: 'https://github.com/' + f.store.project.repository + '/pull/123' });
    f.reserve();
    await f.schedule();
    await run(f.delivery);
    expect(f.inventory.reads).toBe(0);
    expect(f.state.comments).toHaveLength(1);
});

test.each(['after-claim', 'final-preflight', 'between-writes'])('a reservation %s stops every unsent action', async when => {
    const f = stopped();
    await f.schedule();
    const before = f.inventory.reads;
    f.inventory.before = () => {
        if (when === 'final-preflight' && f.inventory.reads === before + 2 ||
            when === 'between-writes' && f.state.cards[0].status === 'block') f.reserve();
    };
    await run(f.delivery, () => { if (when === 'after-claim') f.reserve(); });
    const writes = structuredClone(f.state.mutations);
    expect(writes.map(m => m.method)).toEqual(when === 'between-writes' ? ['GRAPHQL'] : []);
    expect(f.state.comments).toEqual([]);
    expect(f.inventory.refs.size).toBe(2);
    await f.schedule();
    expect(f.store.state.coordination!.requests![0].status).toBe('completed');
    expect(f.state.mutations).toEqual(writes);
    if (when === 'between-writes') {
        expect(f.job.stoppedCard?.commentWithheld).toBe(true);
        expect(f.job.stoppedCard?.phase).toBe('commented');
        await expectGuardedReturn(f.delivery, f);
    }
});

async function expectGuardedReturn(delivery: GitHubDelivery, f: ReturnType<typeof stopped>) {
    const { store } = delivery, job = delivery.jobs.find(row => row.id === f.job.id)!;
    const request = store.state.coordination!.requests![0];
    const writes = f.state.mutations.length;
    job.status = 'queued';
    store.save();
    await scheduleStoppedCards(store, delivery);
    expect(request.status).toBe('completed');
    expect(f.state.mutations).toHaveLength(writes);
    f.inventory.before = () => {};
    f.inventory.refs.delete('codex/5-private-investigation');
    await scheduleStoppedCards(store, delivery);
    expect(request.status).toBe('queued');
    await run(delivery);
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.mutations).toHaveLength(writes + 1);
    expect(f.state.comments).toEqual([]);
    expect(job.stoppedCard?.phase).toBe('released');
}

test('a withheld comment settles only with the verified original Block receipt', async () => {
    const f = stopped();
    await f.schedule();
    f.inventory.before = () => { if (f.state.cards[0].status === 'block') f.reserve(); };
    await run(f.delivery);
    const card = f.job.stoppedCard!;
    const base = `harness:${f.job.id}:stopped-card:${card.id}`;
    const verify = () => settledOriginalBoard(f.store, f.job, f.issueUrl);
    const missing = 'Missing settled board move and comment';
    expect(card).toMatchObject({ phase: 'commented', commentWithheld: true });
    expect(f.store.getEffect(base + ':comment')).toBeUndefined();
    expect(verify).not.toThrow();
    expect(() => settledOriginalBoard(f.store, f.job, f.issueUrl.replace(/5$/, '55'))).toThrow(missing);

    delete card.commentWithheld;
    expect(verify).toThrow(missing);
    card.commentWithheld = true;
    const block = f.store.getEffect(base + ':block')!;
    f.store.putEffect({ ...block, expectedState: { key: 'stopped-card:different-episode:block' } });
    expect(verify).toThrow(missing);
    f.store.putEffect({ ...block, status: 'uncertain' });
    expect(verify).toThrow(missing);
    f.store.db.prepare('DELETE FROM effects WHERE id = ?').run(block.id);
    expect(verify).toThrow(missing);
});

test.each(['intact', 'mismatched'])('a checkout after restart retires the prepared comment with a %s Block intent', async binding => {
    const f = stopped();
    await f.schedule();
    f.inventory.before = () => { f.inventory.unavailable = f.state.cards[0].status === 'block'; };
    await run(f.delivery);
    const card = f.job.stoppedCard!, key = `stopped-card:${card.id}:comment`, id = `harness:${f.job.id}:${key}`;
    expect(card.phase).toBe('moved');
    const block = f.store.getEffect(`harness:${f.job.id}:stopped-card:${card.id}:block`)!;
    expect(block.status).toBe('verified');
    expect(block.dispatchedAt).toBeTruthy();
    // Simulate a restart that lost the phase update after verifying the move.
    card.phase = 'pending';
    f.store.save();
    if (binding === 'mismatched')
        f.store.putEffect({ ...block, expectedState: { key: 'stopped-card:different-episode:block' } });
    f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'delivery', id: f.job.id }, attemptId: f.job.id,
        operation: 'github-issue-comment', target: f.issueUrl, authorization: 'office-harness', expectedState: { key },
        payload: { body: 'Prepared stop comment' }, status: 'prepared', createdAt: f.store.clock.now().toISOString(),
        dispatchedAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null });
    const writes = structuredClone(f.state.mutations);
    f.inventory.before = () => {};
    f.inventory.unavailable = false;
    f.reserve();
    const { store, delivery } = f.reopen();
    delivery.execute = f.execute;
    delivery.sessionBridge = f.bridge;
    const job = delivery.jobs.find(row => row.id === f.job.id)!;
    expect(() => settledWrites(store, job)).toThrow(`Missing settled Effect ${id}`);
    await scheduleStoppedCards(store, delivery);

    const saved = f.reopen();
    const savedJob = saved.delivery.jobs.find(row => row.id === f.job.id)!;
    expect(savedJob.stoppedCard).toMatchObject({ id: card.id, phase: binding === 'intact' ? 'commented' : 'pending', commentWithheld: true });
    const retired = saved.store.getEffect(id);
    expect(retired).toMatchObject({ id, status: 'rejected', dispatchedAt: '',
        error: expect.stringContaining('Another checkout is reserved for GH-5') });
    expect(settledWrites(saved.store, savedJob)).toContainEqual(retired);
    expect(f.state.mutations).toEqual(writes);
    expect(f.state.comments).toEqual([]);

    saved.delivery.execute = f.execute;
    saved.delivery.sessionBridge = f.bridge;
    const verify = () => settledOriginalBoard(saved.store, savedJob, f.issueUrl);
    if (binding === 'intact') {
        expect(verify).not.toThrow();
        await expectGuardedReturn(saved.delivery, f);
    } else {
        expect(verify).toThrow('Missing settled board move and comment');
        savedJob.status = 'queued';
        saved.store.save();
        f.inventory.refs.delete('codex/5-private-investigation');
        await scheduleStoppedCards(saved.store, saved.delivery);
        expect(saved.store.state.coordination!.requests![0].status).toBe('queued');
        await expect(run(saved.delivery)).rejects.toThrow('The stopped card differs from its original board intent');
        expect(savedJob.stoppedCard?.phase).toBe('pending');
        expect(f.state.mutations).toEqual(writes);
        expect(f.state.comments).toEqual([]);
    }
});

test.each(['session unavailable', 'session uncertain', 'expired session', 'Git failure'])(
    'a %s after Block delays the comment until ownership can be read', async failure => {
        const f = stopped();
        await f.schedule();
        f.inventory.before = () => {
            if (f.state.cards[0].status !== 'block') return;
            if (failure === 'Git failure') f.inventory.unavailable = true;
            else f.inventory.session = failure === 'expired session' ? 'expired' : failure.slice('session '.length);
        };
        await run(f.delivery);
        expect(f.state.mutations.map(m => m.method)).toEqual(['GRAPHQL']);
        expect(f.job.stoppedCard?.phase).toBe('moved');
        expect(f.job.stoppedCard?.commentWithheld).toBeUndefined();
        expect(f.state.comments).toEqual([]);
        await f.schedule();
        expect(f.store.state.coordination!.requests![0].status).toBe('completed');

        f.inventory.before = () => {};
        f.inventory.session = 'clear';
        f.inventory.unavailable = false;
        await f.schedule();
        await run(f.delivery);
        expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(1);
        expect(f.state.comments).toHaveLength(1);
    });

test('a session owner confirmed during a Git failure permanently withholds the comment after Block', async () => {
    const f = stopped();
    await f.schedule();
    f.inventory.before = () => {
        if (f.state.cards[0].status !== 'block') return;
        f.inventory.unavailable = true;
        f.inventory.session = 'owned';
    };
    await run(f.delivery);
    expect(f.job.stoppedCard).toMatchObject({ phase: 'commented', commentWithheld: true });
    expect(f.store.state.events).toContainEqual(expect.objectContaining({
        kind: 'checkout-held', message: expect.stringContaining('Another session owns GH-5'),
    }));
    const { store, delivery } = f.reopen();
    delivery.execute = f.execute;
    delivery.sessionBridge = f.bridge;
    f.inventory.before = () => {};
    f.inventory.unavailable = false;
    f.inventory.session = 'clear';
    await scheduleStoppedCards(store, delivery);
    expect(delivery.jobs.find(row => row.id === f.job.id)?.stoppedCard)
        .toMatchObject({ phase: 'commented', commentWithheld: true });
    expect(store.state.coordination!.requests![0].status).toBe('completed');
    expect(f.state.mutations.map(m => m.method)).toEqual(['GRAPHQL']);
    expect(f.state.comments).toEqual([]);
});

test.each(['another owner', 'own writer via handler', 'own writer via request'])(
    'stopped-card checkout ownership uses the delivery job identity: %s', async subject => {
        const f = stopped(), bridge = new SessionBridge(() => [f.store]);
        bridge.current = {
            observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 45_000).toISOString(),
            complete: true, sources: [], sessions: [{
                id: 'finished-writer', provider: 'office', cwd: f.job.worktree, title: f.job.key,
                branch: f.job.branch, status: 'active', source: 'fixture', project: f.store.project.id,
                ticket: f.job.key, requestId: f.job.id,
            }],
        };
        vi.spyOn(bridge, 'refresh').mockResolvedValue(bridge.current);
        f.delivery.sessionBridge = f.office.sessionBridge = bridge;
        await f.schedule();
        expect(f.job.stoppedCard?.phase).toBe('pending');
        await run(f.delivery, () => {
            if (subject === 'another owner') bridge.current.sessions[0].requestId = 'other-delivery';
        }, subject === 'own writer via handler' ? undefined : f.office);
        const held = subject === 'another owner';
        expect(f.store.state.events.some(event => event.kind === 'checkout-held')).toBe(held);
        expect(f.state.mutations.filter(m => m.method === 'GRAPHQL')).toHaveLength(held ? 0 : 1);
        expect(f.state.comments).toHaveLength(held ? 0 : 1);
    });

test.each([true, false])('a card return is queued only if the job survives its checkout read (cancelled: %s)', async cancelled => {
    const f = stopped();
    await f.schedule();
    await run(f.delivery);
    expect(f.job.stoppedCard?.phase).toBe('commented');
    const request = f.store.state.coordination!.requests![0];
    expect(request.status).toBe('completed');
    const cursor = admissionCursor(f.store.db), writes = structuredClone(f.state.mutations);
    f.job.status = 'queued';
    f.inventory.before = () => { if (cancelled) f.job.status = 'cancelled'; };

    await f.schedule();

    expect(request.status).toBe(cancelled ? 'completed' : 'queued');
    expect(f.store.state.coordination!.requests).toEqual([request]);
    expect(admissionCursor(f.store.db)).toEqual(cursor);
    expect(f.state.mutations).toEqual(writes);
    if (!cancelled) {
        await run(f.delivery);
        expect(f.state.cards[0].status).toBe('review');
    }
});

test('a dispatched comment missing on GitHub waits before another check and never posts twice', async () => {
    const f = stopped();
    await f.schedule();
    f.state.loseResponse = (_, args) => args.includes('POST');
    await expect(run(f.delivery)).rejects.toThrow();
    f.state.loseResponse = () => false;
    const id = 'harness:' + f.job.id + ':stopped-card:' + f.job.stoppedCard!.id + ':comment';
    const writes = structuredClone(f.state.mutations);
    expect(f.state.comments).toHaveLength(1);
    f.state.comments.length = 0;
    await f.schedule();
    await run(f.delivery, undefined, f.office);
    const request = () => f.store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card')!;
    expect(request()).toMatchObject({ status: 'blocked', stop: { kind: 'uncertain-effect' } });
    expect(request().detail).toContain(f.issueUrl);
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    expect(f.job.stoppedCard?.phase).toBe('moved');
    await f.schedule();
    expect(request().status).toBe('blocked');
    expect(f.state.mutations).toEqual(writes);
    expect(f.state.comments).toHaveLength(0);
});

test.each(['block', 'historical comment', 'comment with a mismatched receipt', 'comment with a mismatched binding'])(
    'a lost response for a %s uses its original intent across restart without another write', async scenario => {
    const f = stopped();
    const operation = scenario === 'block' ? 'block' : 'comment';
    await f.schedule();
    f.state.loseResponse = (_, args) => operation === 'block' ? args[1] === 'graphql' : args.includes('POST');
    await expect(run(f.delivery)).rejects.toThrow();
    const id = 'harness:' + f.job.id + ':stopped-card:' + f.job.stoppedCard!.id + ':' + operation;
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    if (operation === 'comment') {
        const stoppedCard = { ...f.job.stoppedCard!, phase: 'commented', commentWithheld: true } as const;
        expect(() => settledOriginalBoard(f.store, { ...f.job, stoppedCard }, f.issueUrl))
            .toThrow('Missing settled board move and comment');
        const comment = f.state.comments[0];
        f.store.updateEffect<{ body: string }>(id, 'uncertain', note => {
            note.receipt = { id: comment.id, url: comment.html_url };
            if (scenario === 'historical comment') {
                comment.body = 'Original stop text from an older release.';
                note.payload = { body: comment.body };
            }
            if (scenario === 'comment with a mismatched receipt')
                note.receipt = { id: comment.id + 1, url: f.issueUrl + '#issuecomment-' + (comment.id + 1) };
            if (scenario === 'comment with a mismatched binding')
                note.expectedState = { key: 'stopped-card:another-episode:comment' };
        });
    }
    const uncertain = f.store.getEffect(id);
    f.state.loseResponse = () => false;
    const writes = structuredClone(f.state.mutations);
    f.reserve();
    await f.schedule();
    const { store, delivery } = f.reopen();
    delivery.execute = f.execute;
    delivery.sessionBridge = f.bridge;
    expect(store.state.coordination!.requests![0].status).toBe('queued');
    expect(store.getEffect(id)).toEqual(uncertain);
    const job = delivery.jobs.find(row => row.id === f.job.id)!;
    if (scenario.startsWith('comment with a mismatched')) {
        await expect(run(delivery)).rejects.toThrow(scenario.endsWith('receipt')
            ? 'Stopped delivery comment needs reconciliation' : 'Stopped comment belongs to a different original');
        expect(store.getEffect(id)).toEqual(uncertain);
        expect(job.stoppedCard?.phase).toBe('moved');
    } else {
        await run(delivery);
        expect(store.getEffect(id)).toMatchObject({ status: 'verified', dispatchedAt: uncertain!.dispatchedAt, payload: uncertain!.payload });
    }
    for (let n = 0; n < 3; ++n) await scheduleStoppedCards(store, delivery);
    expect(f.state.mutations).toEqual(writes);
    if (operation === 'block') {
        expect(job.stoppedCard).toMatchObject({ phase: 'commented', commentWithheld: true });
        await expectGuardedReturn(delivery, f);
    } else if (scenario === 'historical comment') {
        expect(job.stoppedCard?.phase).toBe('commented');
        expect(store.getEffect(id)?.receipt).toEqual(uncertain!.receipt);
        f.inventory.refs.delete('codex/5-private-investigation');
        await scheduleStoppedCards(store, delivery);
        expect(store.state.coordination!.requests![0].status).toBe('completed');
        expect(f.state.mutations).toEqual(writes);
    }
    expect(f.state.comments).toHaveLength(operation === 'block' ? 0 : 1);
    expect(f.state.calls.some(c => /git (worktree remove|reset|branch -D)/.test(c))).toBe(false);
});
