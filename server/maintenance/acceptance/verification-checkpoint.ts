import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenanceEditorSettlement, MaintenancePublicationCandidate as Candidate } from '../../../src/shared';
import type { Store } from '../../store/store';
import { acceptanceHold } from './attempt';
import { accountedSamples, verifySampleBytes } from '../publication/sampled-settlement-readback';

/** The stored clearance belongs to the original work record, proposal and whole watch. */
export function assertSampledCheckpoint(candidate: Candidate, attempt: Attempt, recovering = false) {
    if (!attempt.validation) {
        if (attempt.watchVersion === 2 && (recovering || attempt.admitted || attempt.verdict?.outcome === 'passed'))
            return acceptanceHold('The original sampled verification checkpoint is missing; preserve the clone');
        return;
    }
    if (attempt.watchVersion !== 2) {
        if (attempt.validation.sampledWatchSha256 || candidate.editor?.watchVersion === 2)
            return acceptanceHold('A sampled clearance cannot be reused under a historical watch');
        return;
    }
    const editor = candidate.editor, original = editor?.settlements?.[0]?.sampledWatch;
    if (!editor || !accountedSamples(editor) || !original || original.cloneId !== attempt.cloneId ||
        original.attemptId !== attempt.id || original.workerId !== attempt.workerId || original.policyDigest !== attempt.policyDigest ||
        attempt.validation.sampledWatchSha256 !== original.journalSha256 ||
        attempt.validation.head !== attempt.head || attempt.validation.workerId !== attempt.workerId)
        return acceptanceHold('The sampled clearance no longer matches its original attempt, worker, head or watch');
}

/** Settlement belongs to this exact returned assignment. It authorizes only deterministic verification. */
export function checkpointVerification(store: Store, candidate: Candidate, attempt: Attempt, settlement?: MaintenanceEditorSettlement) {
    const editor = candidate.editor;
    if (!editor || !attempt.head || !attempt.workerId) return acceptanceHold('A v2 verification checkpoint needs its returned editor assignment');
    if (attempt.validation) {
        assertSampledCheckpoint(candidate, attempt);
        if (attempt.validation.head !== attempt.head || attempt.validation.workerId !== attempt.workerId)
            return acceptanceHold('The saved v2 verification checkpoint belongs to another result');
        return;
    }
    if (!settlement?.settled || settlement.window !== 'whole' || settlement.coverage !== 'complete' || settlement.holdersAtEnd !== 0)
        return acceptanceHold('A v2 editor needs an independently settled whole watch before verification');
    if ((attempt.watchVersion === 2) !== (editor.watchVersion === 2) ||
        (attempt.watchVersion === 2) !== !!settlement.sampledWatch)
        return acceptanceHold('The editor watch does not match the admitted verification operation');
    if (attempt.watchVersion === 2) {
        const original = settlement.sampledWatch!;
        const workers = store.state.workLog?.filter(work => work.id === attempt.workerId);
        const worker = workers?.[0];
        if (editor.settlements?.length || original.attemptId !== attempt.id || original.cloneId !== attempt.cloneId ||
            original.workerId !== attempt.workerId || original.policyDigest !== attempt.policyDigest || workers?.length !== 1 || !worker || worker.requestId !== attempt.runId ||
            worker.stage !== 'proposal' || worker.role !== 'developer' || worker.status !== 'completed' || worker.executionStatus !== 'completed' ||
            !worker.endedAt || !Number.isSafeInteger(worker.processId) || worker.processId! < 1 || worker.failure || worker.completionAccepted)
            return acceptanceHold('The sampled editor watch lacks its normally completed native worker and original assignment');
        verifySampleBytes(editor, settlement);
    }
    const saved = editor.settlements;
    editor.settlements = [...(saved ?? []), settlement];
    attempt.validation = { head: attempt.head, workerId: attempt.workerId, at: store.clock.now().toISOString(), phase: 'verification',
        ...(settlement.sampledWatch ? { sampledWatchSha256: settlement.sampledWatch.journalSha256 } : {}) };
    try { store.save(); } catch (error) { delete attempt.validation; editor.settlements = saved; throw error; }
}

/** A separately authorized supply completion may wake only this same immutable attempt. */
export function recordSupplyWait(store: Store, attempt: Attempt) {
    const current = attempt.validation;
    if (!current || current.head !== attempt.head || current.workerId !== attempt.workerId || attempt.admitted)
        return acceptanceHold('Supply wait does not match a settled, unadmitted editor attempt');
    if (current.phase === 'supply-wait') return;
    attempt.validation = { ...current, phase: 'supply-wait' };
    try { store.save(); } catch (error) { attempt.validation = current; throw error; }
}

export function pendingVerification(attempt: Attempt) {
    return !!attempt.validation && attempt.validation.head === attempt.head && attempt.validation.workerId === attempt.workerId &&
        ['verification', 'supply-wait'].includes(attempt.validation.phase) && !attempt.admitted && !attempt.verdict;
}
