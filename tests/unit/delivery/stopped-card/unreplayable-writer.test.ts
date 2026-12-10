import { afterEach, expect, test } from 'vitest';
import { writerRestartPending } from '../../../../server/delivery/attempts/restart-writer';
import { stoppedCardEligible } from '../../../../server/delivery/stopped-card/eligible';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { HANDLER_RULES } from '../../../../server/incidents/repair/route-head';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { markAwaitingRepair, unmark } from '../../incidents/repair/mark-fixture';
import { refusedWriter } from '../attempts/quota/refused-writer';
import { cleanupFakes } from '../support/fake-github';
import type { HarnessRequest } from '../../../../src/shared';

afterEach(cleanupFakes);

const HOUR = 60 * 60 * 1000, gone = () => false;

type Run = 'unsafe' | 'safe' | 'codex' | 'plain';
/**
 * A stopped implement run, its card in progress, stopped `ago` ms before now: a Claude run refused by
 * a usage limit whose refusal is replay-safe (`safe`) or not (`unsafe`), a Codex quota-fallback
 * writer (`codex`), or an ordinary Claude writer the quota guard does not cover (`plain`).
 */
function refused(replaySafe: boolean | Run, ago = 60_000) {
    const kind: Run = typeof replaySafe === 'boolean' ? replaySafe ? 'safe' : 'unsafe' : replaySafe;
    const x = refusedWriter();
    x.work.quotaRefusal!.replaySafe = kind === 'safe';
    if (kind === 'codex') { delete x.work.quotaRefusal; x.work.quotaWriter = true; x.work.provider = 'codex'; x.work.sessionId = ''; }
    if (kind === 'plain') delete x.work.quotaRefusal;
    const ended = x.f.store.clock.now().getTime() - ago;
    x.work.startedAt = new Date(ended - 60_000).toISOString(); x.work.endedAt = new Date(ended).toISOString();
    if (x.work.quotaRefusal) x.work.quotaRefusal.at = x.work.endedAt;
    x.f.state.cards[0].status = 'progress';
    return x;
}

const cardRequests = (x: ReturnType<typeof refused>) => (x.f.store.state.coordination!.requests ?? []).filter(r => r.action === 'reconcile-stopped-card');

async function run(x: ReturnType<typeof refused>, request: HarnessRequest) {
    const { store } = x.f;
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    try {
        await withAssignment(claim, 'delivery', () => runStoppedCardRequest(x.f.delivery, request));
        request.status = 'completed';
    } finally { store.finishClaim(claim.id, 'completed'); store.save(); }
}

test.each([
    ['a refusal that cannot be replayed', 'unsafe', 'inside', 60_000], ['a refusal that cannot be replayed', 'unsafe', 'after', 7 * HOUR],
    ['a Codex quota-fallback writer', 'codex', 'inside', 60_000], ['a Codex quota-fallback writer', 'codex', 'after', 7 * HOUR],
] as const)('%s (%s) is carded %s the six-hour window, and the claimed handler parks it once', async (_name, kind, _when, ago) => {
    const x = refused(kind, ago);
    // The timeless judgment repair-route admission reads is unchanged.
    expect(writerRestartPending(x.f.store, x.job, gone)).toBe(true);
    expect(HANDLER_RULES.writerRestartPending).toBe(writerRestartPending);
    expect(stoppedCardEligible(x.f.store, x.job)).toBe(true);
    scheduleStoppedCards(x.f.store);
    scheduleStoppedCards(x.f.store);
    expect(x.job.stoppedCard).toMatchObject({ phase: 'pending', stage: 'implement' });
    expect(cardRequests(x)).toEqual([expect.objectContaining({ key: x.job.key, status: 'queued', head: x.job.stoppedCard!.id })]);

    await run(x, cardRequests(x)[0]);
    expect(x.f.state.cards[0].status).toBe('block');
    expect(x.f.state.comments).toHaveLength(1);
    expect(x.job.stoppedCard!.phase).toBe('commented');
    expect(x.job).toMatchObject({ status: 'blocked', stage: 'implement', stop: { kind: 'uncertain-effect' } });
    expect(x.job.writerRestarts ?? []).toHaveLength(0);
});

test.each([
    ['a replay-safe refusal keeps its restart and adoption path', 'safe', 'inside', 60_000], ['a replay-safe refusal keeps its restart and adoption path', 'safe', 'after', 7 * HOUR],
    ['an ordinary writer keeps its restart test', 'plain', 'inside', 60_000], ['an ordinary writer keeps its restart test', 'plain', 'after', 7 * HOUR],
] as const)('%s (%s) %s the six-hour window: no card while that restart is pending', (_name, kind, _when, ago) => {
    const x = refused(kind, ago);
    expect(writerRestartPending(x.f.store, x.job, gone)).toBe(true);
    expect(stoppedCardEligible(x.f.store, x.job)).toBe(false);
    scheduleStoppedCards(x.f.store);
    expect(x.job.stoppedCard).toBeUndefined();
    expect(cardRequests(x)).toEqual([]);
});

test('a refusal that cannot be replayed is not carded while a repair wait holds it, and is once the wait ends', () => {
    const x = refused(false);
    // An `uncertain-effect` stop outranks a repair wait; an unclassified stop of the same run is one a wait can hold.
    x.job.stop = { kind: 'unclassified', at: x.job.stop!.at };
    const at = x.f.store.clock.now().toISOString();
    markAwaitingRepair(x.f.store.state, x.f.store.project.id, { kind: 'delivery', id: x.job.id }, 'implement', { since: at, progressAt: at });
    expect(stoppedCardEligible(x.f.store, x.job)).toBe(false);
    scheduleStoppedCards(x.f.store);
    expect(x.job.stoppedCard).toBeUndefined();
    expect(cardRequests(x)).toEqual([]);
    unmark(x.f.store.state);
    scheduleStoppedCards(x.f.store);
    expect(x.job.stoppedCard).toMatchObject({ phase: 'pending' });
    expect(cardRequests(x)).toHaveLength(1);
});

test('the claimed handler gives the same answer: a repair wait admitted after scheduling releases the card without a move or comment', async () => {
    const x = refused(false);
    x.job.stop = { kind: 'unclassified', at: x.job.stop!.at };
    scheduleStoppedCards(x.f.store);
    const [request] = cardRequests(x);
    const at = x.f.store.clock.now().toISOString();
    markAwaitingRepair(x.f.store.state, x.f.store.project.id, { kind: 'delivery', id: x.job.id }, 'implement', { since: at, progressAt: at });
    await run(x, request);
    expect(x.job.stoppedCard!.phase).toBe('released');
    expect(x.f.state.cards[0].status).toBe('progress');
    expect(x.f.state.comments).toEqual([]);
    expect(x.f.state.mutations).toEqual([]);
});
