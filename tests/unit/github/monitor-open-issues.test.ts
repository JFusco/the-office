import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { GitHubMonitor } from '../../../server/github/github';
import { ROOT_QUERY, ROOT_WITH_ISSUES_QUERY } from '../../../server/github/pr-observation-query';
import { Engine } from '../../../server/scheduling/engine';
import { generatedPR, graphqlPulls, included, isInventoryQuery, REPOSITORY, type Answer, type GraphqlPR } from './support/pull-fixtures';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));

const origin = { project: 'brain', repository: REPOSITORY };
const failedRead = { status: 'blocked', failureOrigin: origin, directFailure: { ...origin, id: expect.stringMatching(/^[a-f0-9-]{36}$/) } };

/** An isolated store without a board, on the test's clock. */
function store() {
    const root = mkdtempSync(join(tmpdir(), 'office-monitor-issues-'));
    const value = new Store(':memory:', { ...projectById('brain'), githubProject: undefined }, root, { now: () => new Date(), monotonic: () => 0 });
    cleanup.push(() => { value.close(); rmSync(root, { recursive: true, force: true }); });
    return value;
}
/** Only `Date` is controlled, so both paths of a round observe at the same time and a round is later than the last. */
function clock() {
    vi.useFakeTimers({ toFake: ['Date'] });
    cleanup.push(vi.useRealTimers);
    return (iso: string) => { vi.setSystemTime(new Date(iso)); };
}

/** An open issue, as neither API sends it. */
type Issue = { number: number; title: string; updatedAt: string };
const issueUrl = (number: number) => `https://github.com/${REPOSITORY}/issues/${number}`;
/** The REST row for an issue, with fields the monitor never reads. */
const restIssue = (issue: Issue, state = 'open') => ({ id: 9000 + issue.number, number: issue.number, title: issue.title, state, html_url: issueUrl(issue.number), updated_at: issue.updatedAt, user: { login: 'someone' }, comments: 2 });
/** REST lists open PRs among the issues. */
const restPull = (number: number) => ({ id: 9000 + number, number, title: `PR ${number}`, state: 'open', html_url: `https://github.com/${REPOSITORY}/pull/${number}`, updated_at: '2026-11-26T11:00:00Z',
    pull_request: { url: `https://api.github.com/repos/${REPOSITORY}/pulls/${number}` } });
/** The REST list as `--paginate --slurp` prints it: two pages, a PR row among the issues. */
const restPages = (open: Issue[]) => [[restPull(90), ...open.slice(0, 2).map(issue => restIssue(issue))], open.slice(2).map(issue => restIssue(issue))];
/** The GraphQL node for the same issue. */
const node = (issue: Issue) => ({ id: `I_${issue.number}`, number: issue.number, title: issue.title, url: issueUrl(issue.number), state: 'OPEN', updatedAt: issue.updatedAt });
/** A complete first-page issue connection. */
const complete = (open: Issue[]) => ({ totalCount: open.length, pageInfo: { hasNextPage: false, endCursor: null }, nodes: open.map(node) });

const LIST = 'issues?state=open&per_page=100 --paginate --slurp', RUNS = 'actions/runs?per_page=100';
const UNTIL = '2026-11-26T13:30:00.000Z';

