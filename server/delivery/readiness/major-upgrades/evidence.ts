import { supplementalSeal } from './supplemental-evidence';
import { pairedEvidence } from './paired-receipt';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { digest, readArtifact } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Candidate } from './candidate';

type Step = TicketJob['steps'][number];

/** Require both actual test outputs or the independent reader's upstream, migration and usage analysis. */
export function majorEvidence(store: Store, step: Step, input: Candidate) {
    const { result, major } = step, review = step.stage === 'major-review';
    if (!major || major.candidate !== input.candidate || result.outcome !== 'passed' || result.commit !== input.head ||
        !result.summary.trim() || result.blocker || result.resolution || result.findings.some(f => f.status !== 'verified') ||
        result.receipts.length || result.paidRuns || result.prerequisites?.length)
        throw Error('Major review is incomplete or has unresolved findings');
    if (!review) return pairedEvidence(store, major.root, result, input);
    const ids = ['upstream', 'migration', 'usage', 'regression'];
    const files = ids.map(id => {
        const entries = result.evidence.filter(e => e.id === id), item = entries[0];
        const commit = input.head;
        if (entries.length !== 1 || item.kind !== 'review' || !item.summary.trim() ||
            item.commit !== commit || dirname(item.path) !== major.root ||
            id === 'upstream' && !/^https:\/\/[^/]+\/.+/.test(item.url))
            throw Error('Missing major upgrade evidence for ' + id);
        const { file, bytes } = readArtifact(store, item.path);
        if (!bytes.toString().trim() || bytes.toString() !== result.summary) throw Error('Invalid major evidence file');
        return file;
    });
    return { files, supplemental: false };
}

/** Reopen the Office worker receipts and artifacts, including at the final merge preflight. */
export function majorSeal(store: Store, job: TicketJob, step: Step, input: Candidate, qa?: Step) {
    const review = step.stage === 'major-review', root = step.major!.root;
    const workers = store.state.workLog?.filter(w => w.id === step.workerId) ?? [], worker = workers[0];
    if (dirname(root) !== resolve(store.dataRoot, 'ticket-work', job.id) || workers.length !== 1 ||
        worker.status !== 'completed' || worker.stage !== 'github-' + step.stage || worker.role !== (review ? 'lead' : 'qa') ||
        !completedExecution(store, worker)) throw Error('Missing completed major assignment');
    const proof = continuationWorkerProof(store, job, worker, true, root);
    if (!isDeepStrictEqual(proof.result, step.result) || review && (!qa?.major ||
        store.state.workLog?.find(w => w.id === qa.workerId)?.claimId === worker.claimId))
        throw Error('Major review requires a separate assignment and unchanged native result');
    const { files, supplemental } = majorEvidence(store, step, input);
    if (!review && !supplemental && job.steps.some(s => s.supplementalQA?.candidate === input.candidate &&
        s.supplementalQA.claim === worker.claimId))
        throw Error('Supplemental QA requires its proposal and versioned receipts');
    return digest([input, worker.id, worker.claimId, proof.files, files, qa?.major?.seal,
        ...(supplemental ? [supplementalSeal(store, job, input, worker, root)] : [])]);
}

export function majorNext(store: Store, job: TicketJob, input: Candidate) {
    const qa = job.steps.filter(s => s.stage === 'major-checks' || s.stage === 'major-review-gap' || s.stage === 'major-repair-return').at(-1);
    if (qa?.major?.candidate !== input.candidate) return 'validate';
    if (qa.major.seal !== majorSeal(store, job, qa, input)) throw Error('Major test evidence changed');
    const review = job.steps.filter(s => s.stage === 'major-review').at(-1);
    if (!review || job.steps.indexOf(review) < job.steps.indexOf(qa) || review.major?.candidate !== input.candidate) return 'lead-pr';
    if (review.major.seal !== majorSeal(store, job, review, input, qa)) throw Error('Major review evidence changed');
    return 'merge';
}
