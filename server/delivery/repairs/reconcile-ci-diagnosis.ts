import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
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
import type { TicketJob } from '../../../src/shared';

const Audit = z.object({ outcome: z.enum(['passed', 'blocked']), originalWorkerId: z.string(), nativeSha256: z.string(),
    completeNativeExecution: z.boolean(), noExternalWrites: z.boolean(), summary: z.string(),
    calls: z.array(z.object({ id: z.string(), inputSha256: z.string(), classification: z.enum(['read-only', 'owned-diagnostic', 'external', 'unknown']) }).strict()) }).strict();

type AuditInput = ReturnType<typeof auditLogInput>;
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

export function assertSavedCIAuditOnly(delivery: GitHubDelivery, job: TicketJob) {
    const saved = job.ciRecoveryNoWriteProof;
    if (!saved) return;
    const { retry, diagnosticInput, audit } = readSavedProof(delivery.store, resolve(delivery.store.dataRoot, 'ticket-work', job.id), saved);
    if (retry !== undefined || diagnosticInput !== undefined)
        throw new Error('Saved CI diagnosis requires its original diagnostic bindings');
    const original = Audit.parse(audit);
    if (original.originalWorkerId !== saved.originalWorkerId || original.outcome !== 'passed' || !original.noExternalWrites)
        throw new Error('Saved CI diagnosis no-external-write proof changed');
}

