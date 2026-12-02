import { basename, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { artifact, digest } from '../../../store/readback-evidence';
import { assertContinuationWorker, continuationWorkerProof } from '../implementation/continuation-evidence';
import { completedExecution, offlineNativeEvidence } from '../../../workers/worker-completion';
import { bindRun, type Run, type RunBinding } from './provider-evidence';
import { nativeReads, type NativeRead } from './native-reads';
import { supportedGh } from './transport';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

export type NativeRoots = Parameters<typeof offlineNativeEvidence>[3];
const cacheEnvironmentCommand = 'printf "%s\\n" "$XDG_CACHE_HOME" "$HOME"';
function earliestWorkers(store: Store, job: TicketJob) {
    const marker = Date.parse(job.ciRecoveryAttemptAt || ''), stopped = Date.parse(job.stop?.at || '');
    return (store.state.workLog || []).filter(work => work.requestId === job.id && work.stage === 'ci-recovery' &&
        work.role === 'pm' && Date.parse(work.startedAt) >= marker && Date.parse(work.startedAt) <= stopped)
        .sort((a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt)).slice(0, 2);
}
type OriginalGap = 'original-worker-unavailable' | 'original-execution-unavailable' | 'original-diagnosis-unavailable' | 'attempt-linkage-unavailable' | 'attempt-linkage-mismatch';
const missing = (reason: OriginalGap) => ({ worker: { reason }, attempt: { reason }, jobIds: [] as number[], cache: undefined, assertCurrent() {} });
const witness = ({ callId, inputSha256, outputSha256 }: NativeRead) => ({ callId, inputSha256, outputSha256 });

export function originalWorkflowEvidence(store: Store, job: TicketJob, binding: RunBinding, requested: number, roots?: NativeRoots) {
    const stopped = Date.parse(job.stop?.at || ''), [work, next] = earliestWorkers(store, job);
    if (!work || next && Date.parse(next.startedAt) === Date.parse(work.startedAt)) return missing('original-worker-unavailable');
    if (!work.endedAt || Date.parse(work.endedAt) > stopped || !completedExecution(store, work)) return missing('original-execution-unavailable');
    let proof: ReturnType<typeof continuationWorkerProof>, completion: ReturnType<typeof artifact>;
    try {
        proof = continuationWorkerProof(store, job, work, false, store.project.repo);
        completion = artifact(store, resolve(store.dataRoot, 'sessions', work.id, 'execution-completion.json'));
    } catch { return missing('original-execution-unavailable'); }

    const result = proof.result as { outcome?: string; issue?: number; receipts?: { target?: string; verified?: boolean; uncertain?: boolean }[] };
    const runPrefix = 'https://github.com/' + binding.repository + '/actions/runs/';
    const runUrl = runPrefix + binding.run;
    const locators = result?.outcome === 'needs-human' && result.issue === 0 && Array.isArray(result.receipts)
        ? result.receipts.filter(row => row?.verified === true && row?.uncertain === false && typeof row.target === 'string').map(row => row.target!) : [];
    const original = { id: work.id, session: work.sessionId, startedAt: work.startedAt, endedAt: work.endedAt,
        artifacts: [...proof.files, completion].map(file => ({ name: basename(file.path), sha256: file.sha256 })) };
    const qualified = locators.flatMap(url => {
        if (!url.startsWith(runPrefix)) return [];
        const match = /^([1-9]\d*)\/(attempts|job)\/([1-9]\d*)$/.exec(url.slice(runPrefix.length));
        if (!match) return [];
        const run = Number(match[1]), number = Number(match[3]);
        return Number.isSafeInteger(run) && Number.isSafeInteger(number) ? [{ run, kind: match[2], number }] : [];
    });
    const mismatchedRun = qualified.some(locator => locator.run !== binding.run);
    const locatorNumbers = (kind: string) => [...new Set(qualified.filter(locator => locator.run === binding.run && locator.kind === kind)
        .map(locator => locator.number))];
    const explicitAttempts = locatorNumbers('attempts'), jobIds = locatorNumbers('job');
    let native: ReturnType<typeof offlineNativeEvidence> | undefined;
    if (locators.includes(runUrl) || explicitAttempts.length || jobIds.length) {
        try { native = offlineNativeEvidence(store, work, store.project.repo, roots, true); }
        catch { /* The retained diagnosis may still have an explicit attempt locator. */ }
    }
    const runCommand = 'gh api repos/' + binding.repository + '/actions/runs/' + binding.run;
    const attemptPrefix = runCommand + '/attempts/';
    const qualifiedAttempt = (command: string) => {
        if (!command.startsWith(attemptPrefix)) return undefined;
        const suffix = command.slice(attemptPrefix.length), attempt = Number(suffix);
        return Number.isSafeInteger(attempt) && attempt > 0 && String(attempt) === suffix ? attempt : undefined;
    };
    const observed = native ? nativeReads(native, command => command === runCommand || qualifiedAttempt(command) !== undefined).flatMap(read => {
        try {
            const run = bindRun(JSON.parse(read.output), binding, qualifiedAttempt(read.command));
            return run ? [{ run, witness: witness(read) }] : [];
        } catch { return []; }
    }) : [];
    const selected = new Set([...explicitAttempts, ...observed.map(entry => entry.run.run_attempt)]);
    const observations = observed.map(entry => entry.run);
    const valid = !mismatchedRun && selected.size === 1 && selected.has(requested) &&
        observations.every(observation => isDeepStrictEqual(observation, observations[0]));
    const attempt: { number: number; retainedRun?: Run; witnesses: ReturnType<typeof witness>[] } | { reason: OriginalGap } = valid ? { number: requested, retainedRun: observations[0], witnesses: observed.map(entry => entry.witness) } :
        { reason: (!locators.length ? 'original-diagnosis-unavailable' : mismatchedRun || selected.size ? 'attempt-linkage-mismatch' : 'attempt-linkage-unavailable') as OriginalGap };
    const versions = native ? nativeReads(native, 'gh --version') : [];
    const environments = native ? nativeReads(native, cacheEnvironmentCommand) : [];
    const cache = versions.length === 1 && /^gh version 2\.100\.0(?:\s|$)/.test(versions[0].output) && environments.length === 1
        ? { version: supportedGh, environment: environments[0].output, witnesses: [witness(versions[0]), witness(environments[0])] } : undefined;

    return {
        worker: { ...original, ...(native ? { nativeSha256: native.file.sha256 } : {}) }, attempt, jobIds, cache,
        assertCurrent() {
            const [first, second] = earliestWorkers(store, job);
            assertContinuationWorker(store, proof, job);
            if (first?.id !== work.id || second?.startedAt === first.startedAt || !completedExecution(store, work) || !isDeepStrictEqual(artifact(store, completion.path), completion) ||
                native && !isDeepStrictEqual(offlineNativeEvidence(store, work, store.project.repo, roots, true).file, native.file))
                throw new Error('Original workflow recovery evidence changed during audit');
        },
    };
}
export function originalRunIdentity(run: NonNullable<ReturnType<typeof bindRun>>) {
    const { id, run_attempt, workflow_id, check_suite_id, repository, head_repository, head_sha, head_branch, event, path, created_at, run_started_at, conclusion } = run;
    return digest({ id, run_attempt, workflow_id, check_suite_id, repository, head_repository, head_sha, head_branch, event, path, created_at, run_started_at, conclusion });
}
