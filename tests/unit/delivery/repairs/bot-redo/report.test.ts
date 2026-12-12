import { afterEach, expect, test } from 'vitest';
import { reportStop } from '../../../../../server/delivery/repairs/bot-redo/report';
import { historicalBlockDecision } from '../../../../../server/delivery/recovery/board-block-history';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { runStoppedCardRequest } from '../../../../../server/delivery/stopped-card/reconcile';
import { CARD_ACTION, scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { requeuePRReview } from '../../../../../server/scheduling/review-transitions';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import type { Store } from '../../../../../server/store/store';
import type { HarnessRequest } from '../../../../../src/shared';
import { fakeBotPR, H1 } from '../../support/fake-bot-pr';
import { cleanupFakes } from '../../support/fake-github';

afterEach(cleanupFakes);

type Fixture = ReturnType<typeof fakeBotPR>;

function controlClock(f: Fixture) {
    let now = Date.parse('2026-11-26T00:00:00Z');
    f.store.clock = { now: () => new Date(now), monotonic: () => now };
    return (minutes = 1) => { now += minutes * 60_000; };
}

/** A Pin Courier PR with no rebase control: its redo stops at once (`report.ts` UNAVAILABLE). */
async function stoppedRedo(onDisk = false) {
    const f = fakeBotPR('pin-courier', { body: 'Update vite without a rebase control.\n', onDisk });
    const advance = controlClock(f);
    await f.observe();
    await f.step();
    advance();
    await f.observe();
    expect(f.job.status).toBe('blocked');
    return { ...f, advance, redo: f.adoption.redos![0] };
}
const OTHER_CAUSE = 'Pin Courier PR #200 needs its producer for another reason.';

function admitCards(store: Store) {
    scheduleStoppedCards(store);
    return store.state.coordination!.requests!.filter(request => request.action === CARD_ACTION);
}

async function releaseCard({ store, delivery, job, state }: Pick<Fixture, 'store' | 'delivery' | 'job' | 'state'>,
    request: HarnessRequest) {
    expect(request).toBeDefined();
    // An issue card already in Block is released without claiming or changing its lane.
    state.cards[0].status = 'block';
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id },
        'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => runStoppedCardRequest(delivery, request));
        request.status = 'completed';
    } finally {
        store.finishClaim(claim.id, 'completed');
    }
    expect(job.stoppedCard?.phase).toBe('released');
    expect(store.state.coordination!.requests!.some(row => row.key === job.key && ['queued', 'working'].includes(row.status))).toBe(false);
}

test('a temporary PR read failure preserves the same stopped card across recovery and restart', async () => {
    const f = fakeBotPR('dependabot', { onDisk: true });
    const advance = controlClock(f);
    await f.observe();
    await f.step();
    advance(25 * 60);
    await f.observe();
    const [request] = admitCards(f.store);
    const initial = stoppedAt(f.job), timestamp = f.job.stop!.at, reason = f.job.detail;
    await releaseCard(f, request);

    advance();
    f.state.fail = (_program, args) => args[1]?.endsWith('/pulls/200') ? 'gh: Service unavailable (HTTP 503)' : false;
    await f.observe();
    expect(f.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('PR observation unavailable') });
    expect(stoppedAt(f.job)).toBe(initial);
    expect(admitCards(f.store)).toHaveLength(1);
    f.store.save();
    const clock = f.store.clock;
    const { store, delivery } = f.reopen();
    store.clock = clock;
    const job = delivery.jobs[0];

    advance();
    f.state.fail = () => false;
    await delivery.observe();
    expect(job.detail).toBe(reason);
    expect(job.stop?.at).toBe(timestamp);
    expect(stoppedAt(job)).toBe(initial);
    expect(admitCards(store).map(row => row.id)).toEqual([request.id]);
});

test.each(['current', 'historical', 'drifted historical'] as const)(
    'polling a %s bot stop after card release and restart preserves the recorded timestamp',
    async version => {
        const f = await stoppedRedo(true);
        if (version !== 'current') delete f.job.stop!.botRedo;
        const [first] = admitCards(f.store);
        await releaseCard(f, first);
        if (version === 'drifted historical') {
            f.advance();
            f.job.stop!.at = f.store.clock.now().toISOString();
        }
        const initial = stoppedAt(f.job), timestamp = f.job.stop!.at;
        f.store.save();
        const clock = f.store.clock;
        const { store, delivery } = f.reopen();
        store.clock = clock;
        const job = delivery.jobs[0];

        f.advance();
        await delivery.observe();
        const requests = admitCards(store);
        const count = version === 'drifted historical' ? 2 : 1;
        expect(requests).toHaveLength(count);
        expect(job.stop?.at).toBe(timestamp);
        expect(stoppedAt(job)).toBe(initial);
        if (version !== 'current') {
            const { botRedo } = job.stop!;
            expect(botRedo).toMatchObject({ job: job.id, head: H1, redoHead: H1, cause: job.detail });
            expect(botRedo?.episode).toBeUndefined();
        }
        if (version === 'drifted historical') {
            expect(requests[0].id).toBe(first.id);
            await releaseCard({ ...f, store, delivery, job }, requests[1]);
            f.advance();
            await delivery.observe();
            expect(stoppedAt(job)).toBe(initial);
            expect(admitCards(store)).toHaveLength(count);
        }
        expect(store.state.events.filter(event => event.kind === 'bot-redo-stopped')).toHaveLength(1);
    },
);

