import type { TicketJob } from '../../src/shared';

/**
 * The outbox item of a stopped harness-worded park, in place of the generic one. A published park shows its reason
 * and the full instruction its comment gives, which names the actual pickup lane. An unpublished park with a write
 * sent and not read back, a failed check of a confirmed receipt, or a known prerequisite stop shows the edit and the specific problem. Model parks, and anything else, keep the default item: undefined.
 */
export function metadataParkAction(job: TicketJob): { title: string; detail: string } | undefined {
    const parked = job.parked;
    if (!parked?.instruction || !parked.marker) return undefined;
    if (parked.published)
        return job.status === 'blocked' && job.detail.startsWith('Decision needed') ? { title: `${job.key} needs a decision on the board`, detail: `${parked.reason}\n\n${parked.instruction}` } : undefined;
    if (!['blocked', 'interrupted'].includes(job.status) || !parked.unconfirmed?.length && !parked.commentReadError && !parked.stopped) return undefined;
    // A park saved before its reason named the edit says it in the first part of its instruction.
    const edit = parked.metadata ? parked.reason : `${parked.reason} ${parked.instruction.split('\n\n')[0]}`;
    if (!parked.unconfirmed?.length && parked.stopped)
        return { title: `${job.key} metadata park needs a prerequisite restored`, detail: `${edit}\n${parked.stopped}\nMoving a card cannot resume this job while the park is unpublished.` };
    const writes = parked.unconfirmed || [];
    const onlyComment = writes.length > 0 && writes.every(({ write }) => write.startsWith('the decision comment on issue #'));
    const onlyCardMoves = writes.length > 0 && writes.every(({ write }) => write.startsWith('the move of '));
    const checkError = parked.commentReadError &&
        `The Office could not check the decision comment on issue #${job.key.slice(3)}: ${parked.commentReadError}`;
    const title = onlyComment ? 'decision comment is not confirmed' : onlyCardMoves ? 'board card move is not confirmed' :
        writes.length ? 'board park changes are not confirmed' : 'saved decision comment could not be checked again';
    const lead = onlyComment ? 'The Office has not confirmed its decision comment on the issue, and a card may already be in Block.' :
        onlyCardMoves ? 'The Office has not confirmed the move to Block.' :
        writes.length ? 'The Office has not confirmed the following changes.' : 'The decision comment was previously verified.';
    const resume = onlyComment || !writes.length ? 'until the comment is confirmed' : 'while the park is unpublished';
    return { title: `${job.key} ${title}`, detail: [
        edit,
        lead,
        ...writes.map(write => `Still unconfirmed: ${write.write}. ${write.error}`),
        ...(checkError ? [checkError] : []),
        ...(parked.stopped ? [parked.stopped] : []),
        `Last stop: ${job.detail}`,
        `Moving a card cannot resume this job ${resume}. The Office checks the original changes without sending them again.`,
    ].join('\n') };
}
