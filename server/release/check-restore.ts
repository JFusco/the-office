import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, resolve } from 'node:path';
import { readActiveRelease } from './active-release';
import { INVENTORY_FILE, type StoreSchema } from './backup-stores';
import { readControllerPin } from './controller-pin';
import { DeployFacts } from './deploy-facts';
import { readDeployJournal } from './deploy-journal';
import { readManifest } from './release-manifest';
import { restoreDatabase } from './restore-database';
import { measureFile, recoveryFile, sha256, type LearningPacketProof } from './restore-files';
import { restoreInventory } from './restore-inventory';

export interface RestoreReport {
    status: 'verified' | 'unverified' | 'failed';
    operation: string;
    inventorySha256: string;
    gaps: string[];
}

/** The backup step ends after its journal prefix was copied. The completed step independently binds the inventory. */
function checkIdentity(root: string, snapshot: string, inventory: ReturnType<typeof restoreInventory>, digest: string, gaps: string[]) {
    const { operation, dependencies } = inventory;
    const path = 'deployments/' + operation + '.jsonl';
    const proof = dependencies.find(dep => dep.kind === 'journal' && dep.path === path);
    if (!proof) return;
    const external = resolve(snapshot, '../external-journal'), copy = resolve(external, path);
    mkdirSync(dirname(copy), { recursive: true, mode: 0o700 });
    measureFile(recoveryFile(root, path), false, undefined, copy);
    const bytes = readFileSync(copy);
    if (bytes.length < proof.bytes || sha256(bytes.subarray(0, proof.bytes)) !== proof.sha256) {
        gaps.push('Deployment journal prefix mismatch');
        return;
    }
    const journal = readDeployJournal(external, operation), saved = readDeployJournal(snapshot, operation);
    const receipt = journal.receipts.backup;
    if (journal.torn || saved.torn || saved.last?.step !== 'backup' || saved.last.state !== 'intended' ||
        JSON.stringify(saved.facts) !== JSON.stringify(journal.facts)) throw Error('Deployment journal mismatch');
    if (receipt?.inventorySha256 !== digest || receipt.databases !== inventory.databases.length)
        gaps.push('Missing or mismatched backup receipt');
    const facts = DeployFacts.parse(saved.facts);
    const active = readActiveRelease(snapshot), pin = readControllerPin(snapshot);
    if (!active || active.commit !== facts.source.commit || active.hash !== facts.source.loadedHash ||
        !pin || pin.commit !== facts.controller) throw Error('Release or controller identity mismatch');
    for (const commit of new Set([active.commit, pin.commit])) {
        const path = 'releases/' + commit + '/release.json';
        const dep = dependencies.find(d => d.kind === 'manifest' && d.path === path);
        const manifest = readManifest(dirname(resolve(snapshot, path)));
        if (!dep || manifest?.commit !== commit || commit === active.commit && (manifest.hash !== active.hash || dep.sha256 !== active.manifestDigest))
            gaps.push('Release manifest unavailable or mismatched for ' + commit);
    }
}

/** No live database opens. Each store is copied to private storage and checked before it can be migrated. */
export function checkRestore({ directory }: { directory: string }): RestoreReport {
    directory = resolve(directory);
    const root = resolve(directory, '../..'), gaps: string[] = [], failures: string[] = [];
    const report: RestoreReport = { status: 'failed', operation: basename(directory), inventorySha256: '', gaps };
    const scratch = mkdtempSync(resolve(tmpdir(), 'office-restore-'));
    try {
        const bytes = readFileSync(recoveryFile(directory, INVENTORY_FILE));
        report.inventorySha256 = sha256(bytes);
        const inventory = restoreInventory(bytes, directory, gaps);
        const { dependencies, sourceRoot } = inventory;
        const packets = new Map<string, LearningPacketProof>();
        let officeLessons: ReadonlyMap<string, number> = new Map();
        const verifyDatabase = (file: string, owner: string, schema: StoreSchema, projectRoot: string) => {
            try { return restoreDatabase({ file, owner, schema, projectRoot, sourceRoot, dependencies, packets, officeLessons }, gaps); }
            catch (error) { failures.push(owner + ': ' + (error instanceof Error ? error.message.replaceAll(scratch, '<isolated>') : 'database check failed')); }
        };
        const snapshot = resolve(scratch, 'recovery');
        for (const dep of dependencies) {
            try {
                const path = dep.copy ? recoveryFile(directory, dep.copy) : recoveryFile(root, dep.path);
                const target = dep.copy ? resolve(scratch, dep.copy) : undefined;
                if (target) mkdirSync(dirname(target), { recursive: true, mode: 0o700 });
                let packet: LearningPacketProof | undefined;
                const proof = measureFile(path, dep.kind === 'archive', dep.bytes, target,
                    dep.kind === 'evidence' ? value => { packet = value; } : undefined);
                if (proof.sha256 !== dep.sha256 || proof.records !== dep.records || proof.idsSha256 !== dep.idsSha256)
                    throw Error('Digest mismatch');
                if (packet) packets.set(dep.path, packet);
                if (dep.kind === 'controller' || dep.kind === 'overlord') {
                    if (!target || !dep.schema) throw Error('Missing private store schema');
                    verifyDatabase(target, dep.owner, dep.schema, dep.kind === 'overlord' ? resolve(sourceRoot, 'overlord') : sourceRoot);
                }
            } catch { failures.push(dep.owner + ': missing or damaged ' + dep.kind + ' ' + dep.path); }
        }
        if (inventory.version === 2) {
            try { checkIdentity(root, snapshot, inventory, report.inventorySha256, gaps); }
            catch { gaps.push('Cannot verify deployment journal, controller or release identity'); }
        }
        const control = inventory.databases.find(entry => entry.name === 'office-control')!;
        for (const entry of [control, ...inventory.databases.filter(entry => entry !== control)]) {
            try {
                const target = resolve(scratch, entry.file);
                const proof = measureFile(recoveryFile(directory, entry.file), false, entry.bytes, target);
                if (proof.sha256 !== entry.sha256) throw Error('Digest mismatch');
                const revisions = verifyDatabase(target, entry.name, entry, dirname(entry.source));
                if (revisions) officeLessons = revisions;
            } catch { failures.push(entry.name + ': missing or damaged SQLite copy'); }
        }
        report.status = failures.length ? 'failed' : gaps.length ? 'unverified' : 'verified';
        report.gaps = [...new Set([...gaps, ...failures])];
    } catch { gaps.push('Missing or invalid backup inventory'); }
    finally { rmSync(scratch, { recursive: true, force: true }); }
    return report;
}
