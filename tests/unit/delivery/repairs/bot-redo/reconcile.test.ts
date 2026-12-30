import { pinReplacement } from '../../support/fake-pin-replacement';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { fakeBotPR, H1, H2, H3, type Bot } from '../../support/fake-bot-pr';
import { MISSING_NATIVE_LINK } from '../../../../../server/delivery/repairs/bot-redo/link-wait';
import { redoBase } from '../../../../../server/delivery/repairs/bot-redo/ledger';

afterEach(cleanupFakes);

type Fixture = ReturnType<typeof fakeBotPR>;
const HOUR = 3_600_000;
function clock(f: Fixture) {
    let at = Date.parse('2026-11-26T00:00:00Z');
    f.store.clock = { now: () => new Date(at), monotonic: () => at };
    return (hours: number) => { at += hours * HOUR; };
}
const stops = (f: Fixture) => f.store.state.events.filter(e => e.kind === 'bot-redo-stopped').length;

test.each([
    [false, H2], [true, H2], [false, H3], [true, H3],
])('a link lost during replacement qualification records the stop (prior wait=%s, head=%s)', async (hadWait, head) => {
    const f = await pinReplacement();
    if (hadWait) {
        await f.observe();
        f.advance(130);
        await f.poll();
        expect(f.redo.linkWait?.restored).toBe(true);
        f.advance(50);
    } else {
        f.state.nativeLinks[200] = true;
    }
    const original = structuredClone(f.redo.linkWait), writes = structuredClone(f.state.mutations);
    let readCommits = false;
    f.state.fail = (_, args) => {
        if (args[1]?.endsWith('/pulls/200/commits?per_page=100')) readCommits = true;
        if (readCommits && args[1]?.endsWith('/pulls/200')) {
            readCommits = false;
            if (head === H3) f.publish(H3, { checks: 'pass' });
            f.state.nativeLinks[200] = false;
        }
        return false;
    };
    await f.observe();
    expect(f.pr.head.sha).toBe(head);
    expect(f.state.nativeLinks[200]).toBe(false);
    expect(f.job).toMatchObject({ status: 'blocked', head: H1, stage: 'merge', detail: MISSING_NATIVE_LINK });
    expect(f.redo.settled).toBeUndefined();
    expect(f.redo.linkWait?.restored).toBeUndefined();
    if (hadWait) {
        expect(f.redo.linkWait).toMatchObject({
            replacement: H2, firstSeenAt: original!.firstSeenAt, deadline: original!.deadline,
            ...(head === H3 ? { conflict: true } : {}),
        });
    } else {
        const now = f.store.clock.now();
        expect(f.redo.linkWait).toMatchObject({
            replacement: head, firstSeenAt: now.toISOString(), deadline: new Date(now.getTime() + 180_000).toISOString(),
        });
    }
    scheduleStoppedCards(f.store);
    const actions = currentOutbox(f.store).filter(a => a.status === 'open' && a.ticket === f.job.key);
    expect(actions.map(a => a.id)).toEqual(hadWait ? ['ticket-job:' + f.job.id] : []);
    expect(f.job.stoppedCard?.phase).toBe(hadWait ? 'pending' : undefined);
    expect(f.state.mutations).toEqual(writes);
});

test.each<[Bot, number]>([['dependabot', 24], ['pin-courier', 13]])('%s: a verified request with no result is reported once after %i hours, then observation continues', async (bot, hours) => {
    const f = fakeBotPR(bot), advance = clock(f);
    await f.observe(); await f.step();
    advance(hours - 0.5); await f.observe();
    expect(f.job.status).toBe('watching');
    expect(stops(f)).toBe(0);
    advance(1); await f.observe(); await f.observe(); await f.observe();
    expect(f.job.status).toBe('blocked');
    expect(stops(f)).toBe(1);
    // A late, qualified head still settles the redo and goes on to merge.
    f.publish(H2, { checks: 'pass' });
    await f.observe();
    expect(f.adoption.redos![0].settled?.replacement).toBe(H2);
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
});