/** What GitHub holds: the open issues newest first, each issue's own read by number, and the open PRs. */
interface World {
    open: Issue[];
    byNumber: Record<number, unknown>;
    prs: GraphqlPR[];
    /** The issue connection the first inventory page carries; none when absent. */
    page?: (open: Issue[]) => unknown;
    answer?: Answer;
    /** Asked before a call is answered: it may wait, or throw to fail the call. */
    before?: (call: string) => void | Promise<void>;
    held?: boolean;
}
/** The real monitor over a simulated `gh`; every call is recorded in dispatch order, inventory pages with the query they sent. */
function office(world: World, s = store()) {
    const pulls = graphqlPulls(() => world.prs, { answer: (kind, body, variables) => world.answer ? world.answer(kind, body, variables) : body, issues: () => world.page?.(world.open) });
    const calls: string[] = [], queries: string[] = [];
    const execute = async (program: string, args: string[], options: any) => {
        expect(program).toBe('gh'); expect(options?.readOnly).toBe(true);
        if (isInventoryQuery(options)) {
            calls.push('inventory'); queries.push(JSON.parse(options.input).query);
            await world.before?.('inventory');
            return included(pulls.respond(options.input));
        }
        const call = [args[1].replace(`repos/${REPOSITORY}/`, ''), ...args.slice(2)].join(' ');
        calls.push(call);
        await world.before?.(call);
        if (call === LIST) return JSON.stringify(restPages(world.open));
        if (call === RUNS) return JSON.stringify({ workflow_runs: [] });
        if (call.startsWith('actions/workflows?')) return JSON.stringify({ workflows: [] });
        const one = world.byNumber[Number(call.match(/^issues\/(\d+)$/)?.[1])];
        if (!one) throw new Error(`unexpected gh ${args.join(' ')}`);
        return JSON.stringify(one);
    };
    const quota = { hold: () => world.held ? { until: UNTIL } : undefined };
    return { store: s, calls, queries, execute, monitor: new GitHubMonitor(s, execute as any, quota),
        lists: () => calls.filter(call => call.startsWith('issues?')), single: () => calls.filter(call => /^issues\/\d+$/.test(call)) };
}
const published = (s: Store) => structuredClone({ github: s.state.github, tickets: s.state.tickets });
const rows = (s: Store) => s.state.github!.issues.map(issue => [issue.number, issue.title, issue.state]);
const ticket = (s: Store, number: number) => s.state.tickets.find(t => t.key === `GH-${number}`);
/** Lets every answered call be taken up by the monitor. Timers are real; only `Date` is controlled. */
const settle = async () => { for (let i = 0; i < 5; i++) await new Promise(resolve => setTimeout(resolve, 0)); };
const latch = () => { let open!: () => void; const wait = new Promise<void>(resolve => { open = resolve; }); return { wait, open }; };

const THIRD = { number: 3, title: 'Third', updatedAt: '2026-11-26T12:03:00Z' }, SECOND = { number: 2, title: 'Second', updatedAt: '2026-11-26T12:02:00Z' }, FIRST = { number: 1, title: 'First', updatedAt: '2026-11-26T12:01:00Z' };
const world = (fields: Partial<World> = {}): World => ({ open: [THIRD, SECOND, FIRST], byNumber: {}, prs: [generatedPR(12)], ...fields });

test('complete first pages publish what the REST list publishes across a new issue, an edited title and a closure, and send no REST list', async () => {
    const time = clock(), withList = world({ page: complete }), withoutList = world();
    // The same provider read two ways: the list on the first inventory page, and no list there, so the REST list is read.
    const paged = office(withList), rest = office(withoutList);
    const share = (next: Partial<World>) => { Object.assign(withList, next); Object.assign(withoutList, next); };
    time('2026-11-26T12:10:00.000Z');
    await paged.monitor.poll(); await rest.monitor.poll();
    expect(paged.store.state.github).toMatchObject({ status: 'idle', error: '', observedAt: '2026-11-26T12:10:00.000Z' });
    expect(rows(paged.store)).toEqual([[3, 'Third', 'open'], [2, 'Second', 'open'], [1, 'First', 'open']]);
    expect(published(paged.store)).toEqual(published(rest.store));

    time('2026-11-26T12:20:00.000Z');
    const edited = { ...SECOND, title: 'Second, edited', updatedAt: '2026-11-26T12:15:00Z' };
    share({ open: [{ number: 4, title: 'Fourth', updatedAt: '2026-11-26T12:14:00Z' }, THIRD, edited],
        byNumber: { 1: restIssue({ ...FIRST, updatedAt: '2026-11-26T12:16:00Z' }, 'closed') } });
    await paged.monitor.poll(); await rest.monitor.poll();
    expect(rows(paged.store)).toEqual([[4, 'Fourth', 'open'], [3, 'Third', 'open'], [2, 'Second, edited', 'open'], [1, 'First', 'closed']]);
    expect(ticket(paged.store, 1)).toMatchObject({ status: 'closed', updated: '2026-11-26T12:16:00Z', observedAt: '2026-11-26T12:20:00.000Z' });
    expect(ticket(paged.store, 2)).toMatchObject({ summary: 'Second, edited', status: 'open', updated: '2026-11-26T12:15:00Z' });
    expect(ticket(paged.store, 4)).toMatchObject({ summary: 'Fourth', status: 'open', stage: 'mailbox' });
    expect(paged.store.state.github!.prs.map(pr => pr.number)).toEqual([12]);
    expect(published(paged.store)).toEqual(published(rest.store));
    // The issue that left the list is settled by its own read, once, on either path; only the REST path lists.
    expect(paged.single()).toEqual(['issues/1']);
    expect(rest.single()).toEqual(['issues/1']);
    expect(paged.lists()).toEqual([]);
    expect(rest.lists()).toEqual([LIST, LIST]);
    expect(paged.queries).toEqual([ROOT_WITH_ISSUES_QUERY, ROOT_WITH_ISSUES_QUERY]);
});

