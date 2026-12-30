import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { z } from 'zod';
import { Audit, assertNoCIAuditConflict, completedCIAuditReaders, retainCIAudits } from './ci-audit-history';
import { verifyCICheckpoint } from '../../workers/ci-checkpoint';
import { completedExecution, offlineNativeEvidence } from '../../workers/worker-completion';
import { artifact, digest, readArtifact } from '../../store/readback-evidence';
import { continuationWorkerProof, assertContinuationWorker } from '../recovery/implementation/continuation-evidence';
import { retiredStageClaim } from '../harness/retired-stage-claim';
import { assertDeliveryMayMutate } from '../harness/guards';
import { containedFile } from '../../jira-azure/workflow';
import { currentAssignment } from '../../workers/assignment-context';
import { verifiedCIRetry } from './verified-ci-retry';
import { harnessDelivers } from '../harness/scope';
import { auditLogInput } from './workflow-log/audit-input';
import { ghLogCacheEvidence } from './gh-log-cache-evidence';
import { readCIInstructions } from './ci-instructions';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob, WorkTime } from '../../../src/shared';

type AuditInput = ReturnType<typeof auditLogInput>;
type AuditResult = z.infer<typeof Audit>;
type NativeEvidence = ReturnType<typeof offlineNativeEvidence>;
const retainedInputChanged = 'Retained CI audit diagnostic input or log-cache evidence changed or is missing';

function sameAuditInput(original: AuditInput, current: AuditInput) {
    if (original?.excerptEvidenceMissing || current?.excerptEvidenceMissing)
        return isDeepStrictEqual(original?.assignment, current?.assignment) && isDeepStrictEqual(original?.reference, current?.reference);
    return isDeepStrictEqual(original, current);
}

function readSavedProof(store: GitHubDelivery['store'], root: string, saved: NonNullable<TicketJob['ciRecoveryNoWriteProof']>) {
    if (!containedFile(saved.evidencePath, root)) throw new Error('Saved CI diagnosis reconciliation identity changed');
    const { file, bytes } = readArtifact(store, saved.evidencePath);
    if (file.sha256 !== saved.sha256) throw new Error('Saved CI diagnosis reconciliation identity changed');
    return JSON.parse(bytes.toString('utf8'));
}

function originalCIWriter(store: GitHubDelivery['store'], job: TicketJob, attemptAt: string) {
    return store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'ci-recovery' && w.role === 'pm' && w.startedAt >= attemptAt)
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt))[0];
}

/** A merged repair still needs an offline comparison of any available original readers. */
export function assertHistoricalCIAudits(store: GitHubDelivery['store'], job: TicketJob) {
    const attemptAt = job.ciRecoveryAttemptAt;
    if (!attemptAt) return;
    const writer = originalCIWriter(store, job, attemptAt);
    if (!completedCIAuditReaders(store, job, writer?.startedAt ?? attemptAt).length) return;
    if (!writer || !completedExecution(store, writer)) throw Error('Original CI worker is no longer verified');
    continuationWorkerProof(store, job, writer, false, store.project.repo);
    const native = offlineNativeEvidence(store, writer, store.project.repo, undefined, false,
        !!(job.ciDiagnosticAssignment && job.ciDiagnosticInput));
    retainCIAudits(store, job, writer, native.file.sha256);
}

// A scanner can first acquire its run ID after the audit. Legacy proofs bind any listed files.
function savedCacheLookup(proof: ReturnType<typeof readSavedProof>) {
    return proof.logCacheRunId != null || !!proof.localLogCaches?.length;
}

function assertSavedInputs(saved: ReturnType<typeof readSavedProof>, original: ReturnType<typeof continuationWorkerProof>,
    native: NativeEvidence, logCaches: ReturnType<typeof ghLogCacheEvidence>, diagnosticInput: AuditInput) {
    if (!isDeepStrictEqual(saved.originalFiles, original.files) || !isDeepStrictEqual(saved.nativeFile, native.file))
        throw new Error('Original CI diagnosis evidence changed');
    if (!isDeepStrictEqual(saved.localLogCaches || [], logCaches)) throw new Error('Original CI diagnosis log-cache evidence changed');
    if (!sameAuditInput(saved.diagnosticInput, diagnosticInput)) throw new Error('Saved CI diagnosis workflow-log input changed');
}

