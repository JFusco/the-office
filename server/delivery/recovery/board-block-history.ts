import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob, type WorkClaim } from '../../../src/shared';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { deliveryInputSha256 } from '../../github/github-context';
import { shown } from '../parking/metadata-park-words';
import { retiredStageClaim } from './published-target/retired-claim';
import { boardPreflightHistory, assertNoBoardPreflightWriter } from './board-preflight-history';
import { blockEffects, type BlockReadPhase } from './board-block-effects';

const refusal = 'Error: Complete fresh clear original-issue ownership is required';
const prefix = 'board-preflight-block:';

/** This identity survives ineligible polls and a refused continuation. */
export function blockedBoardId(job: TicketJob) {
    const proof = job.baseBoardPreflight, card = job.stoppedCard;
    if (proof && !proof.acceptedHead && job.stage === 'update-base' && card?.id &&
        (proof.blockedContinuation || job.status === 'blocked' && job.detail === refusal))
        return prefix + job.id + ':' + digest([proof.requestId, card.id, card.stop]);
}

function completedRequestClaim(store: Store, request: string) {
    const work = { projectId: store.project.id, kind: 'reconciliation' as const, id: request };
    const rows = store.db.prepare('SELECT id,status,body FROM work_claims WHERE work_key=?').all(workKey(work)) as
        { id: string; status: string; body: string }[];
    const claim: WorkClaim | undefined = rows.length === 1 ? JSON.parse(rows[0].body) : undefined;
    if (!claim || rows[0].id !== claim.id || rows[0].status !== 'completed' || claim.status !== 'completed' ||
        claim.lane !== 'delivery' || claim.stage !== 'reconcile-base-update' || !isDeepStrictEqual(work, claim.work) ||
        !(Date.parse(claim.claimedAt) <= Date.parse(claim.endedAt)))
        throw new Error('The completed claim for the original board recovery is required');
    return claim;
}

/** Re-read the historical request, delivery claim, steps and Effects at every authority handoff. */
export function blockedBoardHistory(store: Store, job: TicketJob, phase: BlockReadPhase) {
    const proof = job.baseBoardPreflight, card = job.stoppedCard, route = card?.route;
    const saved = proof?.blockedContinuation, stop = saved?.stop ?? job.stop, detail = saved?.detail ?? job.detail;
    if (!proof || proof.acceptedHead || !card || !route || !stop || stop.kind !== 'unclassified' || detail !== refusal ||
        !saved && (job.status !== 'blocked' || card.phase !== 'commented') || saved?.refusal || saved?.writerClaim ||
        card.stop !== JSON.stringify(['update-base', job.head, stop.at]) || card.stage !== 'update-base' || card.humanMoved ||
        card.reason !== shown(detail, 2, 480) || card.repository !== store.project.repository || card.repository !== proof.repository ||
        job.stage !== 'update-base' || proof.key !== job.key || proof.pr !== job.pr || proof.branch !== job.branch ||
        proof.head !== job.head || proof.worktree !== job.worktree || proof.stepCount !== job.steps.length ||
        proof.targetRef !== store.project.target || !/^[a-f0-9]{40}$/.test(proof.target) || !proof.event || proof.cards.length !== 2 ||
        route.project !== proof.project || route.field !== proof.field || route.item !== proof.movedItem || route.source !== proof.option ||
        !route.block || route.source === route.block || proof.cards.find(c => c.item === route.item)?.option !== proof.option)
        throw new Error('The original pre-writer ownership stop or board preflight changed');
    const moves = job.boardUpdates?.filter(m => m.item === route.item && m.at === proof.dispatchAt);
    if (moves?.length !== 1 || job.boardUpdates?.some(m => m.status !== 'verified')) throw new Error('The original board updates are incomplete');
    const [{ project, item, field, option, head, at }] = moves;
    if (project !== route.project || field !== route.field || option !== route.source || head !== job.head ||
        moves[0].stage !== 'update-base' || moves[0].target !== 'In progress') throw new Error('The recovered board update changed');
    const originalStop = { kind: 'uncertain-effect' as const, at: proof.stopAt };
    const originalId = `board-preflight:${job.id}:${digest({ moves: [{ project, item, field, option, head, at }], stop: originalStop, stepCount: job.steps.length })}`;
    const requests = store.state.coordination?.requests?.filter(r => r.id === proof.requestId);
    const original = requests?.[0];
    if (!original || requests!.length !== 1 || original.action !== 'reconcile-base-update' || original.status !== 'completed' ||
        original.key !== job.key || original.head !== head || original.lane !== 'delivery' || original.boardPreflightId !== originalId)
        throw new Error('The completed original board-preflight request binding changed');
    if (saved) {
        const bound = store.state.coordination?.requests?.filter(r => r.id === saved.request || r.boardPreflightId === saved.id);
        const admitted = bound?.[0];
        if (bound?.length !== 1 || !admitted || admitted.id !== saved.request || admitted.boardPreflightId !== saved.id ||
            admitted.key !== job.key || admitted.head !== proof.head || admitted.lane !== 'delivery' ||
            admitted.action !== 'reconcile-base-update' || admitted.status !== 'completed')
            throw new Error('The consumed continuation no longer has its completed bound request');
    }
    const requestClaim = completedRequestClaim(store, original.id);
    if (!(Date.parse(proof.stopAt) <= Date.parse(original.requestedAt) && Date.parse(original.requestedAt) <= Date.parse(requestClaim.claimedAt)))
        throw new Error('Original board recovery chronology changed');
    const stopTime = Date.parse(stop.at);
    const claims = (store.db.prepare('SELECT id,body FROM work_claims WHERE work_key=?').all(
        workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { id: string; body: string }[]).filter(row => {
        const claim: WorkClaim = JSON.parse(row.body);
        return claim.stage === 'update-base' && Date.parse(claim.claimedAt) <= stopTime && stopTime <= Date.parse(claim.endedAt);
    });
    if (claims.length !== 1) throw new Error('The original pre-writer stop needs one exact delivery claim');
    const claim = retiredStageClaim(store, job, 'update-base', claims[0].id);
    if (claim.status !== 'completed' || !(Date.parse(requestClaim.endedAt) < Date.parse(claim.claimedAt)))
        throw new Error('The stopped delivery claim does not follow the original board recovery');
    assertNoBoardPreflightWriter(store, job, proof.dispatchAt);
    if (!boardPreflightHistory(store, job, moves, originalStop).length) throw new Error('Original accepted base-update history is missing');
    const effects = blockEffects(store, job, phase);
    if (!(Date.parse(claim.endedAt) <= Date.parse(effects.block.at) &&
          Date.parse(requestClaim.endedAt) <= Date.parse(effects.sibling.at) && Date.parse(effects.sibling.verifiedAt) <= stopTime))
        throw new Error('Stopped board Effect chronology changed');
    const { blockedContinuation, ...originalProof } = proof;
    const history = digest([originalProof, original, requestClaim, claim, job.steps, job.repairCycle, job.writerRestarts,
        job.repairRelease, job.retry, job.admittedAssignees, job.approach, job.decisions, job.boardUpdates, route, effects.block, effects.sibling, deliveryInputSha256(store, job.key)]);
    if (saved && (typeof saved.blockEvent !== 'string' || !saved.blockEvent.trim() || saved.id !== blockedBoardId(job) || saved.episode !== card.id || saved.claim !== claim.id ||
        saved.blockEffect !== effects.block.id || saved.siblingEffect !== effects.sibling.id || saved.history !== history))
        throw new Error('The saved pre-writer continuation evidence changed');
    return { history, claim: claim.id, stop, detail, ...effects };
}
