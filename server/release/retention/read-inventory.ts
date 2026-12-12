import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { z } from 'zod';
import { INVENTORY_FILE } from '../backup-stores';
import { DeployOutcome } from '../deploy-facts';
import { operationPaths } from '../deploy-paths';

export const deploymentName = /^deploy-\d{8}t\d{6}z-[a-f0-9]{8}$/;
const name = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const digest = z.string().regex(/^[a-f0-9]{64}$/);
const dependency = z.object({
    kind: z.enum(['archive', 'evidence', 'pin', 'release', 'manifest', 'journal', 'controller', 'overlord']),
    owner: name, path: z.string().min(1), copy: z.string().optional(),
    bytes: z.int().nonnegative(), sha256: digest,
    schema: z.object({ userVersion: z.int(), schemaDigest: digest }).strict().optional(),
    records: z.int().nonnegative().optional(), idsSha256: digest.optional(),
}).strict();
const base = z.object({
    operation: z.string().regex(deploymentName), at: z.iso.datetime(),
    databases: z.array(z.object({ name, source: z.string().min(1), file: z.string(), bytes: z.int().nonnegative(),
        userVersion: z.int(), schemaDigest: digest, sha256: digest }).strict()).min(1),
    absent: z.array(z.object({ name, source: z.string().min(1) }).strict()).optional(),
    archives: z.array(z.object({ directory: z.string(), files: z.array(z.object({ name: z.string(), bytes: z.int().nonnegative() }).strict()) }).strict()),
});
const inventory = z.discriminatedUnion('version', [
    base.extend({ version: z.literal(1) }).strict(),
    base.extend({ version: z.literal(2), sourceRoot: z.string().min(1), dependencies: z.array(dependency), gaps: z.array(z.string()) }).strict(),
]);
export const fingerprint = (input: string | Buffer) => createHash('sha256').update(input).digest('hex');

function jsonFile(path: string) {
    const stat = lstatSync(path);
    if (!stat.isFile() || stat.nlink !== 1 || stat.size > 16 * 1024 * 1024) throw Error('unsafe metadata');
    return readFileSync(path);
}

// Walk directory entries only. A manifest may describe a file, but cannot direct this walk.
function checkCopies(directory: string, files: Map<string, number>, prefix = '') {
    for (const entry of readdirSync(directory)) {
        const path = join(directory, entry), key = prefix + entry, stat = lstatSync(path);
        if (stat.isDirectory() && [...files.keys()].some(file => file.startsWith(key + '/'))) {
            checkCopies(path, files, key + '/');
        } else if (stat.isFile() && stat.nlink === 1 && files.get(key) === stat.size) files.delete(key);
        else throw Error('additional or changed file');
    }
}

export function readManifestBytes(directory: string, operation: string) {
    if (!deploymentName.test(operation) || !lstatSync(directory).isDirectory()) throw Error('unknown directory');
    return jsonFile(join(directory, INVENTORY_FILE));
}

/** Never open the live source, archive or database paths from a manifest. This is a metadata preview only. */
export function readInventory(root: string, directory: string, operation: string, raw = readManifestBytes(directory, operation)) {
    const data = inventory.parse(JSON.parse(raw.toString('utf8')));
    const names = [...data.databases, ...(data.absent || [])].map(db => db.name);
    if (data.operation !== operation || new Set(names).size !== names.length) throw Error('ambiguous inventory');
    const files = new Map([[INVENTORY_FILE, raw.length]]);
    const dependencies = data.version === 2 ? data.dependencies : [];
    let bytes = 0;
    for (const dep of dependencies) {
        if (dep.copy === undefined) continue;
        if (dep.copy !== 'recovery/' + dep.path || files.has(dep.copy)) throw Error('ambiguous recovery copy');
        files.set(dep.copy, dep.bytes);
        bytes += dep.bytes;
    }
    const layout = data.databases.map(db => {
        if (db.file !== db.name + '.sqlite') throw Error('untrusted name');
        bytes += db.bytes;
        files.set(db.file, db.bytes);
        return [db.name, db.source, db.userVersion, db.schemaDigest];
    }).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
    checkCopies(directory, files);
    if (files.size) throw Error('incomplete inventory');
    let deployed = false;
    try {
        const raw = jsonFile(operationPaths(root, operation).outcome);
        const end = DeployOutcome.parse(JSON.parse(raw.toString('utf8')));
        deployed = end.operation === operation && end.status === 'deployed';
    } catch { /* Missing or unrecognized outcome. Preserve the set and its timeline position. */ }
    const privateStores = dependencies.filter(dep => dep.kind === 'controller' || dep.kind === 'overlord')
        .map(dep => JSON.stringify([dep.kind, dep.owner, dep.path, dep.schema?.userVersion, dep.schema?.schemaDigest])).sort();
    return { operation, at: data.at, bytes, deployed, local: data.version === 2 && data.sourceRoot === resolve(root),
        layout: fingerprint(JSON.stringify([layout, (data.absent || []).map(db => db.name).sort(), privateStores])),
        inventorySha256: fingerprint(raw),
        databases: data.databases.map(({ name, bytes, sha256 }) => ({ name, bytes, sha256 })),
        dependencies: dependencies.map(({ kind, owner, bytes, sha256, copy }) => ({ kind, owner, bytes, sha256, copied: !!copy })),
        gaps: data.version === 2 ? data.gaps.length : null,
        archiveFiles: data.archives.reduce((n, archive) => n + archive.files.length, 0), version: data.version };
}