test('a complete empty list is published as no open issues, without a REST list', async () => {
    const x = office(world({ open: [], page: complete }));
    await x.monitor.poll();
    expect(x.store.state.github).toMatchObject({ status: 'idle', error: '', issues: [] });
    expect(x.store.state.tickets).toEqual([]);
    expect(x.calls).toEqual(['inventory', RUNS]);
});

test('an open issue a complete page omits keeps its row and ticket when its own read still says open', async () => {
    const w = world({ open: [SECOND, FIRST], page: complete }), x = office(w);
    await x.monitor.poll();
    w.open = [SECOND]; w.byNumber = { 1: restIssue({ ...FIRST, title: 'First, still open' }) };
    await x.monitor.poll();
    expect(rows(x.store)).toEqual([[2, 'Second', 'open'], [1, 'First, still open', 'open']]);
    expect(ticket(x.store, 1)).toMatchObject({ summary: 'First, still open', status: 'open' });
    expect(x.single()).toEqual(['issues/1']);
    expect(x.lists()).toEqual([]);
});

test('a failed read of the issue that left the list publishes nothing and keeps the prior rows and tickets', async () => {
    const time = clock(), w = world({ page: complete }), x = office(w);
    time('2026-11-26T12:10:00.000Z');
    await x.monitor.poll();
    const before = published(x.store);
    time('2026-11-26T12:20:00.000Z');
    w.open = [{ ...THIRD, title: 'Third, edited' }, SECOND];
    w.before = call => { if (call === 'issues/1') throw new Error('gh exited 1: issue read unavailable'); };
    await x.monitor.poll();
    expect(x.store.state.github).toEqual({ ...before.github, ...failedRead, error: 'Error: gh exited 1: issue read unavailable' });
    expect(x.store.state.tickets).toEqual(before.tickets);
    expect(x.lists()).toEqual([]);
});

const partial = (open: Issue[]) => ({ totalCount: open.length, pageInfo: { hasNextPage: true, endCursor: 'issue|2' }, nodes: [node({ ...open[0], title: 'Conflicting title' })] });

test.each(['inventory', RUNS])('a page that cannot prove its list is followed by one full REST list only after the %s read has also answered', async slow => {
    const gate = latch(), x = office(world({ page: partial, before: call => call === slow ? gate.wait : undefined }));
    const polling = x.monitor.poll();
    await settle();
    // Both reads are out and the other one has answered; the list waits for this one.
    expect(x.calls).toEqual(['inventory', RUNS]);
    gate.open();
    await polling;
    expect(x.calls).toEqual(['inventory', RUNS, LIST]);
    // The REST list's projection, PR row removed; nothing of the partial page.
    expect(x.store.state.github).toMatchObject({ status: 'idle', error: '' });
    expect(rows(x.store)).toEqual([[3, 'Third', 'open'], [2, 'Second', 'open'], [1, 'First', 'open']]);
    expect(x.store.state.github!.issues[0]).toEqual({ number: 3, key: 'GH-3', title: 'Third', state: 'open', url: issueUrl(3), updatedAt: THIRD.updatedAt });
    expect(JSON.stringify(published(x.store))).not.toContain('Conflicting title');
});