test('a changed cause in the same clock tick has a new card and the same observed time', async () => {
    const f = await stoppedRedo();
    const [first] = admitCards(f.store);
    const initial = stoppedAt(f.job);
    await releaseCard(f, first);
    await f.observe();
    expect(admitCards(f.store)).toHaveLength(1);

    reportStop(f.store, f.job, f.redo, OTHER_CAUSE);

    expect(f.job.detail).toBe(OTHER_CAUSE);
    expect(stoppedAt(f.job)).not.toBe(initial);
    expect(f.job.stop?.at).toBe(f.store.clock.now().toISOString());
    expect(admitCards(f.store)).toHaveLength(2);
    expect(f.store.state.events.filter(event => event.kind === 'bot-redo-stopped')).toHaveLength(2);
});

test('a changed cause at the same time as a historical stop gets a new persisted identity', async () => {
    const f = await stoppedRedo(true);
    delete f.job.stop!.botRedo;
    const [first] = admitCards(f.store);
    const initial = stoppedAt(f.job), clock = f.store.clock;
    await releaseCard(f, first);
    f.store.save();
    const { store, delivery } = f.reopen();
    store.clock = clock;
    const job = delivery.jobs[0];

    reportStop(store, job, store.state.coordination!.adoptions![0].redos![0], OTHER_CAUSE);
    store.save();

    expect(stoppedAt(job)).not.toBe(initial);
    expect(job.stop?.at).toBe(clock.now().toISOString());
    expect(admitCards(store)).toHaveLength(2);
    const episode = job.stop?.botRedo?.episode;
    expect(episode).toBeTruthy();
    expect(f.reopen().delivery.jobs[0].stop?.botRedo?.episode).toBe(episode);
});

test('a resumed Pin Courier stop has a new card and the same observed time', async () => {
    const f = fakeBotPR('pin-courier', { body: 'Update vite without a rebase control.\n' });
    controlClock(f);
    await f.observe();
    await f.step();
    const [first] = admitCards(f.store);
    const initial = stoppedAt(f.job), reason = f.job.detail;
    await releaseCard(f, first);

    requeuePRReview(f.store, f.job);
    await f.step();

    expect(f.job).toMatchObject({ status: 'blocked', detail: reason });
    expect(stoppedAt(f.job)).not.toBe(initial);
    expect(f.job.stop?.at).toBe(f.store.clock.now().toISOString());
    const resumed = stoppedAt(f.job);
    await f.observe();
    const requests = admitCards(f.store);
    expect(requests).toHaveLength(2);
    expect(stoppedAt(f.job)).toBe(resumed);
    await releaseCard(f, requests[1]);
    expect(f.store.state.events.filter(event => event.kind === 'bot-redo-stopped')).toHaveLength(1);
});

test('a retained stop cannot be continued by a job that left Blocked', async () => {
    const f = await stoppedRedo();
    const initial = stoppedAt(f.job);
    f.job.status = 'working';

    reportStop(f.store, f.job, f.redo, f.job.detail);

    expect(stoppedAt(f.job)).not.toBe(initial);
    expect(f.job.stop?.at).toBe(f.store.clock.now().toISOString());
});

test.each(['job', 'redo'] as const)('a different full %s head with the same prefix has its own bot stop', async changed => {
    const f = await stoppedRedo();
    const [first] = admitCards(f.store);
    const id = f.job.stop?.botRedo?.episode;
    expect(id).toBeTruthy();
    await releaseCard(f, first);
    const head = H1.slice(0, 7) + '2'.repeat(33);
    if (changed === 'job') f.job.head = head;
    const redo = changed === 'redo' ? { ...f.redo, sha: head } : f.redo;

    reportStop(f.store, f.job, redo, f.job.detail);

    expect(f.job.stop?.botRedo).toMatchObject({ head: f.job.head, redoHead: redo.sha });
    expect(f.job.stop?.botRedo?.episode).not.toBe(id);
    expect(f.job.stop?.at).toBe(f.store.clock.now().toISOString());
    expect(admitCards(f.store)).toHaveLength(2);
});

test('an update-base card keeps the exact key read by historical ownership recovery', async () => {
    const f = await stoppedRedo();
    admitCards(f.store);
    const reason = 'Error: Complete fresh clear original-issue ownership is required';
    const at = f.job.stop!.at;
    const key = JSON.stringify(['update-base', H1, at]);
    f.job.stage = 'update-base';
    Object.assign(f.job.stoppedCard!, { stage: 'update-base', reason, stop: key });

    expect(stoppedAt(f.job)).toBe(key);
    expect(historicalBlockDecision(f.job)).toEqual({ stop: { kind: 'unclassified', at }, detail: reason });
});
