import type { Store } from '../../store/store';

/** The event generation and high-water ID survive replacement of the event table. */
export function eventJournalMarker(store: Pick<Store, 'db'>) {
    return store.db.prepare(`SELECT generation,last_id AS lastId,discontinuous FROM event_journal_marker WHERE id=1
        AND (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='events'
            AND name IN ('mark_event_append','mark_event_delete','mark_event_edit'))=3`)
        .get() as { generation: string; lastId: number; discontinuous: number } | undefined;
}

export function verifyEventContinuity(store: Store, first: number, through: number) {
    const marker = eventJournalMarker(store);
    const retained = store.db.prepare('SELECT COUNT(*) AS rows, MAX(id) AS lastId FROM events WHERE id>=?')
        .get(first) as { rows: number; lastId: number | null };
    const sequence = store.db.prepare("SELECT seq FROM sqlite_sequence WHERE name='events'").get()?.seq;
    if (!marker || marker.discontinuous || marker.lastId !== sequence || marker.lastId !== retained.lastId ||
        through > marker.lastId || retained.rows !== marker.lastId - first + 1)
        throw Error('The retained event journal does not have verified continuity');
    return marker;
}
