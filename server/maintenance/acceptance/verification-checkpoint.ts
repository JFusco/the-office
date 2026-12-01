import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenanceEditorSettlement, MaintenancePublicationCandidate as Candidate } from '../../../src/shared';
import type { Store } from '../../store/store';
import { acceptanceHold } from './attempt';

/** Settlement belongs to this exact returned assignment. It authorizes only deterministic verification. */
export function checkpointVerification(store: Store, candidate: Candidate, attempt: Attempt, settlement?: MaintenanceEditorSettlement) {
    const editor = candidate.editor;
    if (!editor || !attempt.head || !attempt.workerId) return acceptanceHold('A v2 verification checkpoint needs its returned editor assignment');
    if (attempt.validation) {
        if (attempt.validation.head !== attempt.head || attempt.validation.workerId !== attempt.workerId)
            return acceptanceHold('The saved v2 verification checkpoint belongs to another result');
        return;
    }
    if (!settlement?.settled || settlement.window !== 'whole' || settlement.coverage !== 'complete' || settlement.holdersAtEnd !== 0)
        return acceptanceHold('A v2 editor needs an independently settled whole watch before verification');
    const saved = editor.settlements;
    editor.settlements = [...(saved ?? []), settlement];
    attempt.validation = { head: attempt.head, workerId: attempt.workerId, at: store.clock.now().toISOString(), phase: 'verification' };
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