test.each([
    ['another account', { login: 'someone', id: 1 }],
    ['another conversation', null],
])('a rebase comment by %s does not verify the request', async (_kind, user) => {
    const f = fakeBotPR('dependabot');
    await f.observe();
    f.state.loseResponse = () => false;
    const read = (args: string[]) => args.some(a => /issues\/comments\/\d+$/.test(a));
    f.state.fail = (_p, args) => {
        if (read(args)) { const c = f.state.comments.at(-1); if (user) c.user = user; else c.issue_url = c.issue_url.replace('/200', '/201'); }
        return false;
    };
    await f.step();
    expect(f.store.getEffect(redoBase(f.store, 200, H1))?.status).toBe('uncertain');
});

test('a Dependabot PR closed by Dependabot after its rebase request is one closure stop with no further write', async () => {
    const f = fakeBotPR('dependabot');
    await f.observe(); await f.step();
    const before = f.writes().length;
    Object.assign(f.pr, { state: 'closed', closed_at: '2026-11-26T01:00:00Z' });
    f.state.events[200] = [{ event: 'closed', created_at: f.pr.closed_at, actor: { login: 'dependabot[bot]', type: 'Bot' } }];
    await f.observe(); await f.observe();
    expect(f.adoption.redos![0].closed).toMatchObject({ closer: 'dependabot[bot]', attributed: true, head: H1, closedAt: '2026-11-26T01:00:00Z' });
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('closed without merge by dependabot[bot]');
    expect(stops(f)).toBe(1);
    expect(f.state.calls.filter(c => c.includes('/issues/200/events'))).toHaveLength(1);
    expect(f.writes()).toHaveLength(before);
    expect(f.store.getEffect(redoBase(f.store, 200, H1))?.status).toBe('verified');
});

test.each(['matching human event', 'older event only', 'event read denied', 'ambiguous events'])('closing a reopened PR records both closures once with %s', async evidence => {
    const f = fakeBotPR('dependabot'), advance = clock(f);
    await f.observe(); await f.step();
    const firstClosedAt = '2026-11-26T01:00:00Z', secondClosedAt = '2026-11-26T03:00:00Z';
    advance(1);
    Object.assign(f.pr, { state: 'closed', closed_at: firstClosedAt });
    const earlier = { event: 'closed', created_at: firstClosedAt, actor: { login: 'dependabot[bot]', type: 'Bot' } };
    f.state.events[200] = [earlier];
    await f.observe(); await f.observe();
    expect(stops(f)).toBe(1);
    advance(1);
    Object.assign(f.pr, { state: 'open', closed_at: null });
    f.publish(H2, { mergeable: false });
    await f.observe();
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    await f.step();
    advance(1);
    const writes = f.writes().length;
    Object.assign(f.pr, { state: 'closed', closed_at: secondClosedAt });
    const human = { event: 'closed', created_at: secondClosedAt, actor: { login: 'JFusco', type: 'User' } };
    if (evidence === 'matching human event' || evidence === 'ambiguous events') f.state.events[200].push(human);
    if (evidence === 'ambiguous events') f.state.events[200].push({ ...earlier, created_at: secondClosedAt });
    if (evidence === 'event read denied') f.state.fail = (_p, args) => args.some(a => a.includes('/issues/200/events')) ? 'HTTP 403: Resource not accessible' : false;
    await f.observe(); await f.observe();
    expect(f.adoption.redos!.map(redo => redo.closed)).toEqual([
        expect.objectContaining({ head: H1, closedAt: firstClosedAt, attributed: true }),
        expect.objectContaining({ head: H2, closedAt: secondClosedAt, closer: evidence === 'matching human event' ? 'JFusco' : 'unknown', attributed: false }),
    ]);
    expect(stops(f)).toBe(2);
    expect(f.state.calls.filter(c => c.includes('/issues/200/events'))).toHaveLength(2);
    expect(f.writes()).toHaveLength(writes);
});

