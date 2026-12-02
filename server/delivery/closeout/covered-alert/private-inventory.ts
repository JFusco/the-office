import { DatabaseSync } from 'node:sqlite';
import { resolve } from 'node:path';
import type { OfficeSnapshot } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { systemClock } from '../../../office/clock';
import { readSaved, savedText } from '../../../store/saved-state';
import { assessmentSubject } from './assessment';
import { originalWriter } from './original-writer';

/** Reconciliation gets fingerprints and subject identity. Raw commands and outputs stay in the native file. */
export function privateInventory(
    project: Store['project'],
    dataRoot: string,
    id: string,
    roots?: { claude: string; codex: string }
) {
    const db = new DatabaseSync(resolve(dataRoot, 'office.sqlite'), { readOnly: true });
    try {
        db.exec('BEGIN');
        const saved = savedText(readSaved(db));
        if (!saved) throw new Error('Missing saved Office state.');
        const state: OfficeSnapshot = JSON.parse(saved);
        const jobs = state.coordination?.jobs?.filter((job) => job.id === id);
        if (jobs?.length !== 1) throw new Error('Missing unique original delivery.');
        const [job] = jobs;
        const records = state.coordination?.alertIssues?.filter(
            (r) => job.key === 'GH-' + r.issue && r.id === 'dependabot-alert-' + r.alert
        );
        if (records?.length !== 1 || !job.stop) throw new Error('Missing exact tracking issue and stop.');
        const store = { db, project, dataRoot, state, clock: systemClock };
        const proof = originalWriter(store, job, roots);
        return { subject: assessmentSubject(store, job, records[0], proof), actions: proof.actions, retained: proof.retained };
    } finally {
        db.close();
    }
}
