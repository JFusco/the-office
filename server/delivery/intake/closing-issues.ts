import type { Store } from '../../store/store';
import { projectGraphql, type Execute } from '../board/project-graphql';

const query = `query OfficePickupClosingIssues($owner:String!, $name:String!, $pr:Int!, $after:String) {
    repository(owner:$owner,name:$name) { nameWithOwner pullRequest(number:$pr) {
        number url closingIssuesReferences(first:100,after:$after) { nodes { number url } pageInfo { hasNextPage endCursor } }
    } }
}`;

/** Complete native references bound to this repository and PR. An incomplete page stops discovery. */
export async function closingIssues(store: Store, execute: Execute, pr: number): Promise<Set<string>> {
    const repository = store.project.repository, [owner, name] = repository.split('/');
    const urls = new Set<string>(), cursors = new Set<string>();
    let after = '';
    do {
        const data = await projectGraphql(store, execute, query, { owner, name, pr, ...(after ? { after } : {}) });
        const pull = data?.repository?.pullRequest, page = pull?.closingIssuesReferences;
        if (data?.repository?.nameWithOwner !== repository || pull?.number !== pr || pull.url !== `https://github.com/${repository}/pull/${pr}` ||
            !Array.isArray(page?.nodes) || typeof page.pageInfo?.hasNextPage !== 'boolean') throw new Error('Incomplete native closing issue references');
        for (const issue of page.nodes) {
            if (!Number.isSafeInteger(issue?.number) || issue.number < 1 || typeof issue.url !== 'string' ||
                !/^https:\/\/github\.com\/[^/]+\/[^/]+\/issues\/[1-9]\d*$/.test(issue.url) || !issue.url.endsWith(`/${issue.number}`))
                throw new Error('Invalid native closing issue identity');
            urls.add(issue.url);
        }
        if (!page.pageInfo.hasNextPage) return urls;
        after = page.pageInfo.endCursor;
        if (typeof after !== 'string' || !after || cursors.has(after)) throw new Error('Native closing issue pagination did not advance');
        cursors.add(after);
    } while (true);
}
