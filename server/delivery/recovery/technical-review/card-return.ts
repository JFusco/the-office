import { isDeepStrictEqual } from 'node:util';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import type { Execute } from '../../board/project-graphql';
import { activeEffectId } from '../../harness/effect';
import { readReviewAttempt } from '../../pipeline/technical-review/receipt-store';
import { statusRevision } from '../../stopped-card/status-revision';

export function recoveredReviewCardId(store: Store, job: TicketJob) {
    if (job.stage !== 'update-base' || job.repairCycle?.sourceStage !== 'review') return;
    const step = [...job.steps].reverse().find(item => item.stage === 'review' && item.result.commit === job.head);
    const attempt = step?.workerId && readReviewAttempt(store.db, store.project.id, step.workerId);
    if (attempt && attempt.job === job.id && attempt.recovery?.attemptId === attempt.id &&
        attempt.recovery.resultSha256 === attempt.completion?.resultSha256) return attempt.recovery.stoppedCardId;
}

function verifiedCardMove(store: Store, job: TicketJob, cardId: string, move: 'block' | 'return') {
    const key = `stopped-card:${cardId}:${move}`;
    const effect = store.getEffect<{ project: string; item: string; field: string; option: string }>(
        activeEffectId(store, `harness:${job.id}:${key}`));
    const payload = effect?.payload;
    const receipt = effect?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (effect?.status !== 'verified' || !effect.dispatchedAt || !payload ||
        effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status' ||
        effect.work.projectId !== store.project.id || effect.work.kind !== 'delivery' || effect.work.id !== job.id ||
        effect.attemptId !== job.id || effect.target !== `${payload.project}:${payload.item}` ||
        !isDeepStrictEqual(effect.expectedState, { key }) ||
        ![payload.project, payload.item, payload.field, payload.option].every(value => typeof value === 'string' && value) ||
        receipt?.item !== payload.item || receipt.option !== payload.option || typeof receipt.revision !== 'string' || !receipt.revision) return;
    return { payload, receipt };
}

/** The original Block receipt still binds the issue card after a later stop replaces the saved episode. */
export function hasRecoveredReviewCardReturn(store: Store, job: TicketJob, cardId: string): boolean {
    const blocked = verifiedCardMove(store, job, cardId, 'block')?.payload;
    const returned = verifiedCardMove(store, job, cardId, 'return')?.payload;
    return !!blocked && !!returned && blocked.project === returned.project && blocked.item === returned.item &&
        blocked.field === returned.field && blocked.option !== returned.option;
}

/** The scheduler must keep Alex waiting when the original stopped card return was skipped or changed. */
export async function verifyRecoveredReviewCardReturn(store: Store, execute: Execute, job: TicketJob, card: StoppedCard) {
    const route = card.route, returned = verifiedCardMove(store, job, card.id, 'return');
    if (!route || card.humanMoved || !returned ||
        !isDeepStrictEqual(returned.payload, { project: route.project, item: route.item, field: route.field, option: route.source }))
        throw new Error('The original technical-review card return has no verified Effect receipt');
    const { receipt } = returned;
    const current = await statusRevision(store, execute, route.item, route.field);
    if (current.option !== receipt.option || current.revision !== receipt.revision)
        throw new Error('The returned technical-review card changed before Alex could start');
}
