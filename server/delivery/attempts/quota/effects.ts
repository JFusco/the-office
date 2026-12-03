import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { subjectEffects } from '../../recovery/dashboard/subject-effects';
import { originalBoardWrite, settleOriginalBoard } from '../../recovery/dashboard/board-readback';
import { GitHubOperations } from '../../../github/github-operations';
import type { RecoveryReadBinding } from '../../../github/recovery-read-scope';
import { openPullInventory } from '../../intake/pr-inventory';

export function quotaEffects(delivery: Pick<GitHubDelivery, 'store'>, job: TicketJob, work: WorkTime, extra: string[] = []) {
    return subjectEffects(delivery.store,job,[work.id,work.claimId!,work.sessionId,job.prUrl,
        delivery.store.project.repository + ':' + job.branch,...extra].filter(Boolean));
}

/** Only an originating reader that verifies the original receipt may settle an uncertain write. */
export async function readQuotaEffects(delivery: GitHubDelivery, job: TicketJob, work: WorkTime, guard: () => void, extra?: string[], visit?: RecoveryReadBinding) {
    const {store} = delivery;
    const effects = quotaEffects(delivery,job,work,extra), problems: string[] = [];
    for (const [index,effect] of effects.entries()) {
        guard();
        try {
            if (effect.status === 'prepared') throw new Error('Prepared ' + effect.operation + ' remains with its original owner');
            if (['uncertain','dispatching'].includes(effect.status)) {
                if (originalBoardWrite(job,effect)) {
                    await settleOriginalBoard(delivery,job,effect,guard);
                    effects[index] = store.getEffect(effect.id)!;
                    continue;
                }
                // These observations can locate an existing write. A matching remote state alone cannot
                // attribute it to this particular dispatch, so the original operation keeps its effect.
                let observed = '';
                if (effect.operation === 'git-push') {
                    const head = await delivery.execute('git',['ls-remote','--heads','origin','refs/heads/' + job.branch],
                        {cwd:store.project.repo,readOnly:true,timeout:30000});
                    observed = head.trim() ? 'Published branch observed.' : 'Published branch absent.';
                } else if (effect.operation === 'github-pr-create') {
                    const pulls = await openPullInventory(delivery, visit, 'originalPrCreateEffect');
                    observed = pulls.some(p => p.head?.ref === job.branch) ? 'Branch pull request observed.' : 'No open branch pull request observed.';
                } else if (effect.operation === 'github-issue-comment' && effect.target === 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3)) {
                    const comments = await new GitHubOperations(store,delivery.execute).comments(Number(job.key.slice(3)));
                    observed = 'Read ' + comments.length + ' issue comments.';
                }
                throw new Error('Original ' + effect.operation + ' requires its receipt read-back. ' + observed);
            }
            if (job.stage === 'implement' && (effect.dispatchedAt || effect.status === 'verified') &&
                ['git-push','github-pr-create'].includes(effect.operation))
                throw new Error('Prior publication belongs to its original recovery');
        } catch (error) { problems.push(String(error)); }
    }
    guard();
    if (!isDeepStrictEqual(effects,quotaEffects(delivery,job,work,extra))) problems.push('Subject Effects changed during original readback');
    if (problems.length) throw new Error(problems.join('. '));
    return effects;
}
