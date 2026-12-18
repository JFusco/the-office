import type { Store } from '../../store/store';
import { digest } from '../repair-case';

export interface Control { at: string; sequence: number; paused: number }

export function lastControl(store: Store, id: string) {
    return store.db?.prepare('SELECT sequence, at, paused FROM investigation_controls WHERE thread=? ORDER BY sequence DESC LIMIT 1')
        .get(id) as Control | undefined;
}

export const paused = (store: Store, id: string) => lastControl(store, id)?.paused === 1;
export const caseRevision = (id: string, seq: number, control?: Control) => digest([id, seq, control?.sequence ?? 0]);

/** A pause prevents new Overlord work. It never interrupts a delivery or settles a provider operation. */
export function setPaused(store: Store, id: string, revision: string, value: boolean) {
    return store.transaction(() => {
        const row = store.db.prepare('SELECT sequence, body FROM investigation_log WHERE thread=? ORDER BY sequence DESC LIMIT 1').get(id);
        if (!row) return false;
        const entry = JSON.parse(String(row.body)), control = lastControl(store, id);
        if (entry.work.projectId !== store.project.id || entry.id !== id || entry.state === 'verified' ||
            revision !== caseRevision(id, Number(row.sequence), control) || !!control?.paused === value) return false;
        store.db.prepare('INSERT INTO investigation_controls(thread, at, paused) VALUES(?,?,?)')
            .run(id, store.clock.now().toISOString(), Number(value));
        return true;
    });
}
