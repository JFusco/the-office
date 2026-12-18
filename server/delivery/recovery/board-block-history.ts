import { isDeepStrictEqual } from 'node:util';
import { workKey, type HarnessRequest, type TicketJob, type WorkClaim } from '../../../src/shared';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { deliveryInputSha256 } from '../../github/github-context';
import { shown } from '../parking/metadata-park-words';
import { retiredStageClaim } from '../harness/retired-stage-claim';
import { boardPreflightHistory, assertNoBoardPreflightWriter } from './board-preflight-history';
import { blockEffects, type BlockReadPhase } from './board-block-effects';

const refusal = 'Error: Complete fresh clear original-issue ownership is required';
const prefix = 'board-preflight-block:';

export function blockedBoardEpisodeId(job: TicketJob) {
    const proof = job.baseBoardPreflight, card = job.stoppedCard;
    if (proof && !proof.acceptedHead && job.stage === 'update-base' && card?.id)
        return prefix + job.id + ':' + digest([proof.requestId, card.id, card.stop]);
}

/** Locate the consumed request even if the job lost its preflight. This read can only withhold work. */
export function completedBoardContinuation(store: Store, job: TicketJob) {
    const card = job.stoppedCard;
    if (job.stage !== 'update-base' || !card?.id || card.stage !== 'update-base') return;
    const requests = store.state.coordination?.requests || [];
    const matches = requests.filter(r => r.action === 'reconcile-base-update' && r.status === 'completed' &&
        r.key === job.key && r.head === job.head);
    for (const request of matches) {
        if (!request.boardPreflightId?.startsWith(prefix + job.id + ':')) continue;
        const link = request.boardBlockAdmission;
        if (link && (link.job !== undefined && link.job !== job.id || link.episode !== undefined && link.episode !== card.id ||
            link.pr !== undefined && link.pr !== job.pr || link.branch !== undefined && link.branch !== job.branch ||
            link.worktree !== undefined && link.worktree !== job.worktree || link.stepCount !== undefined && link.stepCount !== job.steps.length)) continue;
        // Older consumed requests have just the digest. Reconstruct it from the completed predecessor and exact card.
        const original = link?.original ?? matches.find(r => r.boardPreflightId?.startsWith('board-preflight:' + job.id + ':') &&
            request.boardPreflightId === prefix + job.id + ':' + digest([r.id, card.id, card.stop]))?.id;
        if (!original || request.boardPreflightId !== prefix + job.id + ':' + digest([original, card.id, card.stop])) continue;
        return request;
    }
}

/** The old receipt encoded the original stop in its card binding, before the request stored a decision copy. */
export function historicalBlockDecision(job: TicketJob) {
    const card = job.stoppedCard;
    if (!card || card.stage !== 'update-base' || card.reason !== shown(refusal, 2, 480)) return;
    try {
        const tuple: unknown = JSON.parse(card.stop);
        if (Array.isArray(tuple) && tuple.length === 3 && tuple[0] === card.stage && tuple[1] === job.head &&
            typeof tuple[2] === 'string' && Number.isFinite(Date.parse(tuple[2])))
            return { stop: { kind: 'unclassified' as const, at: tuple[2] }, detail: refusal };
    } catch { /* An incomplete stop supplies no historical decision. */ }
}

/** The request records exactly which claim admitted it. A completed request can outlive a service restart during claim retirement. */
export function assertBoardAdmissionClaim(store: Store, job: TicketJob, request: HarnessRequest, id: string | undefined, stopAt: string) {
    const row = id ? store.db.prepare('SELECT id,work_key,status,body FROM work_claims WHERE id=?').get(id) as
        { id: string; work_key: string; status: string; body: string } | undefined : undefined;
    const claim: WorkClaim | undefined = row && JSON.parse(row.body);
    const work = { projectId: store.project.id, kind: 'reconciliation' as const, id: request.id };
    if (!row || !claim || row.id !== id || claim.id !== id || row.work_key !== workKey(work) ||
        !isDeepStrictEqual(claim.work, work) || row.status !== claim.status || claim.lane !== 'delivery' ||
        request.lane !== 'delivery' || request.action !== 'reconcile-base-update' || claim.stage !== request.action ||
        request.key !== job.key || request.head !== job.head)
        throw new Error('The original admission needs its exact recorded delivery-lane reconciliation claim');
    const requested = Date.parse(request.requestedAt), began = Date.parse(claim.claimedAt), ended = Date.parse(claim.endedAt);
    const now = store.clock.now().getTime();
    const admitting = request.status === 'working' && claim.status === 'running' && claim.endedAt === '';
    const retired = request.status === 'completed' && ['completed', 'interrupted'].includes(claim.status) && began <= ended && ended <= now;
    if (!(Date.parse(stopAt) <= requested && requested <= began && began <= now && (admitting || retired)))
        throw new Error('The recorded admission claim does not cover the original request in this phase');
}

