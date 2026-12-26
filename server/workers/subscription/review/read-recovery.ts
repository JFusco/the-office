import { DatabaseSync } from 'node:sqlite';
import { reservationPath } from '../slot';
import { caseIds } from './cases';
import { recoveryHistory } from './recovery-ledger';
import { recoveryReport } from './recovery-report';
import { studyId } from './selection';

// Do not take a slot, create a database or expose raw rows. Until the
// sequence ends, disclose progress only and keep the grader out of it.
export function readRecovery(directory: string, study: string) {
    if (!studyId.test(study)) throw Error('Invalid study');
    const db = new DatabaseSync(reservationPath(directory).path, { readOnly: true });
    try {
        const { entries, settings, first, retry, stop, set } = recoveryHistory(db, study);
        if (!settings) throw Error('Unknown recovery study');
        const { provider, revision, model, effort } = settings;
        const ids = caseIds(set);
        const incompleteHold = stop === 'held' &&
            entries.filter(row => row.attempt === 'first' && row.outcome !== null).length < ids.length * 2;
        const report = first || incompleteHold
            ? { status: stop ?? 'in-progress', requests: entries.length, firstAttemptsComplete: false, retryAvailable: !!retry }
            : recoveryReport(entries, set);
        // Preserve the exact report shape for the original studies.
        return { provider, revision, model, effort, ...(set === 'original' ? {} : { caseSet: set }), ...report };
    } finally { db.close(); }
}
