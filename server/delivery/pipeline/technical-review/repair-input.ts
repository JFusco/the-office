import { resolve } from 'node:path';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { TechnicalReviewResultSchema } from '../../../workers/stage-result-schema';
import { byteDigest, readReviewBytes } from './artifacts';
import { readReviewAttempt } from './receipt-store';

/** The reserved repair uses the original, private reviewer details under its delivery claim. */
export function technicalReviewRepairInput(store: Store, job: TicketJob) {
    if (job.stage !== 'update-base' || job.repairCycle?.sourceStage !== 'review' || !job.technicalReviewWriter) return;
    const step = job.steps.filter(item => item.stage === 'review' && item.result.commit === job.head).at(-1);
    if (!step?.workerId) return;
    const receipt = readReviewAttempt(store.db, store.project.id, step.workerId);
    if (receipt?.decision?.reason !== 'source-repair-queued') return;
    if (receipt.job !== job.id || !receipt.completion) throw new Error('The reserved technical review repair has no original result');
    const bytes = readReviewBytes(store.dataRoot, resolve(store.dataRoot, 'sessions', receipt.id, 'result.json'));
    if (byteDigest(bytes) !== receipt.completion.resultSha256) throw new Error('The reserved technical review result changed');
    const result = TechnicalReviewResultSchema.parse(JSON.parse(bytes.toString('utf8')).result);
    if (result.commit !== job.head || !job.repairCycle.pendingFindingIds.every(id => result.findings.some(finding => finding.id === id)))
        throw new Error('The reserved technical review findings do not match the repair');
    return { findings: result.findings.filter(finding => job.repairCycle!.pendingFindingIds.includes(finding.id)), evidence: result.evidence };
}
