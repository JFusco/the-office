import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { closingIssues } from '../../intake/closing-issues';
import type { RecoveryReadBinding } from '../../../github/recovery-read-scope';
import type { RecoveryReadPurpose } from '../../../github/recovery-read-report';
import { openPullInventory } from '../../intake/pr-inventory';

/** Require complete native issue links, including PRs opened on a branch other than the private candidate. */
export async function quotaLinkedPR(delivery: GitHubDelivery, job: TicketJob, visit?: RecoveryReadBinding,
    purpose?: Exclude<RecoveryReadPurpose, 'originalPrCreateEffect'>) {
    const {store} = delivery, repository = store.project.repository;
    const url = 'https://github.com/' + repository + '/issues/' + Number(job.key.slice(3));
    const matches = [];
    for (const pull of await openPullInventory(delivery, visit, purpose)) {
        if ((await closingIssues(store,delivery.execute,pull.number)).has(url)) matches.push(pull);
    }
    if (matches.length > 1) throw new Error('Multiple open pull requests natively close the stopped issue');
    if (!matches.length) return;
    const pull = matches[0];
    const select = (p: typeof pull) => ({pr:p.number,url:p.html_url,branch:p.head?.ref,head:p.head?.sha,base:p.base?.ref,
        source:p.head?.repo?.full_name,target:p.base?.repo?.full_name,state:p.state,merged:p.merged_at});
    const before = select(pull);
    if (before.url !== 'https://github.com/' + repository + '/pull/' + pull.number || before.state !== 'open' || before.merged !== null ||
        before.base !== store.project.target || before.source !== repository || before.target !== repository ||
        typeof before.branch !== 'string' || !before.branch || !/^[0-9a-f]{40}$/.test(before.head))
        throw new Error('Linked pull request has an unqualified repository, target or head');
    const live = await delivery.verifyPR({...job,pr:pull.number,prUrl:before.url},true);
    if (!isDeepStrictEqual(before,select(live))) throw new Error('The linked pull request changed during recovery');
    return {pr:pull.number as number,url:before.url as string,branch:before.branch as string,head:before.head as string};
}
