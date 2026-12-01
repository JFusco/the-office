import type { TicketJob } from '../../../src/shared';

/** The harness read this exact candidate back on the job's PR. */
export function publishedStep(job: TicketJob, { stage, result }: TicketJob['steps'][number], head: string): boolean {
    return stage === 'draft' && result.outcome === 'passed' && result.commit === head &&
        result.branch === job.branch && result.worktree === job.worktree && result.prId === job.pr &&
        result.evidence.some(item => item.environment === 'Office harness' && item.commit === head) &&
        result.receipts.some(receipt => receipt.id === 'draft-pr' && receipt.action === 'github-pr-publish' && receipt.target === job.prUrl &&
            receipt.verified && !receipt.uncertain && receipt.detail === `PR #${job.pr} head ${head} read back`);
}