/** A prior needs-human diagnosis is settled only by an actual full native no-external-write audit. */
export async function reconcileCIDiagnosis(delivery: GitHubDelivery, job: TicketJob, roots?: Parameters<typeof offlineNativeEvidence>[3], readCaches = ghLogCacheEvidence, stage: 'ci-recovery' | 'closeout' = 'ci-recovery') {
    const { store } = delivery, attemptAt = job.ciRecoveryAttemptAt, head = job.head, merged = job.mergeCommit;
    if (!attemptAt) return false;
    const writer = store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'ci-recovery' && w.role === 'pm' && w.startedAt >= attemptAt)
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt))[0];
    const saved = structuredClone(job.ciRecoveryNoWriteProof);
    if (stage === 'closeout' && (!saved || job.ciPublisherRecovery)) throw Error('Original retry proof required for closeout');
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
    const native = readNative(), root = resolve(store.dataRoot, 'ticket-work', job.id), logCaches = diagnosticInput ? [] : readCaches(job, writer);
    const assertCurrent = () => {
        assertDeliveryMayMutate(store, delivery.jobs, job, head);
        if (store.state.draining || job.status !== 'working' || job.stage !== stage || job.mergeCommit !== merged ||
            job.ciRecoveryAttemptAt !== attemptAt || job.ciFollowupKey) throw new Error('Original CI diagnosis reconciliation changed');
    };
    assertCurrent();
    let audit: z.infer<typeof Audit>, readerId: string, savedReaderFiles: typeof original.files | undefined;
    const retainedAudit = job.ciPublisherRecovery?.request.auditWorker;
    let savedRetry: unknown;
    const neverLaunched = diagnosticInput?.captureLaunch === 'not-started' &&
        diagnosticInput.assignment.disposition === 'gap' && !diagnosticInput.drift;
    if (saved) {
        if (saved.attemptAt !== attemptAt || saved.originalWorkerId !== writer.id)
            throw new Error('Saved CI diagnosis reconciliation identity changed');
        const proof = readSavedProof(store, root, saved);
        if (!isDeepStrictEqual(proof.originalFiles, original.files) || !isDeepStrictEqual(proof.nativeFile, native.file)) throw new Error('Original CI diagnosis evidence changed');
        if (!isDeepStrictEqual(proof.localLogCaches || [], logCaches)) throw new Error('Original CI diagnosis log-cache evidence changed');
        if (!sameAuditInput(proof.diagnosticInput, diagnosticInput)) throw new Error('Saved CI diagnosis workflow-log input changed');
        savedRetry = proof.retry;
        audit = Audit.parse(proof.audit); readerId = saved.readerWorkerId; savedReaderFiles = proof.readerFiles;
    } else if (retainedAudit) {
        if (!neverLaunched) throw new Error('Successor recovery requires a verified pre-launch capture refusal');
        const retained = store.state.workLog?.filter(w => w.id === retainedAudit && w.requestId === job.id &&
            w.stage === 'ci-recovery-original-readback' && w.role === 'pm' && completedExecution(store, w)) ?? [];
        if (retained.length !== 1) throw new Error('Original independent diagnosis audit is unavailable');
        const [reader] = retained;
        retiredStageClaim(store, job, 'ci-recovery', reader.claimId);
        audit = Audit.parse(continuationWorkerProof(store, job, reader, true, store.project.repo).result);
        readerId = reader.id;
    } else {
        // The reader starts in the primary checkout; a failed instruction read stops before it is dispatched.
        const instructions = await readCIInstructions(delivery, assertCurrent);
        const before = new Set(store.state.workLog?.map(w => w.id));
        const scope = diagnosticInput ? `The original assignment's Office-owned diagnostic reference and local read-back are ${JSON.stringify(diagnosticInput)}. The reader and writer evidence pertains only to this separate Office operation. It cannot classify any original worker call. Uncovered shell ZIPs and implicit caches remain unknown even when the run, timing, filename or digest match. Never grant owned-diagnostic to a worker's cache or to changes to the reserved archive/receipt. A worker diagnostic requires positive proof in its own ticket or completed output. Do not run workflow log commands or write diagnostic evidence.` : `Owned diagnostics are permitted ONLY in ${root}, that original worker's own completed-output.json, or a listed exact cache file that meets the conditions below; any other local write is unapproved. Additional POTENTIAL local GitHub CLI log-cache facts: ${JSON.stringify(logCaches)}. These facts alone never prove who wrote a file or authorize any external operation. A listed exact file may count as owned-diagnostic ONLY when the actual complete paired gh run view --log/--log-failed read and result explain that cache for the saved run, including command timing, filename, creation/modification times and current digest. Explain that positive causal correspondence in the audit summary; a filename or an empty remote search is insufficient. GitHub CLI run-log cache creation during an otherwise read-only log command is a local diagnostic, not a remote issue/card mutation. Unlisted cache paths and arbitrary home/cache/config writes remain unapproved. Do not run log commands, create caches or modify the listed originals during this audit; read existing evidence only.`;
        audit = await delivery.engine.agents.run('pm', `READ-BACK ONLY. Reconcile the original completed CI diagnosis ${writer.id} for ${job.prUrl}, merge ${merged}, attempt marker ${attemptAt}. It returned needs-human and issue=0; that statement alone does not prove no effects. Audit EVERY paired call and result in the complete retained native session ${JSON.stringify(native.file)} (${native.recordCount} records), including arbitrary shell/Python/subprocess bodies, nested tool orchestration and approval rejections. Bind each actual call id and SHA256 of its full original input: ${JSON.stringify(native.calls.map(c => ({ id: c.id, name: c.name, inputSha256: digest(c.input) })))}. Read the owning native file and original assignment/result artifacts ${JSON.stringify(original.files)}. Classify read-only, owned-diagnostic, external or unknown. ${scope} Any source/Git/config write, external mutation attempt, unpaired/unknown effect or incomplete audit blocks noExternalWrites. An empty provider search is never proof that a write did not happen. Do not create/adopt issues or cards, retry CI, change source or resolve uncertain effects by assertion. Return passed only with complete positive no-external-write proof; otherwise blocked with the original uncertainty and next owner. This audit does not certify current CI or delivery closeout.
${instructions.block}`, Audit,
            { cwd: store.project.repo, suppliedInstructions: instructions.reference, readOnly: true, ticket: job.key, requestId: job.id, stage: 'ci-recovery-original-readback', timeout: 15 * 60 * 1000 });
        const readers = store.state.workLog?.filter(w => !before.has(w.id) && w.requestId === job.id && w.stage === 'ci-recovery-original-readback') || [];
        if (readers.length !== 1) throw new Error('One actual CI diagnosis read-back worker required');
        readerId = readers[0].id;
    }
    const reader = store.state.workLog?.find(w => w.id === readerId);
    if (!reader || reader.role !== 'pm' || reader.stage !== 'ci-recovery-original-readback' || !completedExecution(store, reader) ||
        !saved && !retainedAudit && currentAssignment() && reader.claimId !== currentAssignment()!.claim.id) throw new Error('CI diagnosis read-back completion missing');
    const proof = continuationWorkerProof(store, job, reader, true, store.project.repo);
    if (saved && !isDeepStrictEqual(proof.files, savedReaderFiles) || !isDeepStrictEqual(proof.result, audit) || audit.originalWorkerId !== writer.id || audit.nativeSha256 !== native.file.sha256 ||
        !audit.completeNativeExecution || audit.calls.length !== native.calls.length || new Set(audit.calls.map(c => c.id)).size !== native.calls.length ||
        native.calls.some(c => !audit.calls.some(a => a.id === c.id && a.inputSha256 === digest(c.input))))
        throw new Error('Complete original CI diagnosis audit identity required');
    const noWrites = audit.outcome === 'passed' && audit.noExternalWrites &&
        audit.calls.every(c => ['read-only', 'owned-diagnostic'].includes(c.classification));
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
    if (!diagnosticInput && !isDeepStrictEqual(readCaches(job, writer), logCaches)) throw new Error('Original CI diagnosis log-cache evidence changed during audit');
    assertCurrent();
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
        writeFileSync(path, JSON.stringify({ audit, originalFiles: original.files, nativeFile: native.file, readerFiles: proof.files, localLogCaches: logCaches, diagnosticInput, retry }, null, 2), { mode: 0o600, flag: 'wx' });
        job.ciRecoveryNoWriteProof = { attemptAt, originalWorkerId: writer.id, readerWorkerId: readerId, evidencePath: path, sha256: artifact(store, path).sha256 };
        store.emit('merge-ci-original-reconciled', 'Original completed CI diagnosis independently verified as no external writes; original result and full native evidence retained.', 'pm', job.key);
    }
    return retry ? 'verified-retry' as const : true;
}
