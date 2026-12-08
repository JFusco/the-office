import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { activeEffectId } from '../../harness/effect';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { hasStatusWriteReceipt, verifyStatusWrite } from '../../board/status-write-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { pushAnchor, sealedRefresh } from '../published-target/history';
import { boundDraftRecord } from '../unsent-draft/resume';
import { checkPublishedRefs } from '../unsent-draft/published-refs';
import { recoveredReviewLane } from '../unsent-draft/review-lane';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { inspectRetainedEffects } from './effects';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** A registered final move is the original draft's write. Only its Effect can settle here. */
export async function readRetainedFinalBoard(delivery: GitHubDelivery, job: TicketJob, head: string, guard: () => void) {
    const { store, execute } = delivery;
    const draft = job.unsentDraftRecovery, refresh = job.staleDraftRefresh, episode = job.publishedTargets?.at(-1);
    if (!draft?.push || !refresh?.writerStep || !refresh.reviewStep || !episode || episode.supersededAt ||
        head !== job.head || draft.input.head !== head || !draft.card.route)
        throw new Error('The stopped published-target draft has no independently reviewed final write.');
    const route = draft.card.route;
    const board = activeEffectId(store, `harness:${job.id}:draft:${head}:in-review:lane:${route.item}`), push = draft.push.id;
    const original = store.getEffect(board);
    const row = job.boardUpdates?.filter(r => r.uncertainEffect === board);
    if (draft.failure?.uncertainIntent !== board || !original || !['uncertain','dispatching','verified'].includes(original.status) ||
        row?.length !== 1 || row[0].status !== 'uncertain' || row[0].stage !== 'draft' || row[0].head !== head ||
        row[0].project !== route.project || row[0].item !== route.item || row[0].field !== route.field ||
        row[0].option !== (original.payload as { option?: string })?.option)
        throw new Error('The draft did not stop on this exact dispatched final board write.');
    const before = digest(job);
    const current = () => {
        guard();
        if (digest(job) !== before || boundDraftRecord(store, job) !== draft || episode.input.job !== job.id ||
            episode.input.pr !== job.pr || episode.input.stop !== draft.input.stop ||
            refresh.input.head !== episode.input.baseline || refresh.input.published !== episode.input.published ||
            refresh.input.target !== episode.input.target || refresh.input.snapshot !== episode.input.snapshot ||
            draftLaneReceipt(store, job, true).revision !== episode.input.revision || draft.claim !== draft.push!.claim ||
            refresh.writerClaim === refresh.reviewClaim || !isDeepStrictEqual(draft.originalStop, job.stop))
            throw new Error('The original final-board subject or accepted stages changed.');
        sealedRefresh(store, job, refresh, job.steps.length);
        for (const [offset, claim] of [refresh.writerClaim, refresh.reviewClaim].entries()) {
            const workers = store.state.workLog?.filter(w => w.claimId === claim) || [];
            const step = job.steps.at(offset - 2)!;
            if (workers.length !== 1 || workers[0].id !== step.workerId || step.result.outcome !== 'passed' ||
                step.result.commit !== head || !isDeepStrictEqual(continuationWorkerProof(store, job, workers[0], offset === 1, job.worktree).result, step.result))
                throw new Error('The original native writer or independent review changed.');
        }
        pushAnchor(store, job, head, push);
        assertFieldSettled(store, route, board, row[0]);
        const effects = inspectRetainedEffects(store, job, head, {board, push});
        // Only the originating reader may advance this one status while another observer is in flight.
        return digest(effects.map(e => e.id === board ? { ...e, status: 'read-back', verifiedAt: '', error: '' } : e));
    };
    const fingerprint = current();
    const stable = () => {
        if (current() !== fingerprint) throw new Error('The original board Effect or its subject changed during read-back.');
    };
    const verify = async () => {
        stable();
        await verifyRepairCandidate(store.project, job, execute);
        await checkPublishedRefs(store, job, execute);
        stable();
    };
    await verify();
    const beforeSettlement = async () => {
        await verify();
        const target = { project: route.project, field: route.field, item: route.item, option: row[0].option };
        if (!hasStatusWriteReceipt(original.receipt, target, board) || !await verifyStatusWrite(store, execute, target, original.receipt))
            throw new Error('The original board field changed during read-back.');
        stable();
    };
    await recoveredReviewLane(store, job, execute, stable, true, false, beforeSettlement);
    stable();
    const effect = store.getEffect(board);
    if (effect?.status !== 'verified' || !isDeepStrictEqual(effect.receipt, original.receipt))
        throw new Error('The original final board receipt is unverified.');
    return { effect: board, head, status: effect.status, receipt: effect.receipt };
}
