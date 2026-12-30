import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { activeEffectId } from '../../harness/effect';
import { stoppedAt } from '../../stopped-card/eligible';
import { matchesDispatchedBlockIntent, priorMove } from '../../stopped-card/board-write';
import { subjectEffects } from '../../harness/subject-effects';

function retirementEffects(store: Store, job: TicketJob) {
    return subjectEffects(store, job, job.branch ? [store.project.repository + ':' + job.branch] : [], { populatedOnly: true });
}

export function* writeRefusals(effects: ReturnType<typeof retirementEffects>, accountedFor?: (effect: EffectIntent) => boolean) {
    for (const e of effects) {
        if (e.status !== 'verified' && !(e.status === 'rejected' && (!e.dispatchedAt || e.notLandedAt)) && !accountedFor?.(e))
            yield { code: 'unsettled-effect', message: `Missing settled Effect ${e.id} (${e.operation}, ${e.status}).` };
        if ((e.dispatchedAt || e.status === 'verified') && ['git-push','ci-commit-messages','github-pr-create','github-merge'].includes(e.operation))
            yield { code: 'published-effect', message: 'Office publication or merge must be accounted for: ' + e.id };
    }
}

/** Both local explanations share this one scan. The authority still throws on its first refusal. */
export function writeReasons(store: Store, job: TicketJob) {
    try {
        const codes = new Set<string>();
        for (const refusal of writeRefusals(retirementEffects(store, job))) codes.add(refusal.code);
        return ['unsettled-effect', 'published-effect'].filter(code => codes.has(code));
    } catch { return ['effect-or-publication']; }
}

/**
 * Every Effect that names this job, its ticket, its branch or its worktree is settled: verified, refused before
 * dispatch, or read back as never landed. A push (a CI commit-message rewrite is a force push), pull request
 * creation or merge the Office sent is publication that retirement does not account for.
 */
export function settledWrites(store: Store, job: TicketJob, accountedFor?: (effect: EffectIntent) => boolean) {
    const effects = retirementEffects(store, job);
    const first = writeRefusals(effects, accountedFor).next().value;
    if (first) throw new Error(first.message);
    return effects;
}

export function settledOriginalBoard(store: Store, job: TicketJob, issue: string) {
    if (job.boardUpdates?.some(b => b.status !== 'verified')) throw new Error('Unverified board update.');
    if (!job.stoppedCard) return;
    if (job.stoppedCard.phase !== 'commented') throw new Error('Missing settled board move and comment for the original stopped card.');
    settledStoppedCard(store, job, issue, job.stoppedCard);
}

export function settledStoppedCard(store: Store, job: TicketJob, issue: string, card: NonNullable<TicketJob['stoppedCard']>) {
    if (card.stop !== stoppedAt(job) || card.stage !== job.stage)
        throw new Error('Missing settled board move and comment for the original stopped card.');
    verifyStoppedCardReceipts(store, job, issue, card);
}

function blockWithVerifiedReceipt(store: Store, job: TicketJob, card: NonNullable<TicketJob['stoppedCard']>) {
    const move = priorMove(store, job, card, false);
    const route = card.route, payload = move?.payload;
    const field = move?.receipt as {item?:string;option?:string;revision?:string} | null;
    if (card.repository !== store.project.repository || !route || move?.status !== 'verified' || move.operation !== 'github-project-status' ||
        move.work.projectId !== store.project.id || move.work.kind !== 'delivery' || move.work.id !== job.id || move.attemptId !== job.id || move.target !== route.project + ':' + route.item ||
        !isDeepStrictEqual(payload, {project:route.project,item:route.item,field:route.field,option:route.block}) ||
        field?.item !== route.item || field.option !== route.block || !field.revision)
        return;
    return move;
}

export function verifyStoppedCardBlockReceipt(store: Store, job: TicketJob, card: NonNullable<TicketJob['stoppedCard']>) {
    if (!blockWithVerifiedReceipt(store, job, card))
        throw new Error('Missing settled board move and comment for the original stopped card.');
}

export function hasVerifiedWithheldBlock(store: Store, job: TicketJob, card: NonNullable<TicketJob['stoppedCard']>) {
    const move = blockWithVerifiedReceipt(store, job, card);
    return !!move && matchesDispatchedBlockIntent(store, job, card, move);
}

export function requireVerifiedWithheldBlock(store: Store, job: TicketJob, card: NonNullable<TicketJob['stoppedCard']>) {
    if (!hasVerifiedWithheldBlock(store, job, card))
        throw new Error('Missing settled board move and comment for the original stopped card.');
}

/** Verify the saved Block receipt and the settled comment outcome. */
export function verifyStoppedCardReceipts(store: Store, job: TicketJob, issue: string, card: NonNullable<TicketJob['stoppedCard']>) {
    const comment = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':stopped-card:' + card.id + ':comment'));
    if (card.commentWithheld === true && !comment?.dispatchedAt &&
        issue === `https://github.com/${card.repository}/issues/${job.key.slice(3)}`) {
        requireVerifiedWithheldBlock(store, job, card);
        return;
    }
    verifyStoppedCardBlockReceipt(store, job, card);

    const posted = comment?.receipt as {id?:number;url?:string} | null;
    if (comment?.status !== 'verified' || comment.operation !== 'github-issue-comment' || comment.work.projectId !== store.project.id || comment.work.kind !== 'delivery' || comment.work.id !== job.id ||
        comment.attemptId !== job.id || comment.target !== issue || !Number.isSafeInteger(posted?.id) ||
        posted!.url !== issue + '#issuecomment-' + posted!.id)
        throw new Error('Missing settled board move and comment for the original stopped card.');
}
