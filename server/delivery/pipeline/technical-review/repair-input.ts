import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { TechnicalReviewResultSchema } from '../../../workers/stage-result-schema';
import { hasRecoveredReviewCardReturn } from '../../recovery/technical-review/card-return';
import { historicalRepairRefusal } from './assignment';
import { readIssuedReview, readReviewResultBytes } from './completion';
import { readReviewAttempt } from './receipt-store';
import { reviewRepairEvidence } from './repair-evidence';

/** The reserved repair uses the original, private reviewer details under its delivery claim. */
export function technicalReviewRepairInput(store: Store, job: TicketJob) {
    if (job.stage !== 'update-base' || job.repairCycle?.sourceStage !== 'review' || !job.technicalReviewWriter) return;
    const step = job.steps.filter(item => item.stage === 'review' && item.result.commit === job.head).at(-1);
    if (!step?.workerId) return;
    const receipt = readReviewAttempt(store.db, store.project.id, step.workerId);
    if (receipt?.decision?.reason !== 'source-repair-queued' && !receipt?.recovery) return;
    if (receipt.job !== job.id || !receipt.completion) throw new Error('The reserved technical review repair has no original result');
    const recovered = receipt.recovery;
    if (recovered && (receipt.decision?.reason !== historicalRepairRefusal || receipt.decision.disposition !== 'declined' ||
        receipt.decision.unresolvedWrite || recovered.attemptId !== receipt.id || recovered.resultSha256 !== receipt.completion.resultSha256))
        throw new Error('The original technical review recovery receipt conflicts');
    if (recovered?.stoppedCardId) {
        // No saved card: a later stop's card was dropped unmoved, so the original's return is proven from its Effects.
        if (job.stoppedCard && job.stoppedCard.phase !== 'released')
            throw new Error('The technical review repair stopped card has not been released');
        if (job.stoppedCard?.id !== recovered.stoppedCardId && !hasRecoveredReviewCardReturn(store, job, recovered.stoppedCardId))
            throw new Error('The original technical-review card return has no verified Effect receipt');
    }
    const bytes = readReviewResultBytes(store.dataRoot, receipt.id, receipt.completion.resultSha256);
    const result = TechnicalReviewResultSchema.parse(JSON.parse(bytes.toString('utf8')).result);
    if (result.commit !== job.head || !job.repairCycle.pendingFindingIds.every(id => result.findings.some(finding => finding.id === id)))
        throw new Error('The reserved technical review findings do not match the repair');
    const evidence = recovered || receipt.manifest
        ? reviewRepairEvidence(store, job, receipt, readIssuedReview(store.dataRoot, receipt), result).evidence
        : result.evidence;
    return { findings: result.findings.filter(finding => job.repairCycle!.pendingFindingIds.includes(finding.id)), evidence };
}