test('a closer named only by text is not attributed to the bot', async () => {
    const f = fakeBotPR('dependabot');
    await f.observe(); await f.step();
    Object.assign(f.pr, { state: 'closed', closed_at: '2026-11-26T01:00:00Z' });
    f.state.events[200] = [{ event: 'closed', created_at: f.pr.closed_at, actor: { login: 'dependabot[bot]', type: 'User' } }];
    await f.observe();
    expect(f.adoption.redos![0].closed?.attributed).toBe(false);
    expect(f.job.detail).not.toContain('by dependabot[bot]');
});

test.each([false, true])('adoption repairs a textual-only link after 130 seconds and settlement retires escalation (replacement check fails=%s)', async failChecks => {
    const f = await pinReplacement();
    await f.observe();
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked', detail: 'Error: PR is not natively linked to this exact project issue' });
    expect(f.adoption.redos![0].settled).toBeUndefined();
    expect(f.redo.linkWait).toMatchObject({ job: f.job.id, adoption: f.adoption.id, pr: 200, issue: 5, effect: f.redo.effectId,
        branch: f.job.branch, sha: H1, replacement: H2, firstSeenAt: '2026-11-26T00:00:00.000Z', deadline: '2026-11-26T00:03:00.000Z' });
    const writes = structuredClone(f.state.mutations);
    for (const seconds of [10, 120]) {
        f.advance(seconds);
        await f.observe();
        scheduleStoppedCards(f.store);
        expect(f.job.stoppedCard).toBeUndefined();
        expect(currentOutbox(f.store).filter(a => a.ticket === f.job.key && a.status === 'open')).toEqual([]);
        expect(f.state.mutations).toEqual(writes);
        expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked', head: H1 });
    }
    await f.poll();
    expect(f.adoption.relinkError).toBeUndefined();
    expect(f.pr.body.startsWith('Closes #5')).toBe(true);
    expect(f.job.status).toBe('blocked');
    const samples: { phase: string; savedOpen: boolean; currentOpen: boolean; card: string | undefined }[] = [];
    const open = (items: ReturnType<typeof currentOutbox>) => items.some(a => a.id === 'ticket-job:' + f.job.id && a.status === 'open');
    const capture = (phase: string) => {
        const savedOpen = open(f.store.state.outbox), currentOpen = open(currentOutbox(f.store));
        scheduleStoppedCards(f.store);
        samples.push({ phase, savedOpen, currentOpen, card: f.job.stoppedCard?.id });
    };
    f.store.listeners.add(event => { if (event.kind === 'bot-redo-settled') capture('settled'); });
    f.state.fail = (_, args) => {
        if (!f.redo.settled || !args[1]?.includes(`/commits/${H2}/check-runs`)) return false;
        capture('checks');
        return failChecks ? 'Replacement checks unavailable' : false;
    };
    await f.observe();
    expect(samples.map(sample => sample.phase)).toEqual(['settled', 'checks']);
    for (const sample of samples) expect(sample).toMatchObject({ savedOpen: false, currentOpen: false, card: undefined });
    expect(f.adoption.redos![0].settled?.replacement).toBe(H2);
    if (failChecks) {
        expect(f.job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('Replacement checks unavailable') });
        expect(open(currentOutbox(f.store))).toBe(true);
        f.state.fail = () => false;
        await f.observe();
    }
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    expect(f.redo.linkWait).toBeUndefined();
    Object.assign(f.job, { stage: 'validate', status: 'blocked', detail: 'QA failed on the replacement' });
    scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard?.stage).toBe('validate');
    expect(currentOutbox(f.store).find(a => a.id === 'ticket-job:' + f.job.id)?.detail).toContain('QA failed');
});
