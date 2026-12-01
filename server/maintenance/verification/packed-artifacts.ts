import { createHash } from 'node:crypto';
import { lstatSync, readlinkSync, readdirSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { inspectPnpmTarball } from '../dependencies/pnpm-tarball';
import { contains, digest, pathInTree } from './policy';
import { packedPackage, packedPath, readPackedFile } from './packed-script';

const fileIdentity = (bytes: Buffer) => createHash('sha512').update(bytes).digest('hex');
const binName = `bin/${packedPackage}.mjs`;
const nestedShim = `node_modules/.bin/${packedPackage}`;
export interface PackedArchive { path: string; sha256: string; files: ReturnType<typeof inspectPnpmTarball> }
export interface PackedConsumerSeal {
    shim: string; shimSha256: string; packageRoot: string; executable: string; contentSha256: string;
    nestedShimSha256?: string;
}

export function bindPackedArchive(pack: string, output: string): PackedArchive {
    const name = output.trim().split(/\r?\n/).at(-1);
    if (!name || !/^cms-field-vocabulary-[a-zA-Z0-9][a-zA-Z0-9.+_-]*\.tgz$/.test(name))
        throw new Error('The authored packed check returned an invalid archive name');
    const path = resolve(pack, name);
    const bytes = readPackedFile(pack, path);
    const files = inspectPnpmTarball(bytes);
    if (!files.has('package.json') || !files.has(binName)) throw new Error('The candidate archive omitted the declared consumer executable');
    if ([...files.keys()].some(file => file === 'node_modules' || file.startsWith('node_modules/')))
        throw new Error('The packed candidate archive contains an installer-owned path');
    return { path, sha256: digest(bytes), files };
}

function resolveInstalledPackage(profile: string): string {
    const modules = packedPath(profile, resolve(profile, 'node_modules'));
    const alias = resolve(modules, packedPackage);
    const entry = lstatSync(alias);
    if (!entry.isSymbolicLink()) return packedPath(modules, alias);
    const target = readlinkSync(alias);
    if (isAbsolute(target) || !pathInTree(target) || !target.startsWith('.pnpm/'))
        throw new Error('Packed consumer package link is not internal to the private pnpm install');
    return packedPath(modules, resolve(modules, target));
}

export function normalizedCmsPackShim(shim: string, packageRoot: string, profile: string): string {
    return shim.split(packageRoot).join('<installed-package>').split(profile).join('<consumer>');
}

function ownedPackedFile(root: string, path: string, limit?: number): Buffer {
    if (lstatSync(packedPath(root, path)).uid !== process.getuid?.())
        throw new Error('The installed packed file is not owned by the verifier');
    return readPackedFile(root, path, limit);
}

function sealedNestedShim(root: string, executable: string, shim: string, approvedOuter: string): string {
    const modules = packedPath(root, resolve(root, 'node_modules'));
    const directory = packedPath(root, dirname(resolve(root, nestedShim)));
    if (readdirSync(modules).join(',') !== '.bin' || readdirSync(directory).join(',') !== packedPackage)
        throw new Error('The installed consumer contains unknown generated package files');
    const inner = resolve(root, nestedShim);
    const bytes = ownedPackedFile(root, inner, 128 * 1024);
    const operand = (from: string) => `/'${relative(dirname(from), executable)}' "$@"`;
    // The pinned POSIX shim emits six copies of the executable operand. The package-local
    // wrapper is the same stock program with only that relative path rebased.
    const outerParts = approvedOuter.split(operand(shim));
    if (outerParts.length !== 7 || !(lstatSync(inner).mode & 0o100) || !bytes.equals(Buffer.from(outerParts.join(operand(inner)))))
        throw new Error('The generated package-local shim differs from the approved stock shim');
    return digest(bytes);
}

function installedInventory(root: string, archive: PackedArchive, umask: number) {
    const names = new Set<string>();
    let total = 0, entries = 0;
    const walk = (directory: string) => {
        for (const entry of readdirSync(packedPath(root, directory), { withFileTypes: true })) {
            const path = resolve(directory, entry.name), name = relative(root, path);
            if (!pathInTree(name) || name.split('/').length > 128 || ++entries > 100_000)
                throw new Error('Packed consumer produced an unsupported installed name or tree shape');
            if (name === 'node_modules' && entry.isDirectory()) continue;
            if (entry.isDirectory()) { walk(path); continue; }
            const expected = archive.files.get(name);
            if (!entry.isFile() || !expected) throw new Error('Installed consumer contains a file absent from the packed candidate archive');
            const stat = lstatSync(path);
            const mode = stat.mode & 0o7777;
            const projected = expected.mode & ~umask;
            // pnpm's stock bin linker may add the execute bits to the imported command.
            const installedMode = name === binName ? projected | 0o111 : projected;
            if (mode !== installedMode || stat.size !== expected.size || (total += stat.size) > 128 * 1024 * 1024 ||
                fileIdentity(ownedPackedFile(root, path)) !== expected.digest)
                throw new Error('Installed consumer bytes or modes differ from the packed candidate archive');
            names.add(name);
        }
    };
    walk(root);
    if (names.size !== archive.files.size) throw new Error('Installed consumer omits files in the packed candidate archive');
    return digest(JSON.stringify([...names].sort().map(name => [name, archive.files.get(name)])));
}

/** Seal exact installed bytes generated by the pinned install, without authorizing any executable in general scratch. */
export function sealPackedConsumer(profile: string, archive: PackedArchive, approvedShimSha256: string, umask: number): PackedConsumerSeal {
    if (umask & 0o700) throw new Error('The packed verification install mode obscures owner permissions');
    if (digest(readPackedFile(dirname(archive.path), archive.path)) !== archive.sha256)
        throw new Error('The packed candidate archive changed before consumer sealing');
    const packageRoot = resolveInstalledPackage(profile);
    const contents = installedInventory(packageRoot, archive, umask);
    const executable = resolve(packageRoot, binName);
    const shim = resolve(profile, 'node_modules', '.bin', packedPackage);
    const bytes = ownedPackedFile(profile, shim, 128 * 1024);
    const declared = new TextDecoder('utf8', { fatal: true }).decode(bytes);
    const markers = declared.split('\n').filter(line => line.startsWith('# cmd-shim-target='));
    const stockTarget = markers[0]?.slice('# cmd-shim-target='.length);
    const logicalBin = resolve(profile, 'node_modules', packedPackage, binName);
    if (markers.length !== 1 || !stockTarget || !contains(resolve(profile, 'node_modules'), stockTarget) ||
        (stockTarget !== executable && stockTarget !== logicalBin) || !(lstatSync(executable).mode & 0o100) ||
        !(lstatSync(shim).mode & 0o100) || digest(normalizedCmsPackShim(declared, packageRoot, profile)) !== approvedShimSha256)
        throw new Error('The stock installed consumer executable does not match its approved shim identity');
    const generated = lstatSync(resolve(packageRoot, 'node_modules'), { throwIfNoEntry: false });
    const nestedShimSha256 = generated ? sealedNestedShim(packageRoot, executable, shim, declared) : undefined;
    return { shim, shimSha256: digest(bytes), packageRoot, executable, contentSha256: contents, nestedShimSha256 };
}
