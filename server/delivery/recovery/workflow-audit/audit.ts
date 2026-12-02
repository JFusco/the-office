import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { digest } from '../../../store/readback-evidence';
import { checkoutObservation, graphifyDefinition } from './graphify-checkout';
import { attemptArchive, localCacheRoot, originalCacheObservation } from './original-cache';
import { originalRunIdentity, originalWorkflowEvidence, type NativeRoots } from './original-evidence';
import { attemptJobs, bindRun, graphifyPath, pullEvidence, shaPattern, type Run, type RunBinding, type WorkflowJob } from './provider-evidence';
import { historicalPrLink } from './pr-link';
import { workflowAuditTransport, type WorkflowAuditTransport } from './transport';
import type { WorkflowRecoveryAudit } from '../../../../src/contracts/workflow-recovery-audit';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const number = z.number().int().positive();
const input = z.object({ job: z.string().uuid(), stopAt: z.string().datetime(), runId: number, originalAttempt: number, comparisonAttempt: number })
    .strict().refine(packet => packet.comparisonAttempt > packet.originalAttempt, 'The comparison must name a later attempt');
type Packet = z.infer<typeof input>;
type RunRead = { value: Run } | { reason: string };
const maxAttempts = 8;

async function runRead(transport: WorkflowAuditTransport, binding: RunBinding, base?: Run, attempt?: number): Promise<RunRead> {
    const read = await transport.json('actions/runs/' + binding.run + (attempt ? '/attempts/' + attempt : ''));
    if ('reason' in read) return read;
    const run = bindRun(read.value, binding, attempt, base);
    return run ? { value: run } : { reason: 'run-identity-mismatch' };
}

async function attemptReads(transport: WorkflowAuditTransport, binding: RunBinding, base: Run, packet: Packet) {
    const latest = base.run_attempt, selected = [packet.originalAttempt, packet.comparisonAttempt];
    const requested = latest > maxAttempts ? selected.filter(number => number <= latest) : Array.from({ length: latest }, (_, index) => index + 1);
    const replies = new Map<number, RunRead>();
    for (const attempt of requested) replies.set(attempt, await runRead(transport, binding, base, attempt));
    return replies;
}

async function resolveRetainedJobs(transport: WorkflowAuditTransport, reads: Map<number, RunRead>, latest: number, jobIds: number[]) {
    if (!jobIds.length) return undefined;
    if (jobIds.length > 4 || reads.size !== latest) return { reason: 'attempt-linkage-unavailable' as const };
    const hits = [], inventory = new Map<number, WorkflowJob[]>();
    for (const row of reads.values()) {
        if ('reason' in row) return { reason: 'attempt-linkage-unavailable' as const };
        const jobs = await attemptJobs(transport, row.value);
        if ('reason' in jobs) return { reason: 'attempt-linkage-unavailable' as const };
        inventory.set(row.value.run_attempt, jobs.value);
        hits.push(...jobs.value.filter(job => jobIds.includes(job.id)).map(job => ({ job: job.id, attempt: job.run_attempt })));
    }
    if (hits.length !== jobIds.length || new Set(hits.map(hit => hit.job)).size !== jobIds.length || new Set(hits.map(hit => hit.attempt)).size !== 1)
        return { reason: 'attempt-linkage-unavailable' as const };
    return { value: hits, inventory };
}

async function attemptObservation(transport: WorkflowAuditTransport, read: RunRead, workflowSha256?: string, inventory?: WorkflowJob[]) {
    if ('reason' in read) return read;
    const run = read.value;
    const checkout = await checkoutObservation(transport, run, workflowSha256, inventory);
    return { value: { number: run.run_attempt, eventSha: run.head_sha, status: run.status, conclusion: run.conclusion, checkout } };
}

