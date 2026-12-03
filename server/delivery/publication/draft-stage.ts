import { EffectUncertainError } from '../../store/effects';
import { verifiedFreshPush } from '../recovery/fresh-target/push';
import { checkFreshTarget, verifyFreshTarget } from '../recovery/fresh-target/verify';
import { checkPublishedRefs } from '../recovery/unsent-draft/published-refs';
import { assertRefreshEvidence } from '../recovery/stale-draft/evidence';
import { assertBoundDraft, assertRecoveredDraftAuthority } from '../recovery/unsent-draft/resume';
import { assertIssueOwner } from '../stopped-card/issue-owner';
import { assertDraftLane } from '../recovery/unsent-draft/facts';
import { IncompleteCardStatusRead } from '../board/project-graphql';
import { readFinalMove } from '../recovery/unsent-draft/read-final-move';
import { recoveredReviewLane } from '../recovery/unsent-draft/review-lane';
import { deliveryHumanHeld } from '../harness/delivery-authority';
import { moveLane } from '../board/move-lane';
import { harnessStageResult, receipt } from '../harness/stage-result';
import { assertDeliveryMayMutate } from '../harness/guards';
import { publishCandidate } from './publish-pr';
import { readPublication } from './read-command';
import { appSelected } from '../../github/identity/office-authors';
import { activeRetry } from '../attempts/retry-binding';
import { boardRecoveryDraft } from './board-recovery-draft';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { StatusTarget } from '../board/status-write-receipt';

import { freshReviewMoveId, recordFinalReviewConflict } from '../recovery/fresh-target/final-move';
export { freshReviewMoveId };

function assertFreshReviewReadAllowed(store: Store, job: TicketJob, id: string) {
    if (deliveryHumanHeld(store, job)) throw new EffectUncertainError(id, 'Explicit human hold defers final board read-back');
    if (store.state.paused || store.state.draining) throw new EffectUncertainError(id, 'Final board read-back waits while paused or draining');
}

/** A sent lane change can be settled from its original receipt even after authority to advance is lost. */
export async function reconcileFreshReviewMove(delivery: GitHubDelivery, job: TicketJob) {
    const { store, execute } = delivery, episode = job.freshTarget!;
    const id = freshReviewMoveId(job), effect = store.getEffect<Partial<StatusTarget>>(id), route = episode.card.route!;
    if (effect && !effect.dispatchedAt) {
        if (effect.status === 'prepared') throw new Error('The original final In review move was prepared but never dispatched before interruption');
        if (effect.status === 'rejected') throw new Error('The original final In review move was refused before dispatch: ' + effect.error);
    }
    if (!effect?.dispatchedAt || !['dispatching', 'uncertain'].includes(effect.status)) return;
    const option = effect.payload?.option;
    if (job.head !== episode.integrated || episode.input.job !== job.id || episode.input.pr !== job.pr ||
        episode.project !== store.project.id || episode.repository !== store.project.repository ||
        route.item !== job.stoppedCard?.route?.item || typeof option !== 'string' || !option || episode.returned !==
        'harness:' + job.id + ':stopped-card:' + episode.card.id + ':return')
        throw new Error('The registered final review move changed identity');
    if (effect.freshReviewConflict)
        throw new Error('A previous independent Status read conflicted with the original final move');
    if (effect.firstVerification === 'returned-false')
        throw new EffectUncertainError(id, 'The first independent Status read conflicted with the original final move', true);
    const read: typeof execute = async (...args) => {
        assertFreshReviewReadAllowed(store, job, id);
        try { return await execute(...args); }
        catch (error) { throw new EffectUncertainError(id, String(error)); }
    };
    try {
        await readFinalMove(store, job, `draft:${job.head}:in-review`,
            { project: route.project, item: route.item, field: route.field, option }, read,
            async () => { assertFreshReviewReadAllowed(store, job, id); }, 'In review', (saved, live) => {
                assertFreshReviewReadAllowed(store, job, id);
                recordFinalReviewConflict(store, job, episode, saved, live);
            });
    } catch (error) {
        if (error instanceof IncompleteCardStatusRead) throw new EffectUncertainError(id, error.message);
        throw error;
    }
}

/** The start-of-draft provenance read: the operator's viewer, or a repository read an installation token can answer. */
export const draftProvenanceRead = (delivery: GitHubDelivery, job: TicketJob, root: string) =>
    readPublication(delivery.store, delivery.execute, job, root, appSelected(delivery.store, 'git-push') ? 'repository' : 'viewer');

