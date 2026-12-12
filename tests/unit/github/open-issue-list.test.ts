import { expect, test } from 'vitest';
import { ISSUE_PAGE, listedOpenIssues, OPEN_ISSUES } from '../../../server/github/open-issue-list';

const REPOSITORY = 'acme/widgets';
const node = (number: number, fields: Record<string, unknown> = {}) => ({ id: `I_${number}`, number, title: `Issue ${number}`, url: `https://github.com/${REPOSITORY}/issues/${number}`, state: 'OPEN', updatedAt: '2026-11-26T12:00:00Z', ...fields });
/** A repository node whose issue page is complete for `nodes` unless `page` says otherwise. */
const repository = (nodes: unknown, page: Record<string, unknown> = {}) => ({ nameWithOwner: REPOSITORY,
    issues: { totalCount: Array.isArray(nodes) ? nodes.length : 0, pageInfo: { hasNextPage: false, endCursor: null }, nodes, ...page } });
const listed = (nodes: unknown, page?: Record<string, unknown>) => listedOpenIssues(repository(nodes, page), REPOSITORY);

test('the selection asks for one page of open issues, newest created first, with the fields the monitor publishes', () => {
    expect(ISSUE_PAGE).toBe(100);
    expect(OPEN_ISSUES).toBe('issues(states:[OPEN],first:100,orderBy:{field:CREATED_AT,direction:DESC}){totalCount pageInfo{hasNextPage endCursor} nodes{id number title url state updatedAt}}');
});

test('a complete page gives the issues in the order received, named as the REST list names them', () => {
    expect(listed([node(7, { title: 'Newest', updatedAt: '2026-11-26T12:30:00Z' }), node(3), node(5, { title: '' })])).toEqual([
        { number: 7, title: 'Newest', state: 'open', html_url: `https://github.com/${REPOSITORY}/issues/7`, updated_at: '2026-11-26T12:30:00Z' },
        { number: 3, title: 'Issue 3', state: 'open', html_url: `https://github.com/${REPOSITORY}/issues/3`, updated_at: '2026-11-26T12:00:00Z' },
        { number: 5, title: '', state: 'open', html_url: `https://github.com/${REPOSITORY}/issues/5`, updated_at: '2026-11-26T12:00:00Z' },
    ]);
});

test('a complete empty page is an empty list, not a missing one', () => {
    expect(listed([])).toEqual([]);
});

test('a full page of 100 is a list; 101 nodes that agree with their own count are not', () => {
    const issues = (count: number) => Array.from({ length: count }, (_, i) => node(i + 1));
    expect(listed(issues(100))).toHaveLength(100);
    expect(listed(issues(101))).toBeUndefined();
});

test.each([
    ['no node list', undefined, {}],
    ['a node list that is not an array', { length: 1, 0: node(1) }, { totalCount: 1 }],
    ['another page to come', [node(1)], { pageInfo: { hasNextPage: true, endCursor: 'next' } }],
    ['no page info', [node(1)], { pageInfo: undefined }],
    ['page info that does not say whether it is the last page', [node(1)], { pageInfo: { endCursor: null } }],
    ['a count above the nodes held', [node(1)], { totalCount: 2 }],
    ['a count below the nodes held', [node(1), node(2)], { totalCount: 1 }],
    ['no count', [node(1)], { totalCount: undefined }],
    ['a count that is not a number', [node(1)], { totalCount: '1' }],
    ['a null node', [node(1), null], {}],
    ['a node that is not an object', [node(1), 'I_2'], {}],
    ['a node without an ID', [node(1, { id: undefined })], {}],
    ['an empty ID', [node(1, { id: '' })], {}],
    ['a repeated ID', [node(1), node(2, { id: 'I_1' })], {}],
    ['a repeated number', [node(1), { ...node(1), id: 'I_other' }], {}],
    ['a number that is not an integer', [node(1, { number: 1.5, url: `https://github.com/${REPOSITORY}/issues/1.5` })], {}],
    ['a number sent as text', [node(1, { number: '1' })], {}],
    ['a number that is not positive', [node(0)], {}],
    ['a number past the safe integers', [node(2 ** 53)], {}],
    ['a URL in another repository', [node(1, { url: 'https://github.com/acme/other/issues/1' })], {}],
    ['a URL for another issue', [node(1, { url: `https://github.com/${REPOSITORY}/issues/2` })], {}],
    ['a pull request URL', [node(1, { url: `https://github.com/${REPOSITORY}/pull/1` })], {}],
    ['a closed issue', [node(1), node(2, { state: 'CLOSED' })], {}],
    ['a REST-cased state', [node(1, { state: 'open' })], {}],
    ['no title', [node(1, { title: undefined })], {}],
    ['a null title', [node(1, { title: null })], {}],
    ['no update time', [node(1, { updatedAt: undefined })], {}],
    ['an update time that is not a date', [node(1, { updatedAt: 'yesterday' })], {}],
    ['an update time that parses but is not a timestamp', [node(1, { updatedAt: '2026' })], {}],
    ['an update time with an offset', [node(1, { updatedAt: '2026-11-26T12:00:00+00:00' })], {}],
    ['an update time in the timestamp form that is no date', [node(1, { updatedAt: '2026-13-45T25:61:61Z' })], {}],
    ['an update time on a day its month does not have', [node(1, { updatedAt: '2026-02-29T12:00:00Z' })], {}],
    ['an update time at hour 24', [node(1, { updatedAt: '2026-11-26T24:00:00Z' })], {}],
    ['an update time with fractional seconds', [node(1, { updatedAt: '2026-11-26T12:00:00.000Z' })], {}],
    ['an update time with an expanded year', [node(1, { updatedAt: '+010000-01-01T00:00:00Z' })], {}],
    ['an update time ending in a lower-case z', [node(1, { updatedAt: '2026-11-26T12:00:00z' })], {}],
    ['an update time sent as a number', [node(1, { updatedAt: 1795521600000 })], {}],
] as [string, unknown, Record<string, unknown>][])('%s gives no list at all, even beside valid issues', (_name, nodes, page) => {
    expect(listed(nodes, page)).toBeUndefined();
});

test.each([
    ['nothing', undefined], ['null', null], ['text', 'repository'], ['a number', 7], ['a list', [node(1)]],
    ['a repository without the selection', { nameWithOwner: REPOSITORY }], ['a null connection', { issues: null }],
    ['a connection that is text', { issues: 'issues' }], ['a connection that is a list', { issues: [node(1)] }],
    ['null nodes', { issues: { totalCount: 0, pageInfo: { hasNextPage: false }, nodes: null } }],
])('%s in place of the repository node gives no list and does not throw', (_name, value) => {
    expect(listedOpenIssues(value, REPOSITORY)).toBeUndefined();
});

test('the page must be the configured repository’s own, even when it is empty', () => {
    expect(listedOpenIssues(repository([node(1)]), 'acme/other')).toBeUndefined();
    expect(listedOpenIssues(repository([]), 'acme/other')).toBeUndefined();
    expect(listedOpenIssues({ issues: repository([]).issues }, REPOSITORY)).toBeUndefined();
    // Its own page with another repository's issue on it.
    expect(listed([node(1, { url: 'https://github.com/acme/other/issues/1' })])).toBeUndefined();
});

test('a leap day is a real update time', () => {
    expect(listed([node(1, { updatedAt: '2028-02-29T23:59:59Z' })])?.[0].updated_at).toBe('2028-02-29T23:59:59Z');
});
