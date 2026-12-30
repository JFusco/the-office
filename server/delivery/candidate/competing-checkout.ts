import type { TicketJob } from '../../../src/shared';
import { CommandFailure, type command } from '../../workers/process';
import { temporaryReadFailure } from '../../scheduling/temporary-read';

export class CompetingCheckout extends Error {}
export type CheckoutCandidate = Pick<TicketJob, 'key'> & Partial<Pick<TicketJob, 'branch' | 'pr' | 'existingPR' | 'featureBinding'>>;

export const competingCheckoutMessage = (key: string) =>
    `Another checkout is reserved for ${key}. Preserve both versions and agree on one delivery owner before continuing.`;

export const ordinaryCheckout = (job: CheckoutCandidate) =>
    !job.pr && !job.existingPR && !job.featureBinding && /^GH-[1-9]\d*$/.test(job.key);

// A checked-out issue branch can precede both a push and a closing PR link.
// Ask Git about this repository's registered worktrees, without reading other
// checkouts or putting their paths or branch names into a ticket comment.
export async function checkCompetingCheckout(execute: typeof command, repo: string,
    job: CheckoutCandidate) {
    if (!ordinaryCheckout(job)) return;
    const number = job.key.slice(3);
    const prefix = 'refs/heads/codex/' + number;
    const listing = await execute('git', ['for-each-ref', '--format=%(if)%(worktreepath)%(then)%(refname)%(end)',
        prefix, prefix + '-*'], { cwd: repo, readOnly: true, timeout: 30000 })
        .catch((error: unknown) => {
            const diagnostic = String(error);
            const failure = error instanceof CommandFailure ? error : undefined;
            if (failure ? failure.category === 'transient-read' : temporaryReadFailure(diagnostic)) {
                const reason = /timed? out|timeout/i.test(diagnostic) ? 'timed out' : 'temporarily failed';
                throw new CommandFailure(`Issue checkout inventory read ${reason} for ${job.key}.`, 'transient-read', failure?.dispatched ?? false);
            }
            throw new Error(`Issue checkout inventory read failed for ${job.key}.`);
        });
    for (const ref of listing.split(/\r?\n/)) {
        if (!ref || ref === 'refs/heads/' + job.branch) continue;
        if (ref === prefix || ref.startsWith(prefix + '-') || ref.startsWith(prefix + '/'))
            throw new CompetingCheckout(competingCheckoutMessage(job.key));
        throw new Error('Could not verify the issue checkout inventory');
    }
}
