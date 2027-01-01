import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { holdReason } from '../../office/project-holds';
import { currentAssignment } from '../../workers/assignment-context';
import { assessDeliveryEligibility, resolveDeliveryWork } from '../harness/delivery-authority';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { resolveLane } from '../board/move-lane';
import { verifyRepairCandidate } from '../repairs/delivery-repairs';
import { statusRevision } from '../stopped-card/status-revision';
import { blockedBoardHistory } from './board-block-history';
import type { BlockReadPhase } from './board-block-effects';
import { boardPreflightEvents } from './board-preflight-event';
import { readBoardPreflightCards, readBoardPreflightPR, readBoardPreflightTarget, type BoardPreflightOwnership } from './board-preflight-provider';
import type { Store } from '../../store/store';

/** The final writer reservation and prepared return read the same current cached inventory synchronously. */
export function blockedOwnerRefusal(store: Store, job: TicketJob, value: Awaited<ReturnType<BoardPreflightOwnership>>) {
    if (!value?.complete || !value.fresh || value.project !== store.project.id || value.key !== job.key ||
        value.ownership?.status !== 'clear' || !Array.isArray(value.ownership.matches) || value.ownership.matches.length)
        return 'Complete fresh clear original-issue ownership is required';
}

export function assertBlockedBoardWork(store: Store, job: TicketJob) {
    const work = currentAssignment()?.claim.work;
    const requests = store.state.coordination?.requests || [];
    const own = requests.find(r => work?.kind === 'reconciliation' && r.id === work.id);
    const others = requests.some(r => r !== own && r.key === job.key && ['queued','working'].includes(r.status) &&
        resolveDeliveryWork(store, { projectId: store.project.id, kind: 'reconciliation', id: r.id }).kind !== 'unrelated');
    if (others || store.state.coordination?.jobs?.filter(j => j.status !== 'cancelled' &&
        (j.key === job.key || j.pr === job.pr)).length !== 1 || !assessDeliveryEligibility(store, job, { request: own }).eligible ||
        !store.state.coordination?.enabled || store.state.paused || store.state.draining || holdReason(store.project, job.key) ||
        holdReason(store.project, `GH-${job.pr}`) || job.mergeAttempt || job.mergeCommit || job.mergeIntentId || job.mergeApprovalRequired ||
        job.parked || job.dependsOnPR || job.prerequisites?.length || job.steps.some(step => hasUncertainEffects(step.stage, step.result)) ||
        store.state.workLog?.some(w => (w.requestId === job.id || w.ticket === job.key) && ['running', 'stopping'].includes(w.status)))
        throw new Error('A competing owner, hold, pending work or unsettled result prevents this original continuation');
}

/** Independent reads for Morgan, the card return preflight, and the final writer gate. */
export async function proveBlockedBoard(delivery: GitHubDelivery, job: TicketJob, phase: BlockReadPhase,
    ownership: BoardPreflightOwnership, guard: () => void) {
    const { store, execute } = delivery, proof = job.baseBoardPreflight!, card = job.stoppedCard!;
    const facts = blockedBoardHistory(store, job, phase);
    const check = () => {
        guard();
        assertBlockedBoardWork(store, job);
        if (!isDeepStrictEqual(facts, blockedBoardHistory(store, job, phase))) throw new Error('The original board episode changed during verification');
    };
    const owner = async () => {
        const value = await ownership();
        check();
        const refusal = blockedOwnerRefusal(store, job, value);
        if (refusal) throw new Error(refusal);
    };
    const target = async () => {
        if (await readBoardPreflightTarget(delivery, await readBoardPreflightPR(delivery, job)) !== proof.target)
            throw new Error('The recovered base-update target head changed');
        check();
    };
    check(); await owner(); await target();
    const { field, option, cards } = await readBoardPreflightCards(delivery, job);
    const block = resolveLane(field, 'Block');
    const issue = cards.find(c => c.kind === 'Issue'), pr = cards.find(c => c.kind === 'PullRequest');
    const original = proof.cards.find(c => c.item === proof.movedItem);
    if (!issue || !pr || cards.length !== 2 || !original || issue.id !== original.item ||
        pr.id !== proof.cards.find(c => c.item !== original.item)?.item || field.projectId !== proof.project ||
        field.fieldId !== proof.field || option.id !== proof.option || block.id !== card.route?.block)
        throw new Error('The exact original board and both cards are required');
    const readCards = async () => {
        const current = await statusRevision(store, execute, issue.id, field.fieldId);
        const sibling = await statusRevision(store, execute, pr.id, field.fieldId);
        check();
        if (current.option !== (facts.returned ? option.id : block.id) || current.revision !== (facts.returned ?? facts.block).revision ||
            sibling.option !== option.id || sibling.revision !== facts.sibling.revision)
            throw new Error('An original board Status revision changed');
    };
    await readCards();
    const later = [{ from: option.name, to: block.name, dispatch: facts.block.at, revision: facts.block.revision,
        author: facts.blockAuthor, event: proof.blockedContinuation?.blockEvent }];
    if (facts.returned) later.push({ from: block.name, to: option.name, dispatch: facts.returned.at, revision: facts.returned.revision,
        author: facts.returnAuthor, event: undefined });
    await verifyRepairCandidate(store.project, job, execute);
    await target();
    await owner();
    await readCards();
    const [originalEvent, blockEvent] = await boardPreflightEvents(delivery, issue, { project: proof.project, at: proof.dispatchAt },
        proof.stopAt, option.name, original.revision, later);
    if (originalEvent !== proof.event) throw new Error('The original board Status event changed');
    check();
    return { ...facts, blockEvent };
}