function assertAuditCoverage(audit: AuditResult, native: NativeEvidence) {
    if (!audit.completeNativeExecution || audit.calls.length !== native.calls.length || new Set(audit.calls.map(c => c.id)).size !== native.calls.length ||
        native.calls.some(c => !audit.calls.some(a => a.id === c.id && a.inputSha256 === digest(c.input))))
        throw new Error('Complete original CI diagnosis audit identity required');
}

function auditProvesNoWrites(audit: AuditResult) {
    return audit.outcome === 'passed' && audit.noExternalWrites &&
        audit.calls.every(c => ['read-only', 'owned-diagnostic'].includes(c.classification));
}

function completedAuditReader(store: GitHubDelivery['store'], reader?: WorkTime): reader is WorkTime {
    return !!reader && reader.role === 'pm' && reader.stage === 'ci-recovery-original-readback' && completedExecution(store, reader);
}

export function assertSavedCIAuditOnly(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, saved = job.ciRecoveryNoWriteProof;
    if (!saved) return;
    const proof = readSavedProof(store, resolve(store.dataRoot, 'ticket-work', job.id), saved);
    if (proof.retry !== undefined || proof.diagnosticInput !== undefined || job.ciDiagnosticAssignment || job.ciDiagnosticInput)
        throw new Error('Saved CI diagnosis requires its original diagnostic bindings');
    const writer = job.ciRecoveryAttemptAt === saved.attemptAt ? originalCIWriter(store, job, saved.attemptAt) : undefined;
    if (!writer || writer.id !== saved.originalWorkerId || !completedExecution(store, writer))
        throw Error('Original CI worker is no longer verified');
    const original = continuationWorkerProof(store, job, writer, false, store.project.repo);
    const native = offlineNativeEvidence(store, writer, store.project.repo);
    const scope = proof.logCacheRunId;
    if (scope != null && scope !== job.mergeScannerRetry?.runId)
        throw Error('Original CI diagnosis log-cache scope changed');
    assertSavedInputs(proof, original, native, savedCacheLookup(proof) ? ghLogCacheEvidence(job, writer) : [], undefined);
    const audit = Audit.parse(proof.audit);
    const reader = store.state.workLog?.find(w => w.id === saved.readerWorkerId);
    if (!completedAuditReader(store, reader)) throw Error('CI diagnosis read-back completion missing');
    const current = continuationWorkerProof(store, job, reader, true, store.project.repo);
    if (!isDeepStrictEqual(current.files, proof.readerFiles) || !isDeepStrictEqual(current.result, audit) ||
        audit.originalWorkerId !== writer.id || audit.nativeSha256 !== native.file.sha256)
        throw Error('Original CI audit evidence changed');
    retainCIAudits(store, job, writer, native.file.sha256, { requiredReader: reader.id });
    verifyCICheckpoint(store, writer);
    assertAuditCoverage(audit, native);
    if (!auditProvesNoWrites(audit))
        throw new Error('Saved CI diagnosis no-external-write proof changed');
}

