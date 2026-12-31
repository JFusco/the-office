import { stoppedAt } from '../../stopped-card/eligible';
import { exhaustedQA, failedCorrection, supplementalEnabled } from './supplemental-assignment';
import { admissionProof, failedBaseline, verifiedAttempts, type Attempt } from './supplemental-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

export function baselineReturn(store: Store, job: TicketJob) {
    const entry = job.steps.at(-1), prior = job.steps.at(-2)?.supplementalQA;
    if (!supplementalEnabled() || job.stage !== 'validate' || job.status !== 'blocked' || job.stop ||
        !job.updatedAt || job.stoppedCard?.stop !== stoppedAt(job) || ![exhaustedQA, failedCorrection].includes(job.detail) ||
        entry?.stage !== 'major-coverage-gap' || entry.supplementalQA || entry.result.outcome !== 'passed' ||
        !prior?.worker || !prior.root || prior.worker !== entry.workerId) return;
    try {
        const input = failedBaseline(store, job, prior);
        const worker = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'github-major-checks').at(-1);
        if (!input || !worker || worker.id !== prior.worker || worker.claimId !== prior.claim ||
            worker.status !== 'completed' || verifiedAttempts(store, job, input).at(-1) !== prior) return;
        const source = admissionProof(store, job, input, worker, prior.root, entry.result);
        const supplementalQA: Attempt = { candidate: input.candidate, number: prior.number + 1, origin: worker.id,
            originRoot: prior.root, source, state: 'queued', queuedAt: job.updatedAt };
        return { input, step: { ...entry, stage: 'major-baseline-return', supplementalQA } };
    } catch { return; }
}