/** A request-side refusal survives a missing or subsequently restored job proof. */
export function assertBoardContinuation(store: Store, job: TicketJob) {
    const request = completedBoardContinuation(store, job);
    if (!request) return;
    if (job.baseBoardPreflight?.acceptedHead)
        throw new Error('The pending board continuation still has its original head and no accepted update-base result');
    if (request.boardBlockRefusal || request.boardBlockWriterClaim)
        throw new Error('The consumed board recovery needs its original unspent pre-writer proof');
    assertBoardAdmissionBinding(store, job, request);
    return request;
}

/** A spent return still needs the original admission binding to release the local card. */
export function assertBoardAdmissionBinding(store: Store, job: TicketJob, request: HarnessRequest) {
    const proof = job.baseBoardPreflight, saved = proof?.blockedContinuation, link = request.boardBlockAdmission;
    if (!proof || !saved ||
        saved.request !== request.id || saved.id !== request.boardPreflightId || saved.episode !== job.stoppedCard?.id)
        throw new Error('The consumed board recovery needs its original unspent pre-writer proof');
    const bound = store.state.coordination?.requests?.filter(r => r.id === request.id || r.boardPreflightId === request.boardPreflightId);
    if (bound?.length !== 1 || bound[0] !== request || !link || link.job !== job.id ||
        link.episode !== saved.episode || link.original !== proof.requestId || link.pr !== job.pr || link.branch !== job.branch ||
        link.worktree !== job.worktree || link.stepCount !== job.steps.length || link.dispatchAt !== proof.dispatchAt)
        throw new Error('The original admission needs its exact job and request binding');
    const decision = historicalBlockDecision(job);
    if (!decision || !isDeepStrictEqual(link.stop, decision.stop) || link.detail !== decision.detail)
        throw new Error('The copied ownership decision disagrees with its bound stopped-card record');
    assertBoardAdmissionClaim(store, job, request, link.claim, decision.stop.at);
}

/** This identity survives ineligible polls and a refused continuation. */
export function blockedBoardId(job: TicketJob) {
    if (job.baseBoardPreflight?.blockedContinuation || job.status === 'blocked' && job.detail === refusal)
        return blockedBoardEpisodeId(job);
}

export function completedBaseRequestClaim(store: Store, request: string) {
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
    if (saved && !assertBoardContinuation(store, job))
        throw new Error('The consumed continuation no longer has its completed bound request');
    const requestClaim = completedBaseRequestClaim(store, original.id);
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
          Date.parse(claim.claimedAt) <= Date.parse(effects.sibling.at) && Date.parse(effects.sibling.verifiedAt) <= stopTime))
        throw new Error('Stopped board Effect chronology changed');
    const { blockedContinuation, ...originalProof } = proof;
    const history = digest([originalProof, original, requestClaim, claim, job.steps, job.repairCycle, job.writerRestarts,
        job.repairRelease, job.retry, job.admittedAssignees, job.approach, job.decisions, job.boardUpdates, route, effects.block, effects.sibling, deliveryInputSha256(store, job.key)]);
    if (saved && (typeof saved.blockEvent !== 'string' || !saved.blockEvent.trim() || saved.id !== blockedBoardId(job) || saved.episode !== card.id || saved.claim !== claim.id ||
        saved.blockEffect !== effects.block.id || saved.siblingEffect !== effects.sibling.id || saved.history !== history))
        throw new Error('The saved pre-writer continuation evidence changed');
    return { history, claim: claim.id, stop, detail, ...effects };
}