test.each([
    ['more open issues than one page holds', (open: Issue[]) => ({ ...complete(open), totalCount: 250, pageInfo: { hasNextPage: true, endCursor: 'issue|100' } })],
    ['no issue connection', undefined],
    ['a null issue connection', () => null],
    ['a node for another repository', (open: Issue[]) => { const page = complete(open); page.nodes[1].url = 'https://github.com/acme/other/issues/2'; return page; }],
])('%s on the first page falls back to the REST list', async (_name, page) => {
    const x = office(world({ page }));
    await x.monitor.poll();
    expect(x.calls).toEqual(['inventory', RUNS, LIST]);
    expect(rows(x.store)).toEqual([[3, 'Third', 'open'], [2, 'Second', 'open'], [1, 'First', 'open']]);
});

test('a failed fallback blocks with the list’s error, after both reads, and keeps the prior rows, tickets and time', async () => {
    const time = clock(), w = world({ page: complete }), x = office(w);
    time('2026-11-26T12:10:00.000Z');
    await x.monitor.poll();
    const before = published(x.store);
    time('2026-11-26T12:20:00.000Z');
    x.calls.length = 0;
    Object.assign(w, { open: [SECOND], page: partial, before: (call: string) => { if (call === LIST) throw new Error('gh exited 1: list unavailable'); } });
    await x.monitor.poll();
    expect(x.calls).toEqual(['inventory', RUNS, LIST]);
    expect(x.store.state.github).toEqual({ ...before.github, ...failedRead, error: 'Error: gh exited 1: list unavailable' });
    expect(x.store.state.tickets).toEqual(before.tickets);
});

test('a hold raised just before the fallback sends no REST list and restores the prior observation; a first one stays absent', async () => {
    const w = world({ page: complete }), x = office(w);
    await x.monitor.poll();
    const before = published(x.store);
    x.calls.length = 0;
    // The inventory's own check has passed by the time the Actions read is dispatched.
    Object.assign(w, { open: [SECOND], page: partial, before: (call: string) => { if (call === RUNS) w.held = true; } });
    expect(await x.monitor.poll()).toEqual({ until: UNTIL });
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(published(x.store)).toEqual(before);

    const cold = world({ page: partial });
    cold.before = call => { if (call === RUNS) cold.held = true; };
    const y = office(cold);
    expect(await y.monitor.poll()).toEqual({ until: UNTIL });
    expect(y.calls).toEqual(['inventory', RUNS]);
    expect(y.store.state.github).toBeUndefined();
    expect(y.store.state.tickets).toEqual([]);
});

test('a failed Actions read with no usable list sends no REST list and publishes nothing', async () => {
    const w = world({ page: complete }), x = office(w);
    await x.monitor.poll();
    const before = published(x.store);
    x.calls.length = 0;
    Object.assign(w, { open: [SECOND], page: partial, before: (call: string) => { if (call === RUNS) throw new Error('gh exited 1: runs unavailable'); } });
    await x.monitor.poll();
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(x.store.state.github).toEqual({ ...before.github, ...failedRead, error: 'Error: gh exited 1: runs unavailable' });
    expect(x.store.state.tickets).toEqual(before.tickets);
});

test('an inventory answer that fails its projection sends no REST list, even with no usable issue list', async () => {
    const pr = generatedPR(12), x = office(world({ page: partial, prs: [{ ...pr, node: { ...pr.node, author: null } }] }));
    await x.monitor.poll();
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(x.store.state.github).toMatchObject({ status: 'blocked', observationFailure: 'pr-inventory', issues: [] });
    expect(x.store.state.github!.error).toMatch(/has no author/);
    expect(x.store.state.tickets).toEqual([]);
});

const twoPages = () => Array.from({ length: 11 }, (_, i) => generatedPR(40 - i));
const CHANGED = [{ ...THIRD, title: 'Changed title' }, SECOND, FIRST];

