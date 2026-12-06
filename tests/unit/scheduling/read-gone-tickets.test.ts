import { expect, test } from 'vitest';
import { GONE_READ_KEYS, GONE_READ_MS, readGoneTickets } from '../../../server/scheduling/assignment-poll';
import { projectById } from '../../../server/office/projects';

/** The part of a coordinator the read uses, with a recorded command runner. */
function coordinator(project: string, answer: () => string) {
    let now = Date.parse('2026-11-21T00:30:00Z');
    const calls: string[][] = [], events: string[] = [];
    const store: any = { project: projectById(project), clock: { now: () => new Date(now) }, emit: (_kind: string, message: string) => { events.push(message); } };
    const self = { store, execute: async (program: string, args: string[], options: any) => { calls.push([program, ...args, `readOnly=${options.readOnly}`]); return answer(); } };
    return { read: (keys: string[]) => readGoneTickets.call(self as any, keys), calls, events, store, advance: (ms: number) => { now += ms; } };
}
const issues = (...keys: string[]) => JSON.stringify({ ok: true, data: { issues: keys.map(key => ({ key })) } });

test('one read-only Jira search for exactly the asked-for tickets; only those it returns are confirmed', async () => {
    const c = coordinator('cec', () => issues('CEC-16', 'CEC-999'));
    expect([...await c.read(['CEC-16', 'CEC-19'])]).toEqual(['CEC-16']);
    expect(c.calls).toHaveLength(1);
    const [program, ...args] = c.calls[0];
    expect([program, args[0], args[1], args[2]]).toEqual(['twg', 'jira', 'workitem', 'query']);
    expect(args[args.indexOf('--jql') + 1]).toContain('key in (CEC-16, CEC-19) AND (resolution is not EMPTY OR assignee is EMPTY OR assignee != ');
    expect(args.at(-1)).toBe('readOnly=true');
    expect(c.events).toEqual([]);
});

test('the read is made at most once in ten minutes for a project', async () => {
    const c = coordinator('cec', () => issues());
    await c.read(['CEC-16']); await c.read(['CEC-16']);
    expect(c.calls).toHaveLength(1);
    c.advance(GONE_READ_MS);
    await c.read(['CEC-16']);
    expect(c.calls).toHaveLength(2);
});

test('a failed or unusable answer confirms nothing and is said once per distinct failure', async () => {
    for (const answer of [() => { throw new Error('twg exited 1'); }, () => 'not json', () => JSON.stringify({ ok: false, error: { message: 'bad key' } }), () => JSON.stringify({ ok: true, data: {} })]) {
        const c = coordinator('cec', answer as () => string);
        expect((await c.read(['CEC-16'])).size).toBe(0);
        c.advance(GONE_READ_MS);
        expect((await c.read(['CEC-16'])).size).toBe(0);
        expect(c.calls).toHaveLength(2);
        expect(c.events).toHaveLength(1);
        expect(c.events[0]).toContain('could not be checked against Jira, so none was closed');
    }
});

test('nothing is read for a GitHub project or when there is nothing to ask', async () => {
    const github = coordinator('brain', () => issues('GH-1'));
    expect((await github.read(['GH-1'])).size).toBe(0);
    const empty = coordinator('cec', () => issues());
    expect((await empty.read([])).size).toBe(0);
    expect([github.calls.length, empty.calls.length]).toEqual([0, 0]);
});

test('a longer list is asked in turns, so tickets Jira keeps not confirming never stand in front of the rest', async () => {
    const keys = Array.from({ length: GONE_READ_KEYS + 1 }, (_, index) => `CEC-${index + 1}`), last = keys.at(-1)!;
    const c = coordinator('cec', () => issues(last));
    const asked = (call: string[]) => /key in \(([^)]*)\)/.exec(call[call.indexOf('--jql') + 1])![1].split(', ');
    // The first read takes the first ninety: the ticket Jira would confirm is not among them.
    expect((await c.read(keys)).size).toBe(0);
    expect(asked(c.calls[0])).toEqual(keys.slice(0, GONE_READ_KEYS));
    // Inside the bound nothing is sent; after it, the next turn reaches the last key.
    expect((await c.read(keys)).size).toBe(0);
    expect(c.calls).toHaveLength(1);
    c.advance(GONE_READ_MS);
    expect([...await c.read(keys)]).toEqual([last]);
    expect(c.calls).toHaveLength(2);
    expect(asked(c.calls[1])).toHaveLength(GONE_READ_KEYS);
    expect(asked(c.calls[1])[0]).toBe(last);
});

test('an answer that arrives after the owners changed is discarded, and the read still counts against the bound', async () => {
    let change = true;
    const c = coordinator('cec', () => {
        if (change) c.store.state.deliveryQueue.push({ triage: { assignee: 'another-owner' } });
        return issues('CEC-16');
    });
    c.store.state = { coordination: { triage: { enabled: true, assignee: 'first-owner' } }, deliveryQueue: [] };
    expect((await c.read(['CEC-16'])).size).toBe(0);
    change = false;
    expect((await c.read(['CEC-16'])).size).toBe(0);
    expect(c.calls).toHaveLength(1);
    c.advance(GONE_READ_MS);
    expect([...await c.read(['CEC-16'])]).toEqual(['CEC-16']);
    expect(c.calls).toHaveLength(2);
});