/**
 * Model-free `draft`: publish the verified candidate and move its cards to In review, each card move one Effect bound
 * to this stage, head and lane. An automatic retry entered its claim with the provenance read already made; a
 * board recovery only reads its publication and cards back (`board-recovery-draft.ts`).
 */
export async function harnessDraft(delivery: GitHubDelivery, job: TicketJob, root: string): Promise<StageResult> {
    const { store, execute } = delivery, retry = activeRetry(job);
    if (retry?.mode === 'board') return boardRecoveryDraft(delivery, job, root);
    if (retry?.mode !== 'draft') await draftProvenanceRead(delivery, job, root);
    const publication = await publishCandidate(store, execute, delivery.jobs, job, root, delivery);
    const head = job.head;
    const recovery = job.unsentDraftRecovery;
    const settleGuard = () => {
        if (fresh) checkFreshTarget(delivery,job,finalId);
        else assertRecoveredDraftAuthority(store,job,head,recovery);
    };
    const currentVerdict = () => {
        if (recovery && !recovery.completedAt) {
            assertBoundDraft(store, job);
            if (job.staleDraftRefresh) assertRefreshEvidence(store, job, true);
        }
    };
    const fresh=job.freshTarget?.phase==='finish-draft'?job.freshTarget:undefined;
    const finalId = fresh && freshReviewMoveId(job);
    const verifyFresh=async(ownId?:string)=>{
        if (!fresh) return;
        if (verifiedFreshPush(store,job)!==fresh.verifiedPush || !fresh.returned) throw new Error('The verified publication or return changed');
        await verifyFreshTarget(delivery,job,head,'published',ownId ?? finalId);
    };
    const beforeCardWrite = fresh ? async(item:string,ownId:string)=>{
        if (item!==fresh.card.route!.item) throw new Error('The original issue card changed');
        if (ownId !== finalId) throw new Error('Only the original final In review Effect may be admitted');
        await verifyFresh(ownId);
        await assertDraftLane(store,job,execute,true,ownId);
        checkFreshTarget(delivery, job, ownId);
    } : recovery && !recovery.completedAt ? async (item: string, ownId: string) => {
        if (job.staleDraftRefresh && item !== recovery.card.route!.item) throw new Error('The approved issue card changed');
        await checkPublishedRefs(store, job, execute);
        await assertIssueOwner(store, execute, job);
        if (item === recovery.card.route!.item) await assertDraftLane(store, job, execute, true, ownId);
        settleGuard();
        currentVerdict();
    } : undefined;
    const admittedLane = beforeCardWrite && await recoveredReviewLane(store, job, execute, settleGuard);
    currentVerdict();
    const guard = () => assertDeliveryMayMutate(store, delivery.jobs, job, head);
    const boundIssue = admittedLane && { target: admittedLane.target, assertCurrent: settleGuard,
        verify: async () => {
            if (fresh) await verifyFresh();
            else await checkPublishedRefs(store, job, execute);
            await assertIssueOwner(store, execute, job);
            await recoveredReviewLane(store, job, execute, settleGuard, true);
            settleGuard();
        } };
    // Let the mutation reply reach Effects before applying the hold to its independent Status read.
    const moveExecute: typeof execute = finalId ? async (program, args, options) => {
        const effect = options?.readOnly && store.getEffect(finalId);
        if (!effect || effect.status !== 'dispatching' || !effect.receipt) return execute(program, args, options);
        assertFreshReviewReadAllowed(store, job, finalId);
        const result = await execute(program, args, options);
        assertFreshReviewReadAllowed(store, job, finalId);
        return result;
    } : execute;
    const lane = await moveLane(store, moveExecute, job, 'In review', guard, fresh || job.staleDraftRefresh && beforeCardWrite ? 0 : publication.pr,
        { id: admittedLane?.id ?? `draft:${head}:in-review`, boundIssue, beforeCardWrite });
    const boardUrl = store.project.githubProject?.url || '';
    const result = harnessStageResult(job, root, {
        stage: 'draft', commit: job.head, prId: publication.pr,
        summary: `${publication.created ? 'Opened draft' : 'Updated'} PR #${publication.pr} at ${job.head.slice(0, 7)}${publication.pushed ? ' after one push' : ''}; card ${lane || 'unchanged'}.`,
        receipts: [receipt('draft-pr', 'github-pr-publish', publication.url, `PR #${publication.pr} head ${job.head} read back`), ...(lane ? [receipt('board-status', `board ${lane}`, boardUrl, `${lane} read back`)] : [])],
        evidence: { publication, lane },
    });
    if (admittedLane) settleGuard();
    if (job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt) job.unsentDraftRecovery.completedAt = store.clock.now().toISOString();
    return result;
}
