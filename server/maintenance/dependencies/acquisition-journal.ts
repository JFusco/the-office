import { closeSync, lstatSync, openSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { dependencyPath, type DependencyFiles } from './dependency-inputs';
import { canonicalDependencyJSON, dependencyHash, sha256Pattern, supplyWait } from './dependency-policy';
import { privateDirectory } from './protected-files';
import type { SupplyJournal, SupplyPackage } from './dependency-supply';

export interface DependencyRequestBinding {
    project: string;
    base: string;
    head: string;
    tree: string;
    acceptancePolicyDigest: string;
    policyDigest: string;
    materializationPolicyDigest: string;
    inputsDigest: string;
}
export interface DependencyAcquisitionRequest {
    id: string;
    binding: DependencyRequestBinding;
    observedAt: string;
    cause: 'miss' | 'expired';
    files: DependencyFiles;
}

const requestId = (binding: DependencyRequestBinding) => dependencyHash(canonicalDependencyJSON(binding));
const filesLimit = 128 * 1024 * 1024;

const schema = `
    CREATE TABLE IF NOT EXISTS dependency_requests (
        id TEXT PRIMARY KEY, binding TEXT NOT NULL, observed_at TEXT NOT NULL, cause TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS dependency_request_files (
        request_id TEXT NOT NULL REFERENCES dependency_requests(id), file TEXT NOT NULL, bytes BLOB NOT NULL,
        PRIMARY KEY(request_id, file)
    );
    CREATE TABLE IF NOT EXISTS dependency_acquisitions (
        id TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES dependency_requests(id),
        approval_digest TEXT NOT NULL, nonce TEXT UNIQUE NOT NULL, input_scope TEXT NOT NULL,
        started_at TEXT NOT NULL, completed_at TEXT
    );
    CREATE UNIQUE INDEX IF NOT EXISTS one_unresolved_dependency_acquisition
        ON dependency_acquisitions(input_scope) WHERE completed_at IS NULL;
    CREATE TABLE IF NOT EXISTS dependency_captures (
        acquisition_id TEXT NOT NULL REFERENCES dependency_acquisitions(id), position INTEGER NOT NULL,
        evidence TEXT NOT NULL, metadata BLOB NOT NULL, payload BLOB NOT NULL,
        PRIMARY KEY(acquisition_id, position)
    );
`;

function withJournal<T>(root: string, create: boolean, read: (db: DatabaseSync) => T): T {
    const path = resolve(privateDirectory(root), 'dependency-acquisitions.sqlite');
    if (!lstatSync(path, { throwIfNoEntry: false }) && create) {
        try { closeSync(openSync(path, 'wx', 0o600)); }
        catch (error) { if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error; }
    }
    const file = lstatSync(path, { throwIfNoEntry: false });
    if (!file?.isFile() || file.nlink !== 1 || (file.mode & 0o077) || realpathSync(path) !== path)
        return supplyWait('acquisition', 'The protected dependency acquisition journal is absent or redirected');
    const db = new DatabaseSync(path);
    try {
        db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA synchronous=FULL; PRAGMA fullfsync=ON');
        if (create) db.exec(schema);
        return read(db);
    } finally { db.close(); }
}

function write<T>(db: DatabaseSync, operation: () => T): T {
    db.exec('BEGIN IMMEDIATE');
    try {
        const result = operation();
        db.exec('COMMIT');
        return result;
    } catch (error) {
        db.exec('ROLLBACK');
        throw error;
    }
}

function readRequest(db: DatabaseSync, id: string): DependencyAcquisitionRequest {
    const row = db.prepare('SELECT binding, observed_at, cause FROM dependency_requests WHERE id=?').get(id);
    if (!row || typeof row.binding !== 'string' || typeof row.observed_at !== 'string' ||
        (row.cause !== 'miss' && row.cause !== 'expired'))
        return supplyWait('acquisition', 'No exact dependency acquisition request is recorded');
    const binding = JSON.parse(row.binding) as DependencyRequestBinding;
    if (requestId(binding) !== id)
        return supplyWait('integrity', 'The saved dependency acquisition request does not match its identity');
    const files: Record<string, Uint8Array> = Object.create(null);
    let size = 0;
    for (const entry of db.prepare('SELECT file, bytes FROM dependency_request_files WHERE request_id=? ORDER BY file').iterate(id)) {
        if (typeof entry.file !== 'string' || !dependencyPath(entry.file) || !(entry.bytes instanceof Uint8Array) ||
            (size += entry.bytes.length) > filesLimit)
            return supplyWait('integrity', 'The recorded dependency request exceeds its input bounds');
        files[entry.file] = entry.bytes;
    }
    return { id, binding, observedAt: row.observed_at, cause: row.cause, files };
}

/** Persist only read-back verified dependency input bytes. Repeated prepares do not create a new approval. */
export function recordDependencyRequest(root: string, binding: DependencyRequestBinding,
    files: DependencyFiles, observedAt: string, cause: DependencyAcquisitionRequest['cause']): string {
    const id = requestId(binding);
    return withJournal(root, true, db => write(db, () => {
        if (db.prepare('INSERT OR IGNORE INTO dependency_requests VALUES (?, ?, ?, ?)')
            .run(id, canonicalDependencyJSON(binding), observedAt, cause).changes === 0) {
            const previous = readRequest(db, id);
            const digest = (entries: DependencyFiles) => canonicalDependencyJSON(Object.entries(entries)
                .map(([path, bytes]) => [path, dependencyHash(bytes)]).sort(([a], [b]) => a.localeCompare(b)));
            if (digest(previous.files) !== digest(files))
                return supplyWait('integrity', 'An existing acquisition request has contradictory input evidence');
            return id;
        }
        const insert = db.prepare('INSERT INTO dependency_request_files VALUES (?, ?, ?)');
        let size = 0;
        for (const [path, bytes] of Object.entries(files)) {
            const body = Buffer.from(bytes);
            if (!dependencyPath(path) || (size += body.length) > filesLimit)
                return supplyWait('acquisition', 'A dependency request is too large or has unsupported paths');
            insert.run(id, path, body);
        }
        return id;
    }));
}

export function readDependencyRequest(root: string, id: string): DependencyAcquisitionRequest {
    if (!sha256Pattern.test(id)) return supplyWait('acquisition', 'Invalid dependency acquisition request identity');
    return withJournal(root, false, db => readRequest(db, id));
}

interface JournalBinding {
    acquisitionId: string;
    requestId: string;
    approvalDigest: string;
    nonce: string;
    inputScope: string;
    /** Revalidate the protected approval, registry policy and trusted clock immediately before claim and completion. */
    assertCurrent(): Date;
}

/** A durable one-shot claim. An absent completion after a process restart leaves the dispatch unknown. */
export function dependencyAcquisitionJournal(root: string, binding: JournalBinding): SupplyJournal {
    let ownClaim = false;
    const assertId = (id: string) => {
        if (id !== binding.acquisitionId) return supplyWait('acquisition', 'The approval and acquisition identities differ');
    };
    const readAttempt = (db: DatabaseSync, id: string) => db.prepare(
        'SELECT request_id, approval_digest, nonce, input_scope, completed_at FROM dependency_acquisitions WHERE id=?').get(id);
    const assertAttempt = (attempt: ReturnType<typeof readAttempt>) => {
        if (!attempt || attempt.request_id !== binding.requestId || attempt.approval_digest !== binding.approvalDigest ||
            attempt.nonce !== binding.nonce || attempt.input_scope !== binding.inputScope)
            return supplyWait('acquisition', 'The recorded acquisition is not bound to the exact approved attempt');
        return attempt;
    };
    return {
        read(id) {
            assertId(id);
            return withJournal(root, false, db => {
                const record = readAttempt(db, id);
                if (!record) return undefined;
                const attempt = assertAttempt(record);
                if (attempt.completed_at === null) return { status: 'started' };
                const packages = db.prepare('SELECT position, evidence, metadata, payload FROM dependency_captures WHERE acquisition_id=? ORDER BY position')
                    .all(id).map((row, position): SupplyPackage => {
                        if (row.position !== position || typeof row.evidence !== 'string' || !(row.metadata instanceof Uint8Array) ||
                            !(row.payload instanceof Uint8Array))
                            return supplyWait('integrity', 'The saved acquisition capture set is incomplete');
                        return { evidence: JSON.parse(row.evidence), metadata: row.metadata, payload: row.payload };
                    });
                return { status: 'complete', packages };
            });
        },
        claim(id) {
            assertId(id);
            return withJournal(root, false, db => write(db, () => {
                const at = binding.assertCurrent().toISOString();
                // Renewal never blurs whether an earlier dispatch for the same request landed.
                if (db.prepare('SELECT 1 FROM dependency_acquisitions WHERE input_scope=? AND completed_at IS NULL').get(binding.inputScope))
                    return false;
                const changed = db.prepare('INSERT OR IGNORE INTO dependency_acquisitions VALUES (?, ?, ?, ?, ?, ?, NULL)')
                    .run(id, binding.requestId, binding.approvalDigest, binding.nonce, binding.inputScope, at).changes === 1;
                if (changed) ownClaim = true;
                return changed;
            }));
        },
        save(id, packages) {
            assertId(id);
            if (!ownClaim) return supplyWait('acquisition', 'No live acquisition owner can record a completion');
            withJournal(root, false, db => write(db, () => {
                const record = assertAttempt(readAttempt(db, id));
                if (record.completed_at !== null) return supplyWait('acquisition', 'The acquisition already has a durable result');
                const at = binding.assertCurrent().toISOString();
                const insert = db.prepare('INSERT INTO dependency_captures VALUES (?, ?, ?, ?, ?)');
                for (const [position, pkg] of packages.entries())
                    insert.run(id, position, JSON.stringify(pkg.evidence), pkg.metadata, pkg.payload);
                db.prepare('UPDATE dependency_acquisitions SET completed_at=? WHERE id=?').run(at, id);
            }));
            ownClaim = false;
        },
    };
}
