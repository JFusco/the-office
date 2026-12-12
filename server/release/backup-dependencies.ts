import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import type { BackupInput, BackupInventory, StoreSchema } from './backup-stores';
import { checkArtifact, type ArtifactReference } from './restore-artifacts';
import { measureFile, recoveryFile, type FileProof, type LearningPacketProof } from './restore-files';
import { deployPaths } from './deploy-paths';

export interface RecoveryDependency extends FileProof {
    owner: string;
    kind: 'archive' | 'evidence' | 'pin' | 'release' | 'manifest' | 'journal' | 'controller' | 'overlord';
    /** Relative to the original data root. A copy, when present, is relative to this backup. */
    path: string;
    copy?: string;
    schema?: StoreSchema;
}

/** The service is stopped. The controller owns the deploy lock and is waiting for this step. */
export async function backupDependencies(input: BackupInput, staging: string, inventory: BackupInventory, artifacts: ArtifactReference[], schemaOf: (db: DatabaseSync) => StoreSchema) {
    const { dataRoot, operation } = input, { gaps, dependencies } = inventory;
    const files = new Map<string, RecoveryDependency>();
    const packets = new Map<string, LearningPacketProof>();
    function record(kind: RecoveryDependency['kind'], owner: string, path: string, bytes?: number) {
        const key = JSON.stringify([kind, owner, path]);
        if (files.has(key)) return files.get(key);
        try {
            const source = recoveryFile(dataRoot, path);
            const copy = kind === 'archive' || kind === 'evidence' ? undefined : 'recovery/' + path;
            if (copy) mkdirSync(dirname(resolve(staging, copy)), { recursive: true, mode: 0o700 });
            const proof = measureFile(source, kind === 'archive', bytes, copy ? resolve(staging, copy) : undefined,
                kind === 'evidence' ? packet => packets.set(path, packet) : undefined);
            const dep = { kind, owner, path, ...proof, ...(copy && { copy }) };
            files.set(key, dep);
            dependencies.push(dep);
            return dep;
        } catch { gaps.push(`${owner}: missing or invalid ${kind} ${path}`); }
    }

    for (const archive of inventory.archives) {
        const owner = input.databases.find(database => dirname(database.path) === dirname(archive.directory))?.name;
        if (!owner) gaps.push('Archive owner unknown: ' + archive.directory);
        for (const file of archive.files)
            record('archive', owner ?? 'unknown', relative(dataRoot, resolve(archive.directory, file.name)), file.bytes);
    }
    for (const ref of artifacts) {
        const dep = record('evidence', ref.owner, ref.path);
        if (dep) checkArtifact(ref, dep, packets.get(ref.path), gaps);
    }

    const paths = deployPaths(dataRoot), path = relative(dataRoot, paths.controllerStore);
    const copy = 'recovery/' + path, target = resolve(staging, copy);
    try {
        const source = new DatabaseSync(recoveryFile(dataRoot, path), { readOnly: true });
        try {
            mkdirSync(dirname(target), { recursive: true, mode: 0o700 });
            const schema = schemaOf(source);
            await backup(source, target);
            dependencies.push({ kind: 'controller', owner: 'office-deploy', path, copy, schema, ...measureFile(target) });
        } finally { source.close(); }
    } catch { gaps.push('Controller database unavailable'); }

    record('journal', 'office-deploy', 'deployments/' + operation + '.jsonl');
    for (const [kind, filename] of [['release', 'active-release.json'], ['pin', 'controller-pin.json']] as const) {
        const dep = record(kind, 'office-deploy', filename);
        if (!dep?.copy) continue;
        try {
            const identity = JSON.parse(readFileSync(resolve(staging, dep.copy), 'utf8'));
            if (!/^[a-f0-9]{40}$/.test(identity.commit)) throw Error('Invalid release commit');
            record('manifest', 'office-deploy', 'releases/' + identity.commit + '/release.json');
        } catch { gaps.push('Unreadable release identity: ' + filename); }
    }
    // A separately running writer must supply its own frozen checkpoint. Do not pretend to snapshot it.
    if (existsSync(resolve(dataRoot, 'overlord'))) gaps.push('Overlord checkpoint requires a coordinated export');
}
