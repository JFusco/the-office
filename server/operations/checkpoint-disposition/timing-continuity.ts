import type { Store } from '../../store/store';

/** An independent append count and generation retained outside the queue timing rows. */
export function timingJournalMarker(store: Pick<Store, 'db'>) {
    return store.db.prepare(`SELECT generation,append_count AS appendCount,discontinuous FROM queue_timing_journal_marker WHERE id=1
        AND (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='queue_timings'
            AND name IN ('mark_queue_timing_append','mark_queue_timing_delete','mark_queue_timing_update'))=3`)
        .get() as { generation: string; appendCount: number; discontinuous: number } | undefined;
}

export function verifyTimingContinuity(store: Store, witness: { generation: string; throughRows: number } | undefined, through: string) {
    const marker = timingJournalMarker(store);
    const retained = store.db.prepare(`SELECT COUNT(*) AS total,
        COUNT(CASE WHEN json_extract(body,'$.claimedAt')<=? THEN 1 END) AS throughRows FROM queue_timings`)
        .get(through) as { total: number; throughRows: number };
    if (!witness || !marker || marker.discontinuous || marker.generation !== witness.generation ||
        marker.appendCount !== retained.total || retained.throughRows !== witness.throughRows)
        throw Error('The retained timing journal does not have verified continuity');
}
