import { isDeepStrictEqual } from 'node:util';
import type { StoppedCard } from '../../../../src/contracts/stopped-card';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import type { Execute } from '../../board/project-graphql';
import { readReviewAttempt } from '../../pipeline/technical-review/receipt-store';
import { priorMove } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';

export function recoveredReviewCardId(store: Store, job: TicketJob) {
    if (job.stage !== 'update-base' || job.repairCycle?.sourceStage !== 'review') return;
    const step = [...job.steps].reverse().find(item => item.stage === 'review' && item.result.commit === job.head);
    const attempt = step?.workerId && readReviewAttempt(store.db, store.project.id, step.workerId);
    if (attempt && attempt.job === job.id && attempt.recovery?.attemptId === attempt.id &&
        attempt.recovery.resultSha256 === attempt.completion?.resultSha256) return attempt.recovery.stoppedCardId;
}

/** The scheduler must keep Alex waiting when the stopped card return was skipped or changed. */
export async function verifyRecoveredReviewCardReturn(store: Store, execute: Execute, job: TicketJob, card: StoppedCard) {
    const route = card.route, effect = priorMove(store, job, card, true);
    const receipt = effect?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (!route || card.humanMoved || effect?.status !== 'verified' || !effect.dispatchedAt ||
        effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status' ||
        effect.work.projectId !== store.project.id || effect.work.kind !== 'delivery' || effect.work.id !== job.id ||
        effect.attemptId !== job.id || effect.target !== route.project + ':' + route.item ||
        !isDeepStrictEqual(effect.expectedState, { key: `stopped-card:${card.id}:return` }) ||
        !isDeepStrictEqual(effect.payload, { project: route.project, item: route.item, field: route.field, option: route.source }) ||
        receipt?.item !== route.item || receipt.option !== route.source || !receipt.revision)
        throw new Error('The original technical-review card return has no verified Effect receipt');
    const current = await statusRevision(store, execute, route.item, route.field);
    if (current.option !== receipt.option || current.revision !== receipt.revision)
        throw new Error('The returned technical-review card changed before Alex could start');
}
