import type { DatabaseSync } from 'node:sqlite';

const ledgerDefinitions = {
    effects: { table: 'effects', at: 'createdAt', attribution: ['attemptId', 'target'] },
    claims: { table: 'work_claims', at: 'claimedAt', attribution: ['stage'] },
} as const;
type Source = keyof typeof ledgerDefinitions;
const triggerNames = (table: string) => [`mark_${table}_append`, `mark_${table}_delete`, `mark_${table}_identity`];
const attributionPaths = ({ at, attribution }: typeof ledgerDefinitions[Source]) =>
    ['id', 'work.projectId', 'work.kind', 'work.id', at, ...attribution];

/** The fields independently guarded against reassignment in a retained work ledger. */
export function workLedgerAttribution(source: Source, body: unknown) {
    return Object.fromEntries(attributionPaths(ledgerDefinitions[source]).map(path => [
        path, path.split('.').reduce((value: unknown, key) =>
            value && typeof value === 'object' ? (value as Record<string, unknown>)[key] : undefined, body),
    ]));
}

export function initializeWorkLedgerContinuity(db: DatabaseSync) {
    db.exec(`CREATE TABLE IF NOT EXISTS work_ledger_markers (
        source TEXT PRIMARY KEY CHECK(source IN ('effects','claims')), generation TEXT NOT NULL,
        append_count INTEGER NOT NULL, discontinuous INTEGER NOT NULL CHECK(discontinuous IN (0,1))
    )`);
    for (const [source, ledger] of Object.entries(ledgerDefinitions)) {
        const { table } = ledger;
        const [append, remove, change] = triggerNames(table);
        const identityChanged = attributionPaths(ledger)
            .map(field => `json_extract(OLD.body,'$.${field}') IS NOT json_extract(NEW.body,'$.${field}')`).join(' OR ');
        db.exec(`
            UPDATE work_ledger_markers SET discontinuous=1 WHERE source='${source}'
                AND (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='${table}'
                    AND name IN ('${append}','${remove}','${change}'))<>3;
            CREATE TRIGGER IF NOT EXISTS ${append} AFTER INSERT ON ${table}
                BEGIN UPDATE work_ledger_markers SET append_count=append_count+1 WHERE source='${source}'; END;
            CREATE TRIGGER IF NOT EXISTS ${remove} AFTER DELETE ON ${table}
                BEGIN UPDATE work_ledger_markers SET discontinuous=1 WHERE source='${source}'; END;
            CREATE TRIGGER IF NOT EXISTS ${change} AFTER UPDATE ON ${table}
                WHEN OLD.id IS NOT NEW.id OR OLD.work_key IS NOT NEW.work_key OR
                    CASE WHEN json_valid(OLD.body) AND json_valid(NEW.body) THEN ${identityChanged}
                        ELSE OLD.body IS NOT NEW.body END
                BEGIN UPDATE work_ledger_markers SET discontinuous=1 WHERE source='${source}'; END;
            INSERT INTO work_ledger_markers(source,generation,append_count,discontinuous)
                SELECT '${source}',lower(hex(randomblob(16))),(SELECT COUNT(*) FROM ${table}),0
                WHERE NOT EXISTS (SELECT 1 FROM work_ledger_markers WHERE source='${source}');
        `);
    }
}

export function workLedgerMarker(db: DatabaseSync, source: Source) {
    const { table } = ledgerDefinitions[source];
    return db.prepare(`SELECT generation,append_count AS appendCount,discontinuous FROM work_ledger_markers
        WHERE source=? AND (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name=?
            AND name IN (?,?,?))=3`)
        .get(source, table, ...triggerNames(table)) as { generation: string; appendCount: number; discontinuous: number } | undefined;
}

export function verifyWorkLedgerContinuity(db: DatabaseSync, source: Source, witness: { generation: string; throughRows: number } | undefined, through: string) {
    const { table, at } = ledgerDefinitions[source];
    const marker = workLedgerMarker(db, source);
    const retained = db.prepare(`SELECT COUNT(*) AS total,
        COUNT(CASE WHEN json_extract(body,'$.${at}')<=? THEN 1 END) AS throughRows FROM ${table}`)
        .get(through) as { total: number; throughRows: number };
    if (!witness || !marker || marker.discontinuous || marker.generation !== witness.generation ||
        marker.appendCount !== retained.total || retained.throughRows !== witness.throughRows)
        throw Error(`The retained ${source} ledger does not have verified continuity`);
}