export async function auditStoppedWorkflow(delivery: GitHubDelivery, key: string, payload: unknown, options: {
    cacheRoot?: string; nativeRoots?: NativeRoots; monotonic?: () => number; configIsCurrent?: () => boolean;
} = {}): Promise<WorkflowRecoveryAudit> {
    const packet = input.parse(payload), { store } = delivery;
    const current = () => {
        const matches = (store.state.coordination?.jobs || []).filter(job => job.key === key && job.status !== 'cancelled');
        const [job] = matches;
        if (store.project.provider !== 'github' || !/^GH-[1-9]\d*$/.test(key) || matches.length !== 1 || job.id !== packet.job ||
            !['blocked', 'interrupted'].includes(job.status) || job.stage !== 'ci-recovery' ||
            job.stop?.kind !== 'uncertain-effect' || job.stop.at !== packet.stopAt || !job.mergeCommit || !shaPattern.test(job.mergeCommit) ||
            !job.pr || !Number.isSafeInteger(job.pr) || job.pr < 1)
            throw new Error('Exact original stopped workflow recovery job is required');
        return { job, pr: job.pr, merge: job.mergeCommit };
    };
    const { job, pr, merge } = current();
    const stopIdentity = () => digest({ pr: job.pr, prUrl: job.prUrl, merge: job.mergeCommit, head: job.head, status: job.status, stop: job.stop,
        attemptAt: job.ciRecoveryAttemptAt, followup: job.ciFollowupKey, priorProof: job.ciRecoveryNoWriteProof });
    const initial = stopIdentity();
    const binding = { repository: store.project.repository, target: store.project.target, merge, run: packet.runId };
    const historicalPr = historicalPrLink(store, job);
    const retained = originalWorkflowEvidence(store, job, binding, packet.originalAttempt, options.nativeRoots);
    const transport = workflowAuditTransport(delivery, options.monotonic, options.configIsCurrent);
    await transport.establish();
    const mergedPr = await pullEvidence(transport, binding, pr);
    const base = await runRead(transport, binding);
    const attempts = 'value' in base ? await attemptReads(transport, binding, base.value, packet) : new Map<number, RunRead>();
    const reply = (number: number): RunRead => attempts.get(number) || { reason: 'reason' in base ? base.reason : 'attempt-unavailable' };
    const originalRead = reply(packet.originalAttempt), comparisonRead = reply(packet.comparisonAttempt);
    const source = 'value' in base ? await transport.json('contents/' + graphifyPath + '?ref=' + binding.merge) : undefined;
    const workflowSha256 = source && 'value' in source ? graphifyDefinition(source.value) : undefined;

    const jobEvidence = 'value' in base && 'value' in historicalPr && 'value' in mergedPr
        ? await resolveRetainedJobs(transport, attempts, base.value.run_attempt, retained.jobIds) : undefined;
    const jobWitnesses = jobEvidence?.value ?? [];
    const comparison = await attemptObservation(transport, comparisonRead, workflowSha256, jobEvidence?.inventory?.get(packet.comparisonAttempt));
    let original: WorkflowRecoveryAudit['original'] = { reason: 'attempt-linkage-unavailable' };
    let providerArchive: WorkflowRecoveryAudit['providerArchive'] = { reason: 'attempt-linkage-unavailable' };
    let cache: WorkflowRecoveryAudit['cache'] = { disposition: 'attempt-linkage-unavailable' };
    let assertCache = () => {};
    if ('reason' in historicalPr) original = historicalPr;
    else if ('reason' in mergedPr) original = mergedPr;
    else if (jobWitnesses.some(hit => hit.attempt !== packet.originalAttempt) ||
        !('number' in retained.attempt) && retained.attempt.reason === 'attempt-linkage-mismatch')
        original = { reason: 'attempt-linkage-mismatch' };
    else if (jobEvidence?.reason) original = { reason: jobEvidence.reason };
    else if (!('number' in retained.attempt) && !jobWitnesses.length) original = { reason: retained.attempt.reason };
    else if ('reason' in originalRead) original = originalRead;
    else if ('retainedRun' in retained.attempt && retained.attempt.retainedRun &&
        originalRunIdentity(retained.attempt.retainedRun) !== originalRunIdentity(originalRead.value)) original = { reason: 'retained-attempt-mismatch' };
    else if ('value' in base) {
        const observation = await attemptObservation(transport, originalRead, workflowSha256, jobEvidence?.inventory?.get(packet.originalAttempt));
        original = 'value' in observation
            ? { value: { ...observation.value, witnesses: 'witnesses' in retained.attempt ? retained.attempt.witnesses : [], jobWitnesses } } : observation;
        const archive = await attemptArchive(transport, originalRead.value);
        providerArchive = archive;
        const all = [...attempts.values()].flatMap(row => 'value' in row ? [row.value] : []);
        const latest = base.value.run_attempt;
        const local = originalCacheObservation(retained, options.cacheRoot ?? localCacheRoot(), originalRead.value, all, latest, archive);
        const check = retained.cache && all.length === latest ? await runRead(transport, binding) : undefined;
        if (check && ('reason' in check || originalRunIdentity(check.value) !== originalRunIdentity(base.value)))
            cache = { disposition: 'latest-attempt-unconfirmed' };
        else ({ cache, assertCurrent: assertCache } = local);
    }

    const evidence: Omit<WorkflowRecoveryAudit, 'id' | 'observedAt'> = {
        version: 1, subject: { project: store.project.id, repository: binding.repository, key, job: job.id, pr, merge, stopAt: packet.stopAt },
        request: { runId: packet.runId, originalAttempt: packet.originalAttempt, comparisonAttempt: packet.comparisonAttempt },
        originalWorker: retained.worker, historicalPr, mergedPr,
        run: 'value' in base ? { value: { id: base.value.id, workflow: base.value.workflow_id, checkSuite: base.value.check_suite_id, latestAttempt: base.value.run_attempt } } : base,
        original, comparison, providerArchive, cache, originalEffect: 'uncertain',
    };
    return store.transaction(() => {
        if (current().job !== job || initial !== stopIdentity() || !isDeepStrictEqual(historicalPrLink(store, job), historicalPr))
            throw new Error('Original workflow recovery stop or linkage changed during audit');
        retained.assertCurrent();
        assertCache();
        const id = digest(evidence);
        const prior = job.workflowRecoveryAudits?.find(receipt => receipt.id === id);
        if (prior) return structuredClone(prior);
        const receipt = { ...evidence, id, observedAt: store.clock.now().toISOString() };
        (job.workflowRecoveryAudits ??= []).push(receipt);
        return structuredClone(receipt);
    });
}
