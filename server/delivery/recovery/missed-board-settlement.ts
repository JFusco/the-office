import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../store/readback-evidence';
import { currentAssignment } from '../../workers/assignment-context';
import { assertBlockedBoardWork } from './board-block-proof';
import { assertBoardAdmissionClaim } from './board-block-history';
import { observeMissedBoard } from './missed-board-preflight';
import { assertFieldSettled } from '../stopped-card/board-write';
import { workKey, type EffectIntent, type HarnessRequest, type TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { Store } from '../../store/store';

export function boardMissRequest(store: Store, job: TicketJob) {
    return store.state.coordination?.requests?.find(r => r.key === job.key && r.status === 'completed' &&
        r.boardMissSettlement && r.boardPreflightId?.startsWith('board-preflight:' + job.id + ':'));
}

/** A replacement job can share the issue and head. Only the original writer needs this proof. */
export function requireMissedProof(store: Store, job: TicketJob) {
    if (job.stage !== 'update-base') return;
    const request = boardMissRequest(store, job), proof = job.baseBoardPreflight;
    if (request && request.head === job.head && (!proof?.missed || proof.acceptedHead || proof.requestId !== request.id))
        throw Error('The settled board miss lost its recovery proof');
}

/** Bind the accepted commit to the original settlement and its reserved writer. */
export function missedBoardAcceptanceDigest(settlement: NonNullable<HarnessRequest['boardMissSettlement']>, acceptedHead: string) {
    return digest([settlement.effectDigest, settlement.proofDigest, settlement.writer, acceptedHead]);
}

/** Only the preserved original, terminal miss is excluded. Unrelated rejections stay blocking. */
export function missedBoardSettlement(store: Store, job: TicketJob, effect: EffectIntent) {
    const proof = job.baseBoardPreflight, missed = proof?.missed;
    if (!proof || !missed || !effect || effect.id !== missed.update.uncertainEffect || effect.status !== 'rejected' ||
        effect.operation !== 'github-project-status' || effect.work.id !== job.id || effect.work.kind !== 'delivery' ||
        effect.work.projectId !== store.project.id || !effect.notLandedAt || effect.notLandedAt !== missed.settledAt ||
        proof.key !== job.key || proof.pr !== job.pr || proof.repository !== store.project.repository) return;
    const requests = store.state.coordination?.requests?.filter(r => r.id === proof.requestId) ?? [];
    const [request] = requests;
    const { acceptedHead, ...original } = proof;
    if (requests.length !== 1 || request.status !== 'completed' || request.action !== 'reconcile-base-update' ||
        request.key !== job.key || request.head !== proof.head || request.boardMiss?.effect !== effect.id ||
        request.boardPreflightId !== request.boardMiss.preflight || request.boardMiss.target !== proof.target ||
        request.boardMissSettlement?.effectDigest !== digest(effect) || request.boardMissSettlement.proofDigest !== digest(original)) return;
    if (boardMissRequest(store, job) !== request) return;
    // Later stages have a different head. Check the reader against the saved preflight head.
    assertBoardAdmissionClaim(store, { ...job, head: proof.head }, request, missed.claim, proof.stopAt);
    const settlement = request.boardMissSettlement;
    if (acceptedHead ? !settlement.writer || settlement.acceptedDigest !== missedBoardAcceptanceDigest(settlement, acceptedHead) :
        settlement.acceptedDigest !== undefined) return;
    return settlement;
}

/** Bind the next writer to the original recovery even across a process restart. */
export async function verifyMissedBoard(delivery: GitHubDelivery, job: TicketJob, guard: () => void, final: boolean) {
    const { store } = delivery, proof = job.baseBoardPreflight!, { update, episode } = proof.missed!;
    const check = () => {
        guard();
        assertBlockedBoardWork(store, job);
        const effect = store.getEffect(update.uncertainEffect!);
        const settlement = effect && missedBoardSettlement(store, job, effect);
        if (!settlement || settlement.writer || job.stoppedCard?.id !== episode || job.stoppedCard.phase !== 'released' ||
            job.stoppedCard.humanMoved || job.parked || job.boardUpdates?.some(u => u.status !== 'verified'))
            throw Error('The original board miss needs its unspent settlement and unchanged stop');
        return settlement;
    };
    check();
    const live = await observeMissedBoard(delivery, job, update, proof.target);
    if (live.event !== proof.event || !isDeepStrictEqual(live.cards, proof.cards)) throw Error('The preserved board revisions changed');
    await delivery.sessionBridge?.refresh();
    store.transaction(() => {
        const settlement = check();
        const owner = delivery.sessionBridge?.forProject(store, job.key);
        if (!owner?.fresh || !owner.complete || owner.ownership.status !== 'clear' ||
            owner.project !== store.project.id || owner.key !== job.key) throw Error('Fresh clear ownership required after board read-back');
        if (!final) return;
        const effects = (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(
            workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[]).map(row => JSON.parse(row.body) as EffectIntent);
        if (effects.some(e => e.id !== update.uncertainEffect && e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt)))
            throw Error('An original external Effect remains unsettled');
        for (const card of proof.cards)
            assertFieldSettled(store, { project: proof.project, field: proof.field, item: card.item }, update.uncertainEffect!);
        const claim = currentAssignment()?.claim;
        if (!claim || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.stage !== 'update-base')
            throw Error('The conflict writer needs its running claim');
        settlement.writer = claim.id;
        store.save();
    });
}
