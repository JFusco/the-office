import type { TicketJob } from '../../../src/shared';
import type { command } from '../../workers/process';

// A checked-out issue branch can precede both a push and a closing PR link.
// Ask Git about this repository's registered worktrees, without reading other
// checkouts or putting their paths or branch names into a ticket comment.
export async function checkCompetingCheckout(execute: typeof command, repo: string,
    job: Pick<TicketJob, 'key' | 'branch' | 'pr' | 'existingPR' | 'featureBinding'>) {
    const number = /^GH-([1-9]\d*)$/.exec(job.key)?.[1];
    if (!number || job.pr || job.existingPR || job.featureBinding) return;
    const prefix = 'refs/heads/codex/' + number;
    const listing = await execute('git', ['for-each-ref', '--format=%(if)%(worktreepath)%(then)%(refname)%(end)',
        prefix, prefix + '-*'], { cwd: repo, readOnly: true, timeout: 30000 });
    for (const ref of listing.split(/\r?\n/)) {
        if (!ref || ref === 'refs/heads/' + job.branch) continue;
        if (ref === prefix || ref.startsWith(prefix + '-') || ref.startsWith(prefix + '/'))
            throw new Error(`Another checkout is reserved for ${job.key}. Preserve both versions and agree on one delivery owner before continuing.`);
        throw new Error('Could not verify the issue checkout inventory');
    }
}
