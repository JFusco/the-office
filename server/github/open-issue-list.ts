/**
 * The repository's open-issue list as the monitor reads it beside its open PRs, on the first page of the PR inventory
 * request (`./pr-observation-query.ts`), and the proof that the page holds the whole list. One page of up to
 * `ISSUE_PAGE` issues, newest created first, the order of the REST list it stands in for. A page that cannot prove it
 * is complete gives no list at all, and the monitor reads the REST list instead.
 */
export const ISSUE_PAGE = 100;
export const OPEN_ISSUES = `issues(states:[OPEN],first:${ISSUE_PAGE},orderBy:{field:CREATED_AT,direction:DESC}){totalCount pageInfo{hasNextPage endCursor} nodes{id number title url state updatedAt}}`;

/** An open issue with the fields the monitor publishes, named as the REST list names them. */
export interface ListedIssue { number: number; title: string; state: 'open'; html_url: string; updated_at: string }

/** The REST list's timestamp form; the monitor publishes the string itself. */
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

/** A real second written in that form: `2026-02-29T12:00:00Z` names no day and is refused. */
function isTimestamp(value: unknown): value is string {
    if (typeof value !== 'string' || !TIMESTAMP.test(value)) return false;
    const at = Date.parse(value);
    return !Number.isNaN(at) && new Date(at).toISOString() === `${value.slice(0, -1)}.000Z`;
}

/**
 * Every open issue of `repository`, in the order received, when the repository node answers for that repository, its
 * issue page is the last page and counts exactly the nodes it holds, and every node is a distinct open issue of that
 * repository with a title and an update time. An empty complete page is an empty list. Anything else is `undefined`:
 * never part of a list, never a throw.
 */
export function listedOpenIssues(repositoryNode: unknown, repository: string): ListedIssue[] | undefined {
    const found = repositoryNode as any, page = found?.issues, nodes = page?.nodes;
    if (found?.nameWithOwner !== repository || !Array.isArray(nodes) || nodes.length > ISSUE_PAGE || page.pageInfo?.hasNextPage !== false || page.totalCount !== nodes.length) return undefined;
    const ids = new Set<string>(), numbers = new Set<number>(), listed: ListedIssue[] = [];
    for (const node of nodes) {
        const { id, number, title, url, state, updatedAt } = node ?? {};
        if (typeof id !== 'string' || !id || ids.has(id) || !Number.isSafeInteger(number) || number <= 0 || numbers.has(number)) return undefined;
        if (typeof title !== 'string' || state !== 'OPEN' || url !== `https://github.com/${repository}/issues/${number}`) return undefined;
        if (!isTimestamp(updatedAt)) return undefined;
        ids.add(id); numbers.add(number);
        listed.push({ number, title, state: 'open', html_url: url, updated_at: updatedAt });
    }
    return listed;
}
