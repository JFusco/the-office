import { literalProposal } from './literal-proposal';
import { correctionSource } from './review-correction';
import { basename, dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { digest, ownedPath, readArtifact, terminationObservation } from '../../../store/readback-evidence';
import { completedExecution } from '../../../workers/worker-completion';
import { continuationWorkerProof } from '../../recovery/implementation/continuation-evidence';
import type { Store } from '../../../store/store';
import type { StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import type { Candidate } from './candidate';
import { ProposalValidationError, proposalEvidence, requiredProposal } from './supplemental-files';
import { pairedStage } from './qa-process';
import { PairedQAError } from './qa-stop';

export type Attempt = NonNullable<TicketJob['steps'][number]['supplementalQA']>;
export const allowance = 2;
const attempts = (job: TicketJob, input: Candidate) => job.steps.flatMap(s =>
    s.supplementalQA?.candidate === input.candidate ? [s.supplementalQA] : []);

export function missingCoverage(result: StageResult, input: Pick<Candidate, 'head'>) {
    const [item] = result.evidence;
    return result.outcome === 'blocked' && result.commit === input.head && !result.findings.length && !result.receipts.length &&
        !result.prerequisites?.length && !result.paidRuns && !result.resolution && result.evidence.length === 1 &&
        item.id === 'missing-coverage' && item.kind === 'checks' && item.commit === input.head && !item.path && !item.url &&
        !!item.summary.trim() && item.summary.length <= 1200 && result.blocker === item.summary;
}

export function qaProof(store: Store, job: TicketJob, worker: WorkTime, root: string, result?: StageResult) {
    if (dirname(root) !== resolve(store.dataRoot, 'ticket-work', job.id) || worker.role !== 'qa' ||
        worker.stage !== 'github-major-checks' || !['completed', 'blocked', 'failed'].includes(worker.status) ||
        store.state.workLog?.filter(w => w.claimId === worker.claimId && w.stage === worker.stage).length !== 1 ||
        !completedExecution(store, worker)) throw Error('The QA result needs its original completed worker proof');
    ownedPath(store, root);
    const proof = continuationWorkerProof(store, job, worker, true, root);
    if (worker.status === 'failed' && proof.result?.outcome !== 'failed')
        throw Error('The QA result needs its original completed worker proof');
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
    if (runs.length > commands.length || new Set(ids).size !== ids.length ||
        runs.some((w, index) => w.stage !== pairedStage + '-' + commands[index] || w.provider !== 'harness' ||
            w.requestId !== job.id || w.role !== 'qa' ||
            (w.status !== 'completed' && (index !== runs.length - 1 || !['failed', 'interrupted'].includes(w.status)))))
        throw Error('Incomplete original supplemental harness execution');
    const last = runs.at(-1)!;
    if (last.status !== 'completed')
        return { state: 'stopped', side: runs.length <= 2 ? 'before' : 'after',
            step: runs.length % 2 ? 'install' : 'test', ids, last } as const;
    if (runs.length === commands.length) return { state: 'passed', ids } as const;
    return { state: 'partial', ids, baselineComplete: runs.length === 2 } as const;
}

export function supplementalArtifact(store: Store, attempt: Attempt, name: string) {
    const recorded = attempt.artifacts?.[name];
    if (!attempt.root || !recorded || !/^(?:(?:before|after)|diagnostics\/(?:before|after)-(?:install|test))\.json$/.test(name))
        throw Error('Missing original supplemental artifact: ' + name);
    const artifact = readArtifact(store, resolve(attempt.root, name));
    const label = name === 'diagnostics/before-test.json' ? 'Supplemental baseline artifact' : 'Supplemental artifact';
    if (artifact.file.sha256 !== recorded) throw Error(label + ' changed: ' + name);
    return artifact;
}

export function verifySupplementalArtifacts(store: Store, attempt: Attempt) {
    for (const name of Object.keys(attempt.artifacts ?? {})) supplementalArtifact(store, attempt, name);
}

export function savedCommandFailure(store: Store, attempt: Attempt, input: Candidate, result: StageResult,
    runs: ReturnType<typeof supplementalRuns>) {
    const { state } = runs;
    if (state === 'passed' || state === 'partial' && !runs.baselineComplete) return;
    // Missing pnpm is recorded before an install process starts, so it has no work-log row.
    const beforeSpawn = state === 'unused' || state === 'partial';
    const side = state === 'stopped' ? runs.side : state === 'unused' ? 'before' : 'after';
    const step = state === 'stopped' ? runs.step : 'install';
    const interrupted = state === 'stopped' && runs.last.status === 'interrupted';
    const name = `diagnostics/${side}-${step}.json`;
    if ((beforeSpawn || interrupted) && !attempt.artifacts?.[name]) return;
    const { bytes } = supplementalArtifact(store, attempt, name);
    const log = JSON.parse(bytes.toString());
    if (beforeSpawn && (log.outcome !== 'unavailable' || log.group !== null || log.exit !== null || log.signal !== null))
        throw Error('The saved installation failure needs its original command checkpoint');
    if (state === 'stopped' && log.group !== (runs.last.processId ?? null))
        throw Error('The saved failure does not match its command checkpoint');
    if (interrupted && (log.outcome === 'passed' || log.terminated !== true)) return;
    const files = requiredProposal(result, input.head);
    proposalEvidence(attempt.root!, files);
    if (side === 'after') {
        const before = supplementalArtifact(store, attempt, 'before.json');
        const receipt = JSON.parse(before.bytes.toString());
        if (receipt.side !== 'before' || receipt.candidate !== input.candidate || receipt.sha !== input.base ||
            receipt.exit !== 0 || !isDeepStrictEqual(receipt.inputs, files.inputs) || !isDeepStrictEqual(receipt.cases, files.selection.cases))
            throw Error('Missing successful original baseline');
    }
    if (log.side !== side || log.step !== step || log.candidate !== input.candidate || log.head !== input.head ||
        log.sha !== (side === 'before' ? input.base : input.after) || log.terminated !== true ||
        !['failed', 'incomplete', 'timeout', 'interrupted', 'surviving-helpers', 'unavailable'].includes(log.outcome) ||
        !isDeepStrictEqual(log.cases, files.selection.cases))
        throw Error('The saved ' + step + ' failure does not match this proposal');
    if (state === 'stopped' && (runs.last.processId || interrupted)) terminationObservation(store, runs.last);
    return new PairedQAError({ side, step, outcome: log.outcome, exit: log.exit, signal: log.signal,
        diagnostic: basename(attempt.root!) + '/' + name });
}

export function admissionProof(store: Store, job: TicketJob, input: Candidate, worker: WorkTime, root: string, result: StageResult) {
    const proof = qaProof(store, job, worker, root, result);
    if (missingCoverage(result, input)) return proof.source;
    const attempt = attempts(job, input).find(row => row.root === root && row.claim === worker.claimId);
    const runs = supplementalRuns(store, job, attempt?.execution);
    // Older failed attempts used the strict nested JSON reader. Keep the
    // recorded rejection digest when reopening a later attempt's origin.
    const raw = result.evidence.find(e => e.id === 'supplemental')?.summary;
    if (runs.state === 'unused' && raw && literalProposal(raw))
        return digest([proof.source, 'Expected one bounded supplemental test proposal']);
    let files;
    try { files = requiredProposal(result, input.head); }
    catch (error) {
        if (!(error instanceof ProposalValidationError) || runs.state !== 'unused') throw error;
        return digest([proof.source, error.message]);
    }
    if (attempt?.artifacts) verifySupplementalArtifacts(store, attempt);
    const diagnostic = attempt?.artifacts ? supplementalArtifact(store, attempt, 'diagnostics/before-test.json')
        : readArtifact(store, resolve(root, 'diagnostics/before-test.json'));
    const log = JSON.parse(diagnostic.bytes.toString());
    if (log.side !== 'before' || log.step !== 'test' || log.candidate !== input.candidate || log.sha !== input.base ||
        !log.terminated || !['failed', 'incomplete'].includes(log.outcome) || !isDeepStrictEqual(log.cases, files.selection.cases))
        throw Error('The failed baseline does not match this proposal');
    if (runs.state !== 'stopped' || runs.side !== 'before' || runs.step !== 'test')
        throw Error('Missing original failed QA run');
    if (attempt?.artifacts ? !savedCommandFailure(store, attempt, input, result, runs) : runs.last.status !== 'failed')
        throw Error('Missing original failed QA run');
    return digest([proof.source, proposalEvidence(root, files), diagnostic.file, runs.ids]);
}

/** This allowance belongs only to a completed, failed baseline test on the reviewer's correction. */
export function failedBaseline(store: Store, job: TicketJob, prior: Attempt) {
    if (prior.state !== 'failed' || !prior.worker || !prior.root || !prior.execution || !prior.claim ||
        !job.steps.some(s => s.stage === 'major-review-gap' && s.supplementalQA === prior)) return;
    const runs = supplementalRuns(store, job, prior.execution);
    if (runs.state !== 'stopped' || runs.side !== 'before' || runs.step !== 'test' || runs.last.status !== 'failed') return;
    const log = JSON.parse(supplementalArtifact(store, prior, 'diagnostics/before-test.json').bytes.toString());
    if (log.candidate !== prior.candidate || log.head !== job.head || log.outcome !== 'failed' || !log.terminated ||
        log.signal !== null || !Number.isInteger(log.exit) || log.exit <= 0) return;
    return { candidate: prior.candidate, base: log.base, after: log.after, head: job.head };
}

/** Reopen the admission chain at dispatch and again under the independent review's seal. */
export function verifiedAttempts(store: Store, job: TicketJob, input: Candidate) {
    const rows = attempts(job, input);
    const correction = job.steps.filter(s => s.stage === 'major-review-gap' && s.supplementalQA?.candidate === input.candidate);
    if (correction.length > 1 || rows.length > allowance + 2 * correction.length) throw Error('Supplemental assignment allowance exceeded');
    rows.forEach((attempt, index) => {
        const prior = rows[index - 1], entry = job.steps.find(s => s.supplementalQA === attempt)!;
        const worker = store.state.workLog?.find(w => w.id === attempt.origin);
        if (entry.stage === 'major-review-gap') {
            const expected = correctionSource(store, job, input, entry);
            if (index < rows.length - 2 || expected.source !== attempt.source || expected.origin !== attempt.origin ||
                expected.originRoot !== attempt.originRoot || expected.number !== attempt.number)
                throw Error('Review correction origin changed');
            return;
        }
        const repair = !!prior && correction[0]?.supplementalQA === prior;
        if (repair && (!isDeepStrictEqual(failedBaseline(store, job, prior), input) || entry.result.outcome !== 'passed'))
            throw Error('Review correction baseline changed');
        if (entry.stage !== (repair ? 'major-baseline-return' : 'major-coverage-gap') || !worker || worker.id !== entry.workerId || attempt.number !== index + 1 ||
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
    verifySupplementalPair(store, last);
    return digest([rows, runs.ids]);
}

export function verifySupplementalPair(store: Store, attempt: Attempt) {
    if (!['before.json', 'after.json', ...commands.map(name => 'diagnostics/' + name + '.json')].every(name => attempt.artifacts?.[name]))
        throw Error('Missing original supplemental pair artifacts');
    verifySupplementalArtifacts(store, attempt);
}
