import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { activeEffectId } from '../../harness/effect';
import { stoppedAt } from '../../stopped-card/eligible';
import { priorMove } from '../../stopped-card/board-write';
import { subjectEffects } from '../../harness/subject-effects';

/**
 * Every Effect that names this job, its ticket, its branch or its worktree is settled: verified, refused before
 * dispatch, or read back as never landed. A push (a CI commit-message rewrite is a force push), pull request
 * creation or merge the Office sent is publication that retirement does not account for.
 */
export function settledWrites(store: Store, job: TicketJob) {
    const effects = subjectEffects(store, job, job.branch ? [store.project.repository + ':' + job.branch] : [], { populatedOnly: true });
    for (const e of effects) {
        if (e.status !== 'verified' && !(e.status === 'rejected' && (!e.dispatchedAt || e.notLandedAt)))
            throw new Error(`Missing settled Effect ${e.id} (${e.operation}, ${e.status}).`);
        if ((e.dispatchedAt || e.status === 'verified') && ['git-push','ci-commit-messages','github-pr-create','github-merge'].includes(e.operation))
            throw new Error('Office publication or merge must be accounted for: ' + e.id);
    }
    return effects;
}

export function settledOriginalBoard(store: Store, job: TicketJob, issue: string) {
    if (job.boardUpdates?.some(b => b.status !== 'verified')) throw new Error('Unverified board update.');
    if (!job.stoppedCard) return;
    if (job.stoppedCard.phase !== 'commented') throw new Error('Missing settled board move and comment for the original stopped card.');
    settledStoppedCard(store, job, issue, job.stoppedCard);
}

export function settledStoppedCard(store: Store, job: TicketJob, issue: string, card: NonNullable<TicketJob['stoppedCard']>) {
    const move = priorMove(store, job, card, false);
    const comment = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':stopped-card:' + card.id + ':comment'));
    const route = card.route, payload = move?.payload;
    const field = move?.receipt as {item?:string;option?:string;revision?:string} | null;
    const posted = comment?.receipt as {id?:number;url?:string} | null;
    if (card.repository !== store.project.repository || card.stop !== stoppedAt(job) ||
        card.stage !== job.stage || !route || move?.status !== 'verified' || move.operation !== 'github-project-status' ||
        move.work.projectId !== store.project.id || move.work.kind !== 'delivery' || move.work.id !== job.id || move.attemptId !== job.id || move.target !== route.project + ':' + route.item ||
        !isDeepStrictEqual(payload, {project:route.project,item:route.item,field:route.field,option:route.block}) ||
        field?.item !== route.item || field.option !== route.block || !field.revision ||
        comment?.status !== 'verified' || comment.operation !== 'github-issue-comment' || comment.work.projectId !== store.project.id || comment.work.kind !== 'delivery' || comment.work.id !== job.id ||
        comment.attemptId !== job.id || comment.target !== issue || !Number.isSafeInteger(posted?.id) ||
        posted!.url !== issue + '#issuecomment-' + posted!.id)
        throw new Error('Missing settled board move and comment for the original stopped card.');
}
