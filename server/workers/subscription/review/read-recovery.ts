import { DatabaseSync } from 'node:sqlite';
import { reservationPath } from '../slot';
import { cases } from './cases';
import { recoveryHistory } from './recovery-ledger';
import { recoveryReport } from './recovery-report';
import { studyId } from './selection';

// Do not take a slot, create a database or expose raw rows. Until the
// sequence ends, disclose progress only and keep the grader out of it.
export function readRecovery(directory: string, study: string) {
    if (!studyId.test(study)) throw Error('Invalid study');
    const db = new DatabaseSync(reservationPath(directory).path, { readOnly: true });
    try {
        const { entries, settings, first, retry, stop } = recoveryHistory(db, study);
        if (!settings) throw Error('Unknown recovery study');
        const { provider, revision, model, effort } = settings;
        const incompleteHold = stop === 'held' &&
            entries.filter(row => row.attempt === 'first' && row.outcome !== null).length < cases.length * 2;
        const report = first || incompleteHold
            ? { status: stop ?? 'in-progress', requests: entries.length, firstAttemptsComplete: false, retryAvailable: !!retry }
            : recoveryReport(entries);
        return { provider, revision, model, effort, ...report };
    } finally { db.close(); }
}
