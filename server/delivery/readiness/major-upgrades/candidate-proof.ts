import { QuotaHeld } from '../../../github/quota-hold';
import { CommandFailure } from '../../../workers/process';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

const oid = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
export const legacyMismatch = 'Error: Major upgrade target, linked issue or test merge changed';
export class CandidateMismatch extends Error {}

async function read(delivery: GitHubDelivery, path: string, field: string) {
    try { return await delivery.api(path); }
    catch (error) {
        if (error instanceof QuotaHeld) throw error;
        const message = 'Major upgrade read unavailable for ' + field;
        // Retain the provider's failure category for normal quota, authority and retry handling.
        if (error instanceof CommandFailure) {
            error.message = message + '. ' + error.message;
            throw error;
        }
        throw Error(message, { cause: error });
    }
}

/** Report only identity fields. Never include untrusted PR or issue prose in a stop. */
export async function candidateProof(delivery: GitHubDelivery, job: TicketJob, pr: any) {
    const { repository, target } = delivery.store.project, head = job.head, after = pr.merge_commit_sha;
    const failures: string[] = [];
    function check(label: string, expected: string | number | boolean, actual: unknown) {
        if (expected === actual) return;
        const value = actual == null ? 'unavailable' : typeof actual === 'object' ? 'invalid' : String(actual).slice(0, 100);
        failures.push(label + ' expected ' + expected + ', observed ' + value);
    }
    function requireMatch() {
        if (failures.length) throw new CandidateMismatch('Major upgrade mismatch. ' + failures.join(' | '));
    }
    check('PR', job.pr, pr.number);
    check('state', 'open', pr.state);
    check('draft', false, pr.draft);
    check('merged', false, !!pr.merged_at);
    check('mergeable', true, pr.mergeable);
    if (!oid(head)) failures.push('saved head requires a valid SHA');
    check('head', head, pr.head?.sha);
    check('target', target, pr.base?.ref);
    check('repository', repository, pr.head?.repo?.full_name);
    if (!oid(after)) failures.push('test merge expected a valid SHA, observed ' + (after == null ? 'unavailable' : 'invalid'));
    requireMatch();

    const issue = await read(delivery, 'issues/' + job.key.slice(3), 'linked issue ' + job.key);
    const merge = await read(delivery, 'git/commits/' + after, 'test merge ' + after);
    const base = (await read(delivery, 'commits/' + encodeURIComponent(target), 'target ' + target))?.sha;
    check('linked issue', job.key, issue?.number == null ? undefined : 'GH-' + issue.number);
    check('issue state', 'open', issue?.state);
    check('issue type', 'issue', issue?.pull_request ? 'PR' : 'issue');
    if (!issue?.updated_at) check('issue update', 'timestamp', undefined);
    check('test merge', after, merge?.sha);
    check('parent count', 2, Array.isArray(merge?.parents) ? merge.parents.length : undefined);
    if (!oid(base)) failures.push('target tip expected a valid SHA, observed ' + (base == null ? 'unavailable' : 'invalid'));
    else check('target parent', base, merge?.parents?.[0]?.sha);
    check('head parent', head, merge?.parents?.[1]?.sha);
    check('saved head', head, job.head);
    requireMatch();
    return { head, after, base, issue };
}
