import type { DatabaseSync } from 'node:sqlite';

/** New work a project admitted: a scheduler claim, an effect intent, a harness request or a delivery request. */
export type AdmissionKind = 'claim' | 'effect' | 'request' | 'delivery';
export interface Admission { seq: number; kind: AdmissionKind; ref: string; at: string }
export interface AdmissionJournalMarker { generation: string; sequence: number; discontinuous: boolean }

/**
 * Appends one row to the project's `admissions` table (created in store-schema.ts). Call it inside the
 * transaction that makes the admitting write, so the row commits or rolls back with it. Its trigger
 * advances the separate continuity marker in the same statement, including for standalone inserts.
 */
export function recordAdmission(db: DatabaseSync, kind: AdmissionKind, ref: string, at: string): void {
    const result = db.prepare(`INSERT INTO admissions(kind,ref,at)
        SELECT ?,?,? WHERE EXISTS (SELECT 1 FROM admission_journal_marker WHERE id=1)`).run(kind, ref, at);
    if (Number(result.changes) !== 1) throw Error('The admission journal handoff is in progress');
}

/** The highest sequence number so far, 0 when nothing was admitted. AUTOINCREMENT keeps it monotonic. */
export function admissionCursor(db: DatabaseSync): number {
    return Number((db.prepare('SELECT COALESCE(MAX(seq),0) AS seq FROM admissions').get() as { seq: number }).seq);
}

/** Everything admitted after a cursor, oldest first. */
export function admissionsSince(db: DatabaseSync, cursor: number): Admission[] {
    return db.prepare('SELECT seq,kind,ref,at FROM admissions WHERE seq>? ORDER BY seq').all(cursor) as unknown as Admission[];
}

export function admissionJournalMarker(db: DatabaseSync): AdmissionJournalMarker | undefined {
    const marker = db.prepare(`SELECT generation,last_seq,discontinuous FROM admission_journal_marker WHERE id=1
        AND (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='admissions'
            AND name IN ('mark_admission_append','guard_admission_identity'))=2`)
        .get() as { generation: string; last_seq: number; discontinuous: number } | undefined;
    if (marker) return { generation: marker.generation, sequence: marker.last_seq, discontinuous: marker.discontinuous !== 0 };
}

/** The exact admissions present when the old marker was retired, retained outside the active journal. */
export function admissionJournalHandoff(db: DatabaseSync, generation: string) {
    const row = db.prepare('SELECT successor,last_seq,discontinuous,body FROM admission_journal_handoffs WHERE generation=?')
        .get(generation) as { successor: string | null; last_seq: number; discontinuous: number; body: string } | undefined;
    if (!row || row.discontinuous !== 0) return;
    const admissions = JSON.parse(row.body) as Admission[];
    if (!Array.isArray(admissions) || admissions.length !== row.last_seq ||
        admissions.some((admission, index) => admission?.seq !== index + 1)) return;
    return { successor: row.successor, sequence: row.last_seq, admissions };
}
