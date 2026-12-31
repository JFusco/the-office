import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationArtifacts, continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import { majorSeal } from './evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Candidate } from './candidate';

type Entry = TicketJob['steps'][number];

/** Reopen the reviewer and the exact passing pair that review rejected. The old
 * seal covers only the history that existed before this additional assignment. */
export function correctionSource(store: Store, job: TicketJob, input: Candidate, entry: Entry) {
    const index = job.steps.indexOf(entry);
    const prior = { ...job, steps: index < 0 ? job.steps : job.steps.slice(0, index) };
    const qa = prior.steps.filter(s => s.stage === 'major-checks').at(-1);
    const attempts = prior.steps.filter(s => s.supplementalQA?.candidate === input.candidate);
    const last = attempts.at(-1)?.supplementalQA;
    const worker = store.state.workLog?.find(w => w.id === entry.workerId);
    const { result } = entry, [finding] = result.findings;
    if (entry.stage !== 'major-review-gap' || prior.steps.some(s => s.stage === entry.stage && s.result.commit === input.head) ||
        !qa?.major || qa.major.candidate !== input.candidate || last?.state !== 'passed' || last.worker !== qa.workerId ||
        !worker || worker.role !== 'lead' || worker.stage !== 'github-major-review' || worker.status !== 'blocked' ||
        !worker.claimId || last.claim === worker.claimId || !completedExecution(store, worker) ||
        result.outcome !== 'blocked' || result.commit !== input.head || !result.blocker || result.findings.length !== 1 ||
        finding.status !== 'open' || !/^(?:[a-z0-9-]+-)?regression-coverage$/.test(finding.id) || !finding.expected.trim() ||
        result.receipts.length || result.paidRuns || result.resolution || result.prerequisites?.length)
        throw Error('Missing independent coverage objection to a passing pair');
    const originRoot = continuationArtifacts(store, worker.id, ['assignment.json'])[0].value.scope.worktree;
    const proof = continuationWorkerProof(store, job, worker, true, originRoot);
    if (!isDeepStrictEqual(proof.result, result) || majorSeal(store, prior, qa, input) !== qa.major.seal)
        throw Error('Reviewed QA evidence changed');
    return { source: digest([qa.major.seal, worker.id, worker.claimId, proof.files]), originRoot,
        origin: worker.id, number: attempts.length + 1, candidate: input.candidate };
}

export function reviewCorrection(store: Store, job: TicketJob, input: Candidate, step: Entry) {
    if (step.stage !== 'major-review-gap' || !job.steps.some(s => s.supplementalQA && s.result.commit === job.head)) return step;
    const source = correctionSource(store, job, input, step);
    return { ...step, supplementalQA: { ...source, queuedAt: store.clock.now().toISOString(), state: 'queued' as const } };
}
