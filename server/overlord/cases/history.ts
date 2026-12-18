import type { OverlordEvent } from '../../../src/contracts/overlord-cases';
import type { Store } from '../../store/store';
import type { Entry } from '../investigation/journal';
import { caseEvent } from './replay';
import type { Control } from './pause';

/** Keep the first 32 decision receipts, initial observation and recent progress. Tool checkpoints repeat the same claim. */
export function history(store: Store, last: Entry): OverlordEvent[] {
    const rows = store.db.prepare(`SELECT body FROM investigation_log WHERE thread=? AND sequence IN (
        SELECT MIN(sequence) FROM investigation_log WHERE thread=?
        UNION SELECT sequence FROM (SELECT sequence FROM investigation_log WHERE thread=? ORDER BY sequence DESC LIMIT 64)
        UNION SELECT first FROM (SELECT MIN(sequence) AS first FROM investigation_log
            WHERE thread=? AND json_extract(body,'$.intervention.action') != 'wait'
            GROUP BY json_extract(body,'$.intervention.receipt') ORDER BY first LIMIT 32)
    ) ORDER BY sequence`).all(last.id, last.id, last.id, last.id);
    const events: OverlordEvent[] = [];
    let previous: Entry | undefined;
    for (const row of rows) {
        const entry: Entry = JSON.parse(String(row.body));
        if (entry.work.projectId !== store.project.id || entry.work.kind !== last.work.kind || entry.work.id !== last.work.id ||
            entry.id !== last.id || entry.ticketRunId !== last.ticketRunId) throw Error('Inconsistent Overlord case identity');
        if (entry.state === 'working' && previous?.claim === entry.claim) continue;
        events.push(caseEvent(entry, previous?.intervention?.receipt));
        previous = entry;
    }
    const controls = store.db.prepare('SELECT at, paused FROM investigation_controls WHERE thread=? ORDER BY sequence DESC LIMIT 32')
        .all(last.id) as unknown as Control[];
    for (const control of controls.reverse()) events.push({ at: control.at, actor: 'Operator',
        action: control.paused ? 'Paused takeover' : 'Resumed takeover', detail: '', receipt: '' });
    return events.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}
