import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { digest, ownedPath, readArtifact } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import type { Store } from '../../../store/store';
import type { StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import type { Candidate } from './candidate';
import { proposal, proposalEvidence } from './supplemental-files';
import { pairedStage } from './qa-process';

export type Attempt = NonNullable<TicketJob['steps'][number]['supplementalQA']>;
export const allowance = 2;
const attempts = (job: TicketJob, input: Candidate) => job.steps.flatMap(s =>
    s.supplementalQA?.candidate === input.candidate ? [s.supplementalQA] : []);

export function missingCoverage(result: StageResult, input: Candidate) {
    const [item] = result.evidence;
    return result.outcome === 'blocked' && result.commit === input.head && !result.findings.length && !result.receipts.length &&
        !result.prerequisites?.length && !result.paidRuns && !result.resolution && result.evidence.length === 1 &&
        item.id === 'missing-coverage' && item.kind === 'checks' && item.commit === input.head && !item.path && !item.url &&
        !!item.summary.trim() && item.summary.length <= 1200 && result.blocker === item.summary;
}

export function qaProof(store: Store, job: TicketJob, worker: WorkTime, root: string, result?: StageResult) {
    if (dirname(root) !== resolve(store.dataRoot, 'ticket-work', job.id) || worker.role !== 'qa' ||
        worker.stage !== 'github-major-checks' || !['completed', 'blocked'].includes(worker.status) ||
        store.state.workLog?.filter(w => w.claimId === worker.claimId && w.stage === worker.stage).length !== 1 ||
        !completedExecution(store, worker)) throw Error('The QA result needs its original completed worker proof');
    ownedPath(store, root);
    const proof = continuationWorkerProof(store, job, worker, true, root);
    if (result && !isDeepStrictEqual(proof.result, result)) throw Error('QA result changed after completion');
    return { result: proof.result as StageResult, source: digest(proof.files) };
}

const commands = ['before-install', 'before-test', 'after-install', 'after-test'];

/** Each sandbox command owns one checkpoint. A partial pair cannot become a successful run. */
export function supplementalRuns(store: Store, job: TicketJob, execution?: string) {
    if (!execution) throw Error('Missing supplemental execution claim');
    const runs = store.state.workLog?.filter(w => w.claimId === execution &&
        (w.stage === pairedStage || w.stage.startsWith(pairedStage + '-'))) ?? [];
    const ids = runs.map(w => w.id);
    if (!runs.length) return { state: 'unused', ids } as const;
    const baseline = runs.length === 2 && runs[1].status === 'failed';
    if (!baseline && runs.length !== commands.length || new Set(ids).size !== ids.length ||
        runs.some((w, index) => w.stage !== pairedStage + '-' + commands[index] || w.provider !== 'harness' ||
            w.requestId !== job.id || w.role !== 'qa' || w.status !== (baseline && index === 1 ? 'failed' : 'completed')))
        throw Error('Incomplete original supplemental harness execution');
    return { state: baseline ? 'failed-baseline' : 'passed', ids } as const;
}

export function admissionProof(store: Store, job: TicketJob, input: Candidate, worker: WorkTime, root: string, result: StageResult) {
    const proof = qaProof(store, job, worker, root, result);
    if (missingCoverage(result, input)) return proof.source;
    const files = proposal(result, input.head);
    if (!files) throw Error('An explicit coverage gap or correctable baseline is required');
    const diagnostic = readArtifact(store, resolve(root, 'diagnostics/before-test.json'));
    const log = JSON.parse(diagnostic.bytes.toString());
    if (log.side !== 'before' || log.step !== 'test' || log.candidate !== input.candidate || log.sha !== input.base ||
        !log.terminated || !['failed', 'incomplete'].includes(log.outcome) || !isDeepStrictEqual(log.cases, files.selection.cases))
        throw Error('The failed baseline does not match this proposal');
    const attempt = attempts(job, input).find(row => row.root === root && row.claim === worker.claimId);
    const runs = supplementalRuns(store, job, attempt?.execution);
    if (runs.state !== 'failed-baseline') throw Error('Missing original failed QA run');
    return digest([proof.source, proposalEvidence(root, files), diagnostic.file, runs.ids]);
}

/** Reopen the admission chain at dispatch and again under the independent review's seal. */
export function verifiedAttempts(store: Store, job: TicketJob, input: Candidate) {
    const rows = attempts(job, input);
    if (rows.length > allowance) throw Error('Supplemental assignment allowance exceeded');
    rows.forEach((attempt, index) => {
        const prior = rows[index - 1], entry = job.steps.find(s => s.supplementalQA === attempt)!;
        const worker = store.state.workLog?.find(w => w.id === attempt.origin);
        if (entry.stage !== 'major-coverage-gap' || !worker || worker.id !== entry.workerId || attempt.number !== index + 1 ||
            prior && (prior.state !== 'failed' || prior.worker !== worker.id || prior.claim !== worker.claimId || prior.root !== attempt.originRoot) ||
            admissionProof(store, job, input, worker, attempt.originRoot, entry.result) !== attempt.source)
            throw Error('Supplemental assignment origin changed');
        if (!prior && !missingCoverage(entry.result, input)) throw Error('Missing original coverage gap');
    });
    return rows;
}

export function supplementalSeal(store: Store, job: TicketJob, input: Candidate, worker: WorkTime, root: string) {
    const rows = verifiedAttempts(store, job, input), last = rows.at(-1);
    const runs = supplementalRuns(store, job, last?.execution);
    if (!last || last.root !== root || last.claim !== worker.claimId || last.worker !== worker.id ||
        last.state !== 'passed' || runs.state !== 'passed')
        throw Error('Missing original supplemental assignment or completed harness run');
    return digest([rows, runs.ids]);
}