test('a later PR page that fails after a changed issue list was read keeps the prior rows and tickets, as an inventory failure', async () => {
    const w = world({ prs: twoPages(), page: complete }), x = office(w);
    await x.monitor.poll();
    const before = published(x.store);
    x.calls.length = 0;
    Object.assign(w, { open: CHANGED, answer: ((kind, body, variables) => kind === 'root' && variables.after ? (body.data.repository.pullRequests.totalCount++, body) : body) satisfies Answer });
    await x.monitor.poll();
    expect(x.store.state.github).toMatchObject({ status: 'blocked', observationFailure: 'pr-inventory', issues: before.github!.issues, prs: before.github!.prs, observedAt: before.github!.observedAt });
    expect(x.store.state.github!.error).toMatch(/GitHub PR inventory/);
    expect(x.store.state.tickets).toEqual(before.tickets);
    expect(x.calls).toEqual(['inventory', RUNS, 'inventory']);
    expect(JSON.stringify(published(x.store))).not.toContain('Changed title');
});

test('a hold met on a later PR page after a changed issue list was read publishes nothing, and the next refresh reads the first page again', async () => {
    const w = world({ prs: twoPages(), page: complete }), x = office(w);
    await x.monitor.poll();
    const before = published(x.store);
    x.calls.length = 0; x.queries.length = 0;
    // The first page answers, then the gate holds: the second page's check defers the read.
    Object.assign(w, { open: CHANGED, before: (call: string) => { if (call === 'inventory') w.held = true; } });
    expect(await x.monitor.poll()).toEqual({ until: UNTIL });
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(x.queries).toEqual([ROOT_WITH_ISSUES_QUERY]);
    expect(published(x.store)).toEqual(before);

    Object.assign(w, { held: false, before: undefined });
    x.calls.length = 0; x.queries.length = 0;
    expect(await x.monitor.poll()).toBeUndefined();
    expect(x.queries).toEqual([ROOT_WITH_ISSUES_QUERY, ROOT_QUERY]);
    expect(x.lists()).toEqual([]);
    expect(rows(x.store)[0]).toEqual([3, 'Changed title', 'open']);
});

const ISSUE_ERROR = 'Something went wrong while executing your query on issues.';
const issueError: Answer = (kind, body, variables) => kind === 'root' && !variables.after ? { ...body, errors: [{ message: ISSUE_ERROR }] } : body;

test('a provider error for the issue selection blocks the observation: no ordinary-root retry, no REST list, no inventory marker', async () => {
    const w = world({ page: complete }), x = office(w);
    await x.monitor.poll();
    const before = published(x.store);
    x.calls.length = 0; x.queries.length = 0;
    Object.assign(w, { open: CHANGED, answer: issueError });
    await x.monitor.poll();
    expect(x.store.state.github).toEqual({ ...before.github, ...failedRead, error: `Error: ${ISSUE_ERROR}` });
    expect(x.store.state.github!.observationFailure).toBeUndefined();
    expect(x.store.state.tickets).toEqual(before.tickets);
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(x.queries).toEqual([ROOT_WITH_ISSUES_QUERY]);
});

test('the pipelines read follows a published observation and is skipped when the issue selection fails the inventory', async () => {
    const w = world({ page: complete }), x = office(w);
    const engine = new Engine(x.store, undefined, undefined, undefined, undefined, x.execute as any);
    const workflows = () => x.calls.filter(call => call.startsWith('actions/workflows'));
    expect(await engine.observe()).toBeUndefined();
    expect(x.store.state.github).toMatchObject({ status: 'idle', error: '' });
    expect(workflows()).toHaveLength(1);
    x.calls.length = 0;
    w.answer = issueError;
    expect(await engine.observe()).toBeUndefined();
    expect(x.store.state.github).toMatchObject({ status: 'blocked', error: `Error: ${ISSUE_ERROR}` });
    expect(x.calls).toEqual(['inventory', RUNS]);
    expect(workflows()).toEqual([]);
});
