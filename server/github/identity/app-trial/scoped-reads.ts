import { projectGraphql, type Execute } from '../../../delivery/board/project-graphql';
import { closingIssues } from '../../../delivery/intake/closing-issues';
import { readRepo } from '../../../delivery/intake/dependabot/qualify';
import { PIN_COURIER_PR_QUERY } from '../../../delivery/intake/dependency-bots/pin-courier-read';
import { CLOSING_LINK_QUERY } from '../../../delivery/publication/closing-link-query';
import { readDescriptionHistory } from '../../../delivery/publication/description-history';
import { sanitize } from '../../../office/security';
import type { Store } from '../../../store/store';
import { currentPrincipal, currentWriteCredential } from '../write-credential-scope';
import { SCOPED_READS, type ScopedRead, type ScopedReadName, type ScopedReadOutcome, type ScopedReadReport } from './scoped-read-report';

/** The bound pull request a check reads: its URL and head, and the one issue it natively closes. */
export interface ScopedReadFacts { repository: string; number: number; target: string; head: string; issue: number }

function failure(error: unknown): { outcome: ScopedReadOutcome; detail: string } {
    const detail = sanitize(error instanceof Error ? error.message : String(error)).slice(0, 200);
    if (/HTTP 403|Resource not accessible|FORBIDDEN|\b403\b/i.test(detail)) return { outcome: 'forbidden', detail };
    if (/HTTP 404|Not Found|NOT_FOUND|Could not resolve/i.test(detail)) return { outcome: 'not-found', detail };
    return { outcome: 'failed', detail };
}

/**
 * Exercises every read a `pr-edit` adapter makes after promotion (`SCOPED_READS`), in order, each answered against the
 * bound pull request and its one issue link. Read-only by construction: REST GETs, one `gh pr view --json`, and fixed
 * GraphQL query documents; nothing here sends a method, field or mutation. Run as the description trial's credential
 * check it runs under that trial's App token, which is minted for `rest-update-pull` exactly as an activated write's
 * is; run by `check` it runs as the operator. `expected` names which, and any other scope refuses before a read.
 * One read failing never stops the others, and nothing is thrown: each outcome is reported.
 */
export async function scopedReads(store: Store, execute: Execute, facts: ScopedReadFacts, expected: 'app' | 'operator'): Promise<ScopedReadReport> {
    if ((currentWriteCredential()?.principal ?? 'operator') !== expected || expected === 'operator' && currentWriteCredential())
        throw new Error(`The scoped read check must run as the ${expected === 'app' ? 'App-scoped token' : 'operator'}`);
    const { repository, number, target, head, issue } = facts, [owner, name] = repository.split('/');
    const issueUrl = `https://github.com/${repository}/issues/${issue}`, options = { cwd: store.project.repo, timeout: 60000, readOnly: true };
    const checks: Record<ScopedReadName, () => Promise<boolean>> = {
        pull: async () => {
            const pr = await readRepo(store, execute, `pulls/${number}`);
            return pr?.number === number && pr.html_url === target && pr.base?.repo?.full_name === repository && pr.head?.sha === head && typeof pr.body === 'string';
        },
        'closing-references': async () => {
            const view = JSON.parse(await execute('gh', ['pr', 'view', String(number), '--repo', repository, '--json', 'closingIssuesReferences'], options));
            return Array.isArray(view?.closingIssuesReferences) && view.closingIssuesReferences.some((link: any) => link?.url === issueUrl);
        },
        'closing-issue-pages': async () => (await closingIssues(store, execute, number)).has(issueUrl),
        'closing-link': async () => {
            const response = JSON.parse(await execute('gh', ['api', 'graphql', '--input', '-'], { ...options, input: JSON.stringify({ query: CLOSING_LINK_QUERY, variables: { owner, name, number } }) }));
            if (response?.errors?.length) throw new Error(response.errors.map((error: any) => error?.message).join('; '));
            const pr = response?.data?.repository?.pullRequest, links = pr?.closingIssuesReferences;
            return pr?.number === number && pr.headRefOid === head && links?.pageInfo?.hasNextPage === false && Array.isArray(links.nodes) &&
                links.nodes.length === 1 && links.nodes[0]?.url === issueUrl;
        },
        'edit-history': async () => {
            const history = await readDescriptionHistory(store, execute, number, true);
            return history.url === target && history.head === head;
        },
        'linked-issue': async () => {
            const found = await readRepo(store, execute, `issues/${issue}`);
            return found?.number === issue && !found.pull_request && found.html_url === issueUrl;
        },
        'dependency-bot-body': async () => {
            const pr = (await projectGraphql(store, execute, PIN_COURIER_PR_QUERY, { owner, name, number }))?.repository?.pullRequest, links = pr?.closingIssuesReferences;
            return pr?.url === target && pr.state === 'OPEN' && pr.headRefOid === head && typeof pr.body === 'string' && links?.pageInfo?.hasNextPage === false && Array.isArray(links.nodes) &&
                links.nodes.some((link: any) => link?.number === issue && link.url === issueUrl);
        },
    };
    const reads: ScopedRead[] = [];
    for (const read of SCOPED_READS) {
        try { reads.push(await checks[read]() ? { read, outcome: 'ok' } : { read, outcome: 'differs', detail: 'the answer does not show the bound pull request or its issue link' }); }
        catch (error) { reads.push({ read, ...failure(error) }); }
    }
    return { principal: currentPrincipal(), reads };
}
