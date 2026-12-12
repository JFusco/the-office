import { closeSync, openSync, readSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import type { OfficeKnowledge, OfficeSnapshot } from '../../src/shared';
import { project as observer } from '../overlord/read-checkpoint';
import { observerProof } from './observer-proof';
import { ControlStore } from '../store/control-store';
import { readSaved, savedText } from '../store/saved-state';
import { Store } from '../store/store';
import { schemaOf, type StoreSchema } from './backup-stores';
import { restoreReferences } from './restore-references';
import { checkArtifact, restoreArtifacts } from './restore-artifacts';
import type { LearningPacketProof } from './restore-files';
import type { RecoveryDependency } from './backup-dependencies';

interface RestoreDatabase {
    file: string;
    owner: string;
    schema: StoreSchema;
    sourceRoot: string;
    projectRoot: string;
    dependencies: RecoveryDependency[];
    packets: ReadonlyMap<string, LearningPacketProof>;
    officeLessons: ReadonlyMap<string, number>;
}

const officeRevisions = (knowledge: OfficeKnowledge) => new Map(knowledge.lessons
    .filter(lesson => lesson.scope === 'office').map(lesson => [lesson.id, lesson.revision]));

/** Only called with a private, checksum-verified copy. No scheduler, provider, process probe or dispatch. */
export function restoreDatabase(input: RestoreDatabase, gaps: string[]) {
    const { file, owner, schema, sourceRoot, projectRoot, dependencies, packets, officeLessons } = input;
    const header = Buffer.alloc(100), fd = openSync(file, 'r');
    try {
        if (readSync(fd, header) !== header.length || header.toString('ascii', 0, 16) !== 'SQLite format 3\0'
            || header.readUInt32BE(60) !== schema.userVersion || schema.userVersion !== 0)
            throw Error('Unsupported SQLite header or user version');
    } finally { closeSync(fd); }

    let checkpoint: string | undefined;
    let state: OfficeSnapshot | undefined, original = '', revisions: Map<string, number> | undefined;
    const db = new DatabaseSync(file, { readOnly: true, allowExtension: false });
    try {
        db.exec('PRAGMA trusted_schema=OFF');
        if (schemaOf(db).schemaDigest !== schema.schemaDigest) throw Error('Schema digest mismatch');
        const rows = db.prepare('PRAGMA integrity_check').all();
        if (rows.length !== 1 || rows[0].integrity_check !== 'ok') throw Error('SQLite integrity check failed');
        if (db.prepare('PRAGMA foreign_key_check').get()) throw Error('SQLite foreign key check failed');
        const table = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?");
        if (owner === 'office-control') {
            if (!db.prepare('SELECT 1 FROM configuration WHERE id = 1').get()) throw Error('Missing Office control configuration');
            const row = table.get('office_knowledge') && db.prepare('SELECT body FROM office_knowledge WHERE id = 1').get();
            revisions = row ? officeRevisions(JSON.parse(String(row.body))) : new Map();
        } else {
            const missing = ['effects', 'work_claims', 'admissions'].filter(name => !table.get(name));
            if (missing.length) throw Error('Missing required ledger tables: ' + missing.join(', '));
            const raw = savedText(readSaved(db));
            if (!raw) throw Error('Missing project state');
            state = JSON.parse(raw) as OfficeSnapshot;
            if (!state.project || state.project.id !== owner) throw Error('Saved project identity mismatch');
            for (const ref of restoreArtifacts(db, owner, sourceRoot, projectRoot, gaps)) {
                const dep = dependencies.find(dep => dep.kind === 'evidence' && dep.owner === owner && dep.path === ref.path);
                if (dep) checkArtifact(ref, dep, packets.get(ref.path), gaps);
                else gaps.push(owner + ': missing evidence binding ' + ref.path);
            }
            if (owner === observer.id) checkpoint = observerProof(db);
            original = restoreReferences(db, owner, state, gaps, officeLessons);
        }
    } finally { db.close(); }

    // Use the store's real migration and save path twice, without starting any worker or running recovery against PIDs.
    for (let pass = 1; pass <= 2; pass++) {
        if (!state?.project) {
            const control = new ControlStore(file);
            try {
                control.configuration();
                if (!isDeepStrictEqual(officeRevisions(control.knowledge()), revisions))
                    throw Error('Office lesson identities changed on restart ' + pass);
            } finally { control.close(); }
            continue;
        }
        const restored = new Store(file, state.project, dirname(file));
        try {
            const saved = JSON.parse(savedText(readSaved(restored.db))!) as OfficeSnapshot;
            if (checkpoint && observerProof(restored.db) !== checkpoint)
                throw Error('Observer decision, claims or receipts changed on restart ' + pass);
            if (restoreReferences(restored.db, owner, saved, gaps, officeLessons) !== original)
                throw Error('Outstanding intents or lesson references changed on restart ' + pass);
        } finally { restored.close(); }
    }
    return revisions;
}
