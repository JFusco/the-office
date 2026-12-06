import { expect, test, vi } from 'vitest';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { Engine } from '../../../../server/scheduling/engine';
import { GONE_READ_MS } from '../../../../server/scheduling/assignment-poll';
import { MISSING_INTAKE } from '../../../../server/jira-azure/reconcile-mailbox';
import { stoppedPilot } from './fixture';

/** A poll of a Jira project whose assignment read lists `listed` and whose confirming read answers `gone`. */
function polled(listed: string[], gone: () => string[], listing?: (x: ReturnType<typeof stoppedPilot>, issues: object[]) => object) {
    const x = stoppedPilot();
    const issue = (key: string) => ({ key, summary: 'Synthetic', url: '', assignee: { accountId: x.t.assignee }, status: { name: 'In Progress', id: '3' }, issuetype: { name: 'Bug', subtask: false }, updated: '' });
    const execute = vi.fn(async (_program: string, args: string[]) => {
        const jql = args[args.indexOf('--jql') + 1] || '';
        if (jql.includes('key in (')) return JSON.stringify({ ok: true, data: { issues: gone().map(key => ({ key })) } });
        return JSON.stringify(listing ? listing(x, listed.map(issue)) : { ok: true, data: { issues: listed.map(issue) } });
    });
    const coordinator = new Coordinator(x.store, new Engine(x.store), execute as any);
    coordinator.state.enabled = true;
    coordinator.state.listener.reviews.push({ id: 'review-1', key: x.t.key, summary: x.t.summary, url: '', queuedAt: '2026-10-31T18:40:00Z', startedAt: '2026-10-31T18:41:00Z', endedAt: '2026-10-31T18:45:00Z', status: 'owned', workRequested: 'automatic', detail: 'Accepted', owner: 'Morgan' } as any);
    const confirming = () => execute.mock.calls.filter(([, args]) => String(args[args.indexOf('--jql') + 1]).includes('key in ('));
    return { ...x, coordinator, execute, confirming, review: coordinator.state.listener.reviews[0] };
}

test('a poll releases a pilot with nothing of its own once Jira confirms its ticket was taken back, and closes its review', async () => {
    let gone: string[] = [];
    const x = polled(['CEC-901'], () => gone);
    // Unlisted but not confirmed: one read-only question about exactly this ticket, and nothing changes.
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(1);
    const [, args, options] = x.confirming()[0] as unknown as [string, string[], { readOnly: boolean }];
    expect(args[args.indexOf('--jql') + 1]).toContain(`key in (${x.t.key}) AND (resolution is not EMPTY OR assignee is EMPTY OR assignee != `);
    expect(options.readOnly).toBe(true);
    expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
    expect(x.review.status).toBe('owned');
    // The confirming read is bounded: the next poll inside ten minutes asks nothing.
    gone = [x.t.key];
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(1);
    expect(x.t.pilot).toBe(true);
    x.clock.advance(GONE_READ_MS);
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(2);
    expect(x.t).toMatchObject({ pilot: false, stage: 'mailbox', activity: 'idle', blocker: MISSING_INTAKE, runId: '' });
    expect(x.review.status).toBe('cancelled');
    expect(x.store.state.events.filter(event => /was released at understand/.test(event.message))).toHaveLength(1);
    // Every command of the three polls was a read.
    expect(x.execute.mock.calls.every(([program, args]) => program === 'twg' && ['query', 'get'].includes(args[2]))).toBe(true);
    // Released, it is asked about no more.
    x.clock.advance(GONE_READ_MS);
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(2);
});

test('a pilot the assignment read still lists is not asked about', async () => {
    const x = polled(['CEC-900'], () => ['CEC-900']);
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toEqual([]);
    expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
});

test('an empty assignment read releases only what Jira confirms', async () => {
    const x = polled([], () => ['CEC-900']);
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(1);
    expect(x.t).toMatchObject({ pilot: false, stage: 'mailbox', activity: 'idle' });
    expect(x.review.status).toBe('cancelled');
});

test('legacy pickup queues a fresh ownership review before it replaces the released pilot’s delivery request', async () => {
    const listed: string[] = [];
    const x = polled(listed, () => ['CEC-900'], (_x, issues) => ({
        ok: true, data: { issues: issues.map(issue => ({ ...issue, status: { name: 'To Do', id: '1' } })) },
    }));
    x.coordinator.state.pickup = { enabled: true, status: 'To Do' };
    await x.coordinator.poll(x.clock.now());
    expect(x.t.pilot).toBe(false);
    expect(x.review.status).toBe('cancelled');

    listed.push(x.t.key);
    x.clock.advance(GONE_READ_MS);
    await x.coordinator.poll(x.clock.now());
    const fresh = x.coordinator.state.listener.reviews.at(-1)!;
    expect(fresh).toMatchObject({ key: x.t.key, status: 'queued', workRequested: 'automatic' });
    expect(fresh.id).not.toBe(x.review.id);
    expect(x.store.state.deliveryQueue).toMatchObject([{ id: 'request-0', status: 'completed' }]);
});

test('an assignment read that says it is incomplete releases nothing', async () => {
    for (const incomplete of [(issues: object[]) => ({ ok: true, data: { issues }, pageInfo: { hasNextPage: true } }), (issues: object[]) => ({ ok: true, data: { issues, pageInfo: { hasNextPage: true } } }), (issues: object[]) => ({ ok: true, data: { issues, total: issues.length + 1 } })]) {
        let complete = false;
        const x = polled(['CEC-901'], () => ['CEC-900'], (_x, issues) => complete ? { ok: true, data: { issues, total: issues.length } } : incomplete(issues));
        await x.coordinator.poll(x.clock.now());
        expect(x.confirming()).toEqual([]);
        expect(x.coordinator.state.listener.error).toBeTruthy();
        expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
        // The same pilot is released once the read is complete and Jira confirms.
        complete = true;
        await x.coordinator.poll(x.clock.now());
        expect(x.t).toMatchObject({ pilot: false, stage: 'mailbox', activity: 'idle' });
    }
});

test('a ticket that changes while the assignments are read is left for a later poll', async () => {
    let change = true;
    const x = polled(['CEC-901'], () => ['CEC-900'], (x, issues) => {
        if (change) x.t.updated = '2026-10-31T19:59:59Z';
        return { ok: true, data: { issues } };
    });
    await x.coordinator.poll(x.clock.now());
    expect(x.confirming()).toHaveLength(1);
    expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
    expect(x.store.state.events.filter(event => /was released at understand/.test(event.message))).toEqual([]);
    change = false;
    x.clock.advance(GONE_READ_MS);
    await x.coordinator.poll(x.clock.now());
    expect(x.t).toMatchObject({ pilot: false, stage: 'mailbox', activity: 'idle' });
});