/** A prior needs-human diagnosis is settled only by an actual full native no-external-write audit. */
export async function reconcileCIDiagnosis(delivery: GitHubDelivery, job: TicketJob, roots?: Parameters<typeof offlineNativeEvidence>[3], readCaches = ghLogCacheEvidence, stage: 'ci-recovery' | 'closeout' = 'ci-recovery') {
    const { store } = delivery, attemptAt = job.ciRecoveryAttemptAt, head = job.head, merged = job.mergeCommit;
    assertNoCIAuditConflict(store, job);
    if (!attemptAt) return false;
    const writer = originalCIWriter(store, job, attemptAt);
    const saved = structuredClone(job.ciRecoveryNoWriteProof);
    if (stage === 'closeout' && !saved) throw Error('Original retry proof required for closeout');
    const logCacheRunId = job.mergeScannerRetry?.runId ?? null;
    const identity = () => [job.id, job.key, job.pr, store.project.id, store.project.repository, store.project.target];
    const initial = identity();
    if (!writer) {
        if (saved) throw new Error('Saved CI diagnosis predecessor is missing');
        return false; // The existing read-back-only recovery must resolve an unknown predecessor.
    }
    let original: ReturnType<typeof continuationWorkerProof>;
    try {
        original = continuationWorkerProof(store, job, writer, false, store.project.repo);
        if (!completedExecution(store, writer)) throw new Error('Original CI diagnosis completion is unverified');
    } catch (error) {
        if (saved) throw error;
        return false; // Failure to qualify for a no-write shortcut never waives ordinary effect read-back.
    }
    const diagnostic = original.result as unknown as { outcome: string; issue: number; receipts?: unknown[] };
    if (diagnostic.outcome !== 'needs-human' || diagnostic.issue !== 0) {
        if (saved) throw new Error('Saved CI diagnosis outcome changed');
        return false;
    }
    const diagnosticInput = auditLogInput(store, job, writer);
    const readNative = () => offlineNativeEvidence(store, writer, store.project.repo, roots, false, !!diagnosticInput);
    const native = readNative(), root = resolve(store.dataRoot, 'ticket-work', job.id);
    if (saved && (saved.attemptAt !== attemptAt || saved.originalWorkerId !== writer.id))
        throw new Error('Saved CI diagnosis reconciliation identity changed');
    const savedProof = saved && readSavedProof(store, root, saved);
    const lookupCaches = !diagnosticInput && (!saved || savedCacheLookup(savedProof));
    const logCaches = lookupCaches ? structuredClone(readCaches(job, writer)) : [];
    const assertCurrent = () => {
        assertDeliveryMayMutate(store, delivery.jobs, job, head);
        if ((job.mergeScannerRetry?.runId ?? null) !== logCacheRunId) throw Error('Original CI diagnosis log-cache scope changed');
        if (store.state.draining || job.status !== 'working' || job.stage !== stage || job.mergeCommit !== merged ||
            job.ciRecoveryAttemptAt !== attemptAt || job.ciFollowupKey) throw new Error('Original CI diagnosis reconciliation changed');
    };
    assertCurrent();
    const observations = saved ? undefined : retainCIAudits(store, job, writer, native.file.sha256);
    if (!saved) verifyCICheckpoint(store, writer);
    const inputDigest = (input: AuditInput) => digest({ attemptAt, merged, prUrl: job.prUrl,
        originalFiles: original.files, nativeFile: native.file, diagnosticInput: input, logCaches, logCacheRunId: logCacheRunId ?? undefined });
    const inputSha256 = inputDigest(diagnosticInput);
    let audit: AuditResult, readerId: string;
    let dispatched = false;
    const retainedAudit = job.ciPublisherRecovery?.request.auditWorker;
    let savedRetry: unknown;
    const neverLaunched = diagnosticInput?.captureLaunch === 'not-started' &&
        diagnosticInput.assignment.disposition === 'gap' && !diagnosticInput.drift;
    if (saved) {
        if (savedProof.logCacheRunId != null && savedProof.logCacheRunId !== logCacheRunId)
            throw Error('Original CI diagnosis log-cache scope changed');
        assertSavedInputs(savedProof, original, native, logCaches, diagnosticInput);
        savedRetry = savedProof.retry;
        audit = Audit.parse(savedProof.audit); readerId = saved.readerWorkerId;
    } else if (retainedAudit) {
        if (!neverLaunched) throw new Error('Successor recovery requires a verified pre-launch capture refusal');
        const retained = store.state.workLog?.filter(w => w.id === retainedAudit && w.requestId === job.id &&
            w.stage === 'ci-recovery-original-readback' && w.role === 'pm' && completedExecution(store, w)) ?? [];
        if (retained.length !== 1) throw new Error('Original independent diagnosis audit is unavailable');
        const [reader] = retained;
        retiredStageClaim(store, job, 'ci-recovery', reader.claimId);
        const binding = observations?.get(reader.id)?.inputSha256;
        if (binding !== undefined && binding !== inputSha256) throw Error(retainedInputChanged);
        audit = Audit.parse(continuationWorkerProof(store, job, reader, true, store.project.repo).result);
        readerId = reader.id;
    } else if (observations?.size) {
        const [id, prior] = observations.entries().next().value!;
        if (prior.inputSha256 === undefined) {
            if (auditProvesNoWrites(prior.audit)) throw Error(retainedInputChanged);
        } else if (prior.inputSha256 !== inputSha256) {
            // A verified receipt with unavailable excerpts can only continue to read-back.
            // Compare the full binding with the prior available-archive observation.
            if (!diagnosticInput?.excerptEvidenceMissing || diagnosticInput.observed !== 'missing-archive-evidence' ||
                prior.inputSha256 !== inputDigest({ assignment: diagnosticInput.assignment,
                    reference: diagnosticInput.reference, observed: 'observed' })) throw Error(retainedInputChanged);
        }
        readerId = id;
        audit = prior.audit;
    } else {
        // The reader starts in the primary checkout; a failed instruction read stops before it is dispatched.
        const instructions = await readCIInstructions(delivery, assertCurrent);
        const before = new Set(store.state.workLog?.map(w => w.id));
        const scope = diagnosticInput ? `The original assignment's Office-owned diagnostic reference and local read-back are ${JSON.stringify(diagnosticInput)}. The reader and writer evidence pertains only to this separate Office operation. It cannot classify any original worker call. Uncovered shell ZIPs and implicit caches remain unknown even when the run, timing, filename or digest match. Never grant owned-diagnostic to a worker's cache or to changes to the reserved archive/receipt. A worker diagnostic requires positive proof in its own ticket evidence. Do not run workflow log commands or write diagnostic evidence.` : `Owned diagnostics are permitted ONLY in ${root}, or in a listed exact cache file that meets the conditions below; any other local write is unapproved. Additional POTENTIAL local GitHub CLI log-cache facts: ${JSON.stringify(logCaches)}. These facts alone never prove who wrote a file or authorize any external operation. A listed exact file may count as owned-diagnostic ONLY when the actual complete paired gh run view --log/--log-failed read and result explain that cache for the saved run, including command timing, filename, creation/modification times and current digest. Explain that positive causal correspondence in the audit summary; a filename or an empty remote search is insufficient. GitHub CLI run-log cache creation during an otherwise read-only log command is a local diagnostic, not a remote issue/card mutation. Unlisted cache paths and arbitrary home/cache/config writes remain unapproved. Do not run log commands, create caches or modify the listed originals during this audit; read existing evidence only.`;
        audit = await delivery.engine.agents.run('pm', `READ-BACK ONLY. Reconcile the original completed CI diagnosis ${writer.id} for ${job.prUrl}, merge ${merged}, attempt marker ${attemptAt}. It returned needs-human and issue=0; that statement alone does not prove no effects. Audit EVERY paired call and result in the complete retained native session ${JSON.stringify(native.file)} (${native.recordCount} records), including arbitrary shell/Python/subprocess bodies, nested tool orchestration and approval rejections. Bind each actual call id and SHA256 of its full original input: ${JSON.stringify(native.calls.map(c => ({ id: c.id, name: c.name, inputSha256: digest(c.input) })))}. Read the owning native file and original assignment/result artifacts ${JSON.stringify(original.files)}. Classify read-only, owned-diagnostic, external or unknown. For new writable CI diagnoses, the Office writes completed-output.json and office-checkpoint.json after the worker returns. A worker call that writes either file is unapproved and must never be classified as owned-diagnostic. Treat historical files according to their own evidence of authorship. ${scope} Any source/Git/config write, external mutation attempt, unpaired/unknown effect or incomplete audit blocks noExternalWrites. An empty provider search is never proof that a write did not happen. Do not create/adopt issues or cards, retry CI, change source or resolve uncertain effects by assertion. Return passed only with complete positive no-external-write proof; otherwise blocked with the original uncertainty and next owner. This audit does not certify current CI or delivery closeout.
${instructions.block}`, Audit,
            { cwd: store.project.repo, suppliedInstructions: instructions.reference, readOnly: true, ticket: job.key, requestId: job.id, stage: 'ci-recovery-original-readback', timeout: 15 * 60 * 1000 });
        const readers = store.state.workLog?.filter(w => !before.has(w.id) && w.requestId === job.id && w.stage === 'ci-recovery-original-readback') || [];
        if (readers.length !== 1) throw new Error('One actual CI diagnosis read-back worker required');
        readerId = readers[0].id;
        dispatched = true;
    }
    const reader = store.state.workLog?.find(w => w.id === readerId);
    if (!completedAuditReader(store, reader) || dispatched && currentAssignment() && reader.claimId !== currentAssignment()!.claim.id)
        throw new Error('CI diagnosis read-back completion missing');
    if (!saved && !retainedAudit && !dispatched) retiredStageClaim(store, job, 'ci-recovery', reader.claimId);
    const proof = continuationWorkerProof(store, job, reader, true, store.project.repo);
    if (saved && (!isDeepStrictEqual(proof.files, savedProof.readerFiles) || !isDeepStrictEqual(proof.result, audit)))
        throw Error('Original CI audit evidence changed');
    if (!isDeepStrictEqual(proof.result, audit) ||
        audit.originalWorkerId !== writer.id || audit.nativeSha256 !== native.file.sha256)
        throw new Error('Complete original CI diagnosis audit identity required');
    retainCIAudits(store, job, writer, native.file.sha256, { requiredReader: readerId, inputSha256: dispatched ? inputSha256 : undefined });
    if (saved) verifyCICheckpoint(store, writer);
    assertAuditCoverage(audit, native);
    const noWrites = auditProvesNoWrites(audit);
    const ordinary = !retainedAudit && neverLaunched && noWrites && audit.calls.length > 0;
    let retry: Awaited<ReturnType<typeof verifiedCIRetry>> | undefined;
    if (ordinary) {
        if (!isDeepStrictEqual(diagnostic.receipts, []) || reader.id === writer.id || reader.claimId === writer.claimId ||
            !harnessDelivers(store, job) || !isDeepStrictEqual(identity(), initial))
            throw Error('Original CI retry authority or effects unclear');
        retiredStageClaim(store, job, 'ci-recovery', writer.claimId);
        if (saved) retiredStageClaim(store, job, 'ci-recovery', reader.claimId);
        assertCurrent();
        retry = await verifiedCIRetry(delivery, job);
        if (!harnessDelivers(store, job) || !isDeepStrictEqual(identity(), initial) || !isDeepStrictEqual(job.ciRecoveryNoWriteProof, saved) ||
            !completedExecution(store, writer) || !completedExecution(store, reader) ||
            saved && artifact(store, saved.evidencePath).sha256 !== saved.sha256)
            throw Error('CI retry proof changed during verification');
    }
    if (saved && !isDeepStrictEqual(savedRetry, retry)) throw Error('Saved CI retry evidence changed');
    assertContinuationWorker(store, original, job); assertContinuationWorker(store, proof, job);
    if (!isDeepStrictEqual(readNative(), native)) throw new Error('Original native CI diagnosis changed during audit');
    const currentInput = auditLogInput(store, job, writer);
    if (!sameAuditInput(diagnosticInput, currentInput)) throw new Error('Original workflow-log evidence changed during audit');
    if (lookupCaches && !isDeepStrictEqual(readCaches(job, writer), logCaches)) throw new Error('Original CI diagnosis log-cache evidence changed during audit');
    assertCurrent();
    verifyCICheckpoint(store, writer);
    retainCIAudits(store, job, writer, native.file.sha256, { requiredReader: readerId });
    if (diagnosticInput?.excerptEvidenceMissing || currentInput?.excerptEvidenceMissing) return false;
    // The native inventory authenticates the PM's call/result pairs, but carries no first-party
    // operation receipts for those calls. Even a reader's read-only label cannot attribute their
    // local side effects to the separate Office log GET. An empty inventory also grants no shortcut.
    if (diagnosticInput && !(retainedAudit && neverLaunched || retry) || !noWrites) {
        if (saved) throw new Error('Saved CI diagnosis no-external-write proof changed');
        return false; // A bound blocked/external audit leaves the existing READ-BACK ONLY route available.
    }
    if (!saved) {
        mkdirSync(root, { recursive: true }); const path = resolve(root, `ci-diagnosis-readback-${crypto.randomUUID()}.json`);
        writeFileSync(path, JSON.stringify({ audit, originalFiles: original.files, nativeFile: native.file, readerFiles: proof.files, logCacheRunId, localLogCaches: logCaches, diagnosticInput, retry }, null, 2), { mode: 0o600, flag: 'wx' });
        job.ciRecoveryNoWriteProof = { attemptAt, originalWorkerId: writer.id, readerWorkerId: readerId, evidencePath: path, sha256: artifact(store, path).sha256 };
        store.emit('merge-ci-original-reconciled', 'Original completed CI diagnosis independently verified as no external writes; original result and full native evidence retained.', 'pm', job.key);
    }
    return retry ? 'verified-retry' as const : true;
}
