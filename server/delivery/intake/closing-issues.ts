import type { Store } from '../../store/store';
import { projectGraphql, type Execute } from '../board/project-graphql';

const query = `query OfficePickupClosingIssues($owner:String!, $name:String!, $pr:Int!, $after:String) {
    repository(owner:$owner,name:$name) { nameWithOwner pullRequest(number:$pr) {
        number url closingIssuesReferences(first:100,after:$after) { nodes { number url } pageInfo { hasNextPage endCursor } }
    } }
}`;

const boundQuery = query.replace('number url closingIssuesReferences', 'number url state headRefOid baseRefOid headRefName baseRefName closingIssuesReferences');

interface ClosingIssuePull {
    head: string;
    base: string;
    headRef: string;
    baseRef: string;
}

/** gh api --paginate supplies this named cursor itself for a fixed publication read. */
export const publicationClosingQuery = query.replaceAll('$after', '$endCursor');

function appendPage(data: any, repository: string, pr: number, urls: Set<string>, cursors: Set<string>): string {
    const pull = data?.repository?.pullRequest, page = pull?.closingIssuesReferences;
    if (data?.repository?.nameWithOwner !== repository || pull?.number !== pr || pull.url !== `https://github.com/${repository}/pull/${pr}` ||
        !Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== 'boolean') throw new Error('Incomplete native closing issue references');
    for (const issue of page.nodes) {
        if (!Number.isSafeInteger(issue?.number) || issue.number < 1 || typeof issue.url !== 'string' ||
            !/^https:\/\/github\.com\/[^/]+\/[^/]+\/issues\/[1-9]\d*$/.test(issue.url) || !issue.url.endsWith(`/${issue.number}`))
            throw new Error('Invalid native closing issue identity');
        urls.add(issue.url);
    }
    if (!page.pageInfo.hasNextPage) return '';
    const next = page.pageInfo.endCursor;
    if (typeof next !== 'string' || !next || cursors.has(next)) throw new Error('Native closing issue pagination did not advance');
    cursors.add(next);
    return next;
}

export function publishedClosingIssues(pages: unknown, repository: string, pr: number): Set<string> {
    if (!Array.isArray(pages) || !pages.length) throw new Error('Native closing issue pages unavailable');
    const urls = new Set<string>(), cursors = new Set<string>();
    for (const [index, page] of pages.entries()) {
        if (page?.errors?.length) throw new Error('GitHub could not verify closing issue references');
        const next = appendPage(page?.data, repository, pr, urls, cursors);
        if (!!next !== (index < pages.length - 1)) throw new Error('Incomplete native closing issue pagination');
    }
    return urls;
}

/** Complete native references bound to this repository and PR. An incomplete page stops discovery. */
export async function closingIssues(store: Store, execute: Execute, pr: number, expected?: ClosingIssuePull): Promise<Set<string>> {
    const repository = store.project.repository, [owner, name] = repository.split('/');
    const urls = new Set<string>(), cursors = new Set<string>();
    let after = '';
    do {
        const data = await projectGraphql(store, execute, expected ? boundQuery : query, { owner, name, pr, ...(after ? { after } : {}) });
        const pull = data?.repository?.pullRequest;
        if (expected && (pull?.state !== 'OPEN' || pull.headRefOid !== expected.head || pull.baseRefOid !== expected.base ||
            pull.headRefName !== expected.headRef || pull.baseRefName !== expected.baseRef)) throw new Error('Native closing issue pull request changed');
        after = appendPage(data, repository, pr, urls, cursors);
    } while (after);
    return urls;
}

/** A textual closing reference can withhold admission while native references catch up. */
export function closesByDirective(body: unknown, issue: { key: string; url: string }): boolean {
    const number = Number(issue.key.slice(3)), repository = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/issues\//.exec(issue.url)?.[1];
    if (!Number.isSafeInteger(number) || number < 1 || !repository || typeof body !== 'string') return false;
    const clauses = body.matchAll(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s*:?\s+(?:([\w.-]+\/[\w.-]+))?#([1-9]\d*)\b/gi);
    return [...clauses].some(([, qualified, issueNumber]) =>
        Number(issueNumber) === number && (!qualified || qualified.toLowerCase() === repository.toLowerCase()));
}

/** Pair each PR with its complete native references before accepting a closing candidate. */
export function closingCandidates(pulls: readonly { number: number; body?: unknown }[], links: readonly ReadonlySet<string>[], issue: { key: string; url: string }) {
    return pulls.map((pull, index) => ({ number: pull.number, native: links[index].has(issue.url), body: pull.body }))
        .filter(pull => pull.native || closesByDirective(pull.body, issue));
}
