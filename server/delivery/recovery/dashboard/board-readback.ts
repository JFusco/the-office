import { isDeepStrictEqual } from 'node:util';
import { hasStatusWriteReceipt, verifyStatusWrite, type StatusTarget } from '../../board/status-write-receipt';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

/** Only a recorded mutation result for this exact job and field is eligible for native read-back. */
export function originalBoardWrite(job: TicketJob, effect: EffectIntent) {
    if (effect.work.kind !== 'delivery' || effect.work.id !== job.id || effect.attemptId !== job.id ||
        !effect.dispatchedAt || effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status') return;
    const payload = effect.payload as Partial<StatusTarget> | null, target = job.boardUpdates?.[0];
    if (!target || !payload || !payload.option || payload.project !== target.project || payload.field !== target.field || payload.item !== target.item ||
        effect.target !== target.project + ':' + target.item) return;
    const operation = (effect.expectedState as { key?: string } | null)?.key;
    if (!operation || effect.id !== 'harness:' + job.id + ':' + operation) return;
    const card = job.stoppedCard;
    const stopped = card?.route && (operation === 'stopped-card:' + card.id + ':block' && payload.option === card.route.block ||
        operation === 'stopped-card:' + card.id + ':return' && payload.option === card.route.source);
    const lane = job.boardUpdates?.some(row => row.uncertainEffect === effect.id && operation.endsWith(':lane:' + row.item) &&
        row.item === payload.item && row.field === payload.field && row.project === payload.project && row.option === payload.option);
    if (!stopped && !lane) return;
    const route = { project: target.project, item: target.item, field: target.field, option: payload.option };
    if (hasStatusWriteReceipt(effect.receipt, route, effect.id)) return { route, receipt: effect.receipt };
}

/** The protected intent is never dispatched here. An unmatched read leaves the original writer and record intact. */
export async function settleOriginalBoard(delivery: GitHubDelivery, job: TicketJob, effect: EffectIntent, guard: () => void) {
    const proof = originalBoardWrite(job, effect);
    if (!proof) throw new Error('Missing original native board mutation response');
    const settled = await reconcileGitHubWrite(delivery.store, effect.id, async saved => {
        guard();
        if (!isDeepStrictEqual(saved, effect)) throw new Error('The original board intent changed');
        const verified = await verifyStatusWrite(delivery.store, delivery.execute, proof.route, proof.receipt);
        guard();
        return { verified, receipt: proof.receipt };
    });
    if (!settled) throw new Error('The original field revision is unsettled; preserve the job and current board');
}
