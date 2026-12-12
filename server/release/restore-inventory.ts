import { basename, dirname, isAbsolute, relative, resolve } from 'node:path';
import { z } from 'zod';
import { type RecoveryDependency } from './backup-dependencies';
import historicalProject from '../../src/contracts/historical-project.json' with { type: 'json' };
import { project as observer } from '../overlord/read-checkpoint';
import { observerPath } from './observer-proof';
import { ownedEvidencePath } from './restore-artifacts';

const Name = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const Digest = z.string().regex(/^[a-f0-9]{64}$/);
const Absolute = z.string().refine(isAbsolute);
const Size = z.number().int().nonnegative();
const Schema = z.object({ userVersion: Size, schemaDigest: Digest });
const Entry = z.object({ name: Name, source: Absolute });
const Inventory = z.object({
    version: z.union([z.literal(1), z.literal(2)]), operation: Name, at: z.iso.datetime(),
    databases: z.array(Entry.extend({ file: z.string(), bytes: Size, sha256: Digest, ...Schema.shape })).min(1),
    absent: z.array(Entry).optional(),
    archives: z.array(z.object({ directory: Absolute, files: z.array(z.object({ name: z.string(), bytes: Size })) })),
});
const Dependency = z.object({
    kind: z.enum(['archive', 'evidence', 'controller', 'journal', 'pin', 'release', 'manifest', 'overlord']),
    owner: Name, path: z.string().min(1), copy: z.string().optional(), schema: Schema.optional(),
    bytes: Size, sha256: Digest, records: Size.optional(), idsSha256: Digest.optional(),
}) satisfies z.ZodType<RecoveryDependency>;
const VersionTwo = Inventory.extend({ sourceRoot: Absolute, dependencies: z.array(Dependency), gaps: z.array(z.string()) });

/** Parse old sets without inventing digests. Resolve no source path from the inventory for I/O. */
export function restoreInventory(bytes: Buffer, directory: string, gaps: string[]) {
    const raw: unknown = JSON.parse(bytes.toString('utf8')), basic = Inventory.parse(raw);
    const inventory = basic.version === 2 ? VersionTwo.parse(raw) : {
        ...basic, sourceRoot: resolve(directory, '../..'), dependencies: [], gaps: ['Legacy inventory has no recovery dependency proof'],
    };
    const { sourceRoot, operation, databases, absent, dependencies, archives } = inventory;
    if (basename(directory) !== operation) throw Error('Backup directory and operation disagree');
    const entries = [...databases, ...absent ?? []];
    if (databases.some(entry => entry.file !== entry.name + '.sqlite') || new Set(entries.map(entry => entry.name)).size !== entries.length
        || new Set(entries.map(entry => entry.source)).size !== entries.length || !databases.some(entry => entry.name === 'office-control'))
        throw Error('Missing control store, duplicate identity or invalid filename');
    gaps.push(...inventory.gaps);
    const privateFile = resolve(sourceRoot, observerPath);
    const observerAbsent = absent?.find(entry => basic.version === 2 && entry.name === observer.id && entry.source === privateFile);
    for (const entry of absent ?? []) if (entry !== observerAbsent) gaps.push(entry.name + ': no saved database');
    if (basic.version === 1) return inventory;
    const exported = dependencies.find(dep => dep.kind === 'overlord');
    if (entries.some(entry => entry !== observerAbsent && (entry.name === observer.id || entry.source === privateFile))
        || exported && observerAbsent) throw Error('Ambiguous Overlord checkpoint');
    const projectRoots = new Map<string, string>();
    for (const { name, source } of databases) {
        if (name === 'office-control') continue;
        const root = name === historicalProject.id ? sourceRoot : resolve(sourceRoot, 'projects', name);
        if (source === resolve(root, 'office.sqlite')) projectRoots.set(name, root);
    }
    if (exported) projectRoots.set(observer.id, dirname(privateFile));
    const paths = new Set<string>();
    for (const dep of dependencies) {
        const copied = !['archive', 'evidence'].includes(dep.kind);
        if (paths.has(dep.path) || (copied ? dep.copy !== 'recovery/' + dep.path : dep.copy !== undefined)
            || (dep.kind === 'overlord' ? dep.owner !== observer.id || dep.path !== observerPath || !dep.schema
                : copied && (dep.owner !== 'office-deploy' || dep.path.startsWith('overlord/'))))
            throw Error('Unexpected dependency binding');
        paths.add(dep.path);
        if (!copied) {
            const projectRoot = projectRoots.get(dep.owner), path = resolve(sourceRoot, dep.path);
            if (!projectRoot || relative(sourceRoot, path) !== dep.path)
                throw Error('Unexpected external dependency path');
            const archive = archives.find(archive => archive.directory === resolve(projectRoot, 'archive'));
            const owned = dep.kind === 'evidence' ? dep.owner !== observer.id && ownedEvidencePath(relative(projectRoot, path))
                : !!archive && dirname(path) === archive.directory && archive.files.some(file => file.name === basename(path) && file.bytes === dep.bytes);
            if (!owned) throw Error('External dependency outside owner storage');
        }
        if (dep.kind === 'archive' && (dep.records === undefined || !dep.idsSha256)) throw Error('Missing archive record identities');
    }
    for (const { directory: root, files } of archives) {
        const owner = exported && root === resolve(dirname(privateFile), 'archive')
            ? observer.id : entries.find(entry => dirname(entry.source) === dirname(root))?.name;
        for (const file of files) {
            const path = relative(sourceRoot, resolve(root, file.name));
            if (!dependencies.some(dep => dep.kind === 'archive' && dep.owner === owner && dep.path === path && dep.bytes === file.bytes))
                gaps.push('Missing archive prefix proof for ' + path);
        }
    }
    for (const [kind, path] of [['controller', 'deployments/controller.sqlite'], ['journal', 'deployments/' + operation + '.jsonl'],
        ['release', 'active-release.json'], ['pin', 'controller-pin.json']])
        if (!dependencies.some(dep => dep.kind === kind && dep.path === path)) gaps.push('Missing ' + kind + ' proof');
    return inventory;
}
