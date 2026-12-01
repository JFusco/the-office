import { createHash } from 'node:crypto';
import { lstatSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { packageEvidenceDirectory, type DependencyBundle } from './dependency-bundle';
import type { DependencyInputs } from './dependency-inputs';
import { dependencyHash, supplyWait } from './dependency-policy';
import { checkNativeArchivePath, nativeLifecycleRequest, type NativeLifecycleBinding, type NativeLifecycleLaunch } from './native-lifecycle-request';
import { inspectPnpmTarball } from './pnpm-tarball';
import { containedBy, plainDirectory, privateDirectory, protectedBytes } from './protected-files';

const fileLimit = 128 * 1024 * 1024;

export function readNativeLifecycleArchive(bundle: DependencyBundle, inputs: DependencyInputs, permit: NativeLifecycleBinding,
    maxTarballBytes: number) {
    const pkg = inputs.packages.find(item => item.key === permit.key);
    if (!pkg || pkg.integrity !== permit.integrity || permit.archiveSource?.kind !== 'signed-supply')
        return supplyWait('lifecycle', 'The native entry requires its selected verified archive');
    const source = plainDirectory(packageEvidenceDirectory(bundle.root, pkg.key));
    return readArchive(resolve(source, 'package.tgz'), permit, maxTarballBytes);
}

function readArchive(path: string, permit: NativeLifecycleBinding, limit: number) {
    const payload = protectedBytes(path, limit);
    if (`sha512-${createHash('sha512').update(payload).digest('base64')}` !== permit.integrity)
        return supplyWait('lifecycle', 'The native entry archive changed after supply verification');
    if (permit.archiveSource?.kind === 'protected-fixture') {
        const file = lstatSync(path), parent = lstatSync(privateDirectory(dirname(path)));
        if (file.uid !== process.getuid?.() || parent.uid !== process.getuid?.() || (file.mode & 0o7777) !== 0o400 ||
            dependencyHash(payload) !== permit.archiveSource.sha256)
            return supplyWait('lifecycle', 'The approved standalone native archive or private custody changed');
    }
    let archive: ReturnType<typeof inspectPnpmTarball>;
    try { archive = inspectPnpmTarball(payload); }
    catch { return supplyWait('lifecycle', 'The native entry archive is outside the verified package format'); }
    const member = archive.get(permit.entry), manifest = archive.get('package.json');
    const approved = permit.archiveEntry;
    if (!approved || !member || !manifest || member.digest !== approved.sha512 || member.size !== approved.size || member.mode !== approved.mode)
        return supplyWait('lifecycle', 'The approved native entry does not match its exact signed archive member');
    return { path, member, manifest };
}

export function verifyNativeLifecycleEntry(modules: string, permit: NativeLifecycleBinding,
    archive?: ReturnType<typeof readNativeLifecycleArchive>) {
    const entry = readEntry(modules, permit, archive?.member.size);
    if (!archive) return;
    verifyMember(entry, permit);
    const manifest = protectedBytes(resolve(entry.directory, 'package.json'), archive.manifest.size);
    if (manifest.length !== archive.manifest.size || createHash('sha512').update(manifest).digest('hex') !== archive.manifest.digest)
        return supplyWait('lifecycle', 'The installed native entry or package manifest differs from its signed archive');
    let name: string, version: string;
    try { ({ name, version } = JSON.parse(manifest.toString('utf8'))); }
    catch { return supplyWait('lifecycle', 'The installed native package identity is malformed'); }
    if (typeof name !== 'string' || typeof version !== 'string' || `${name}@${version}` !== permit.key)
        return supplyWait('lifecycle', 'The installed native entry belongs to another package');
}

function readEntry(modules: string, permit: NativeLifecycleBinding, limit = fileLimit) {
    const directory = plainDirectory(resolve(modules, permit.packageDirectory));
    const entry = resolve(directory, permit.entry);
    if (!containedBy(modules, entry)) return supplyWait('lifecycle', 'The native entry escapes its admitted module root');
    const bytes = protectedBytes(entry, limit);
    if (dependencyHash(bytes) !== permit.entryDigest)
        return supplyWait('lifecycle', 'The approved native build entry does not match the verified installed bytes');
    return { directory, entry, bytes };
}

function verifyMember({ entry, bytes }: ReturnType<typeof readEntry>, permit: NativeLifecycleBinding) {
    const approved = permit.archiveEntry, st = lstatSync(entry);
    if (!approved || bytes.length !== approved.size || createHash('sha512').update(bytes).digest('hex') !== approved.sha512 ||
        st.uid !== process.getuid?.() || (st.mode & 0o7022) || Boolean(st.mode & 0o111) !== Boolean(approved.mode & 0o111))
        return supplyWait('lifecycle', 'The installed native entry differs from its approved archive member');
}

export function checkNativeLifecycleRuntime(binding: NativeLifecycleLaunch) {
    const request = nativeLifecycleRequest(binding);
    if ([binding.session, ...request.write].some(path => lstatSync(privateDirectory(path)).uid !== process.getuid?.()) ||
        dependencyHash(protectedBytes(request.config, fileLimit)) !== binding.npmConfigDigest ||
        protectedBytes(request.globalConfig, 0).length)
        return supplyWait('lifecycle', 'The native private runtime or its approved configuration changed');
    return request;
}

/** Validate the live custody and member bytes immediately before the first native child. */
export function checkNativeLifecycleDispatch(binding: NativeLifecycleLaunch) {
    const request = checkNativeLifecycleRuntime(binding);
    if (readdirSync(request.write[0]).length || lstatSync(request.command[1], { throwIfNoEntry: false }))
        return supplyWait('lifecycle', 'The native output or private runtime custody changed before dispatch');
    verifyBoundArchive(binding);
}

function verifyBoundArchive(binding: NativeLifecycleLaunch) {
    const path = checkNativeArchivePath(binding);
    verifyNativeLifecycleEntry(binding.modules, binding.permit, readArchive(path, binding.permit, 64 * 1024 * 1024));
}

export function checkNativeLifecycleRecovery(binding: NativeLifecycleLaunch) {
    const request = checkNativeLifecycleRuntime(binding);
    verifyBoundArchive(binding);
    verifyNativeLifecycleOutput(request.write[0], binding.permit, true);
}

export function verifyNativeLifecycleOutput(root: string, permit: NativeLifecycleBinding, sealed: boolean) {
    let path = root;
    for (const part of permit.output.split('/')) {
        const names = readdirSync(plainDirectory(path));
        if (names.length !== 1 || names[0] !== part)
            return supplyWait('lifecycle', 'The native output tree must contain only its single approved result');
        path = resolve(path, part);
    }
    const bytes = protectedBytes(path, fileLimit), st = lstatSync(path);
    if (st.uid !== process.getuid?.() || (st.mode & 0o7022) || sealed && (st.mode & 0o7777) !== 0o400 || dependencyHash(bytes) !== permit.outputDigest)
        return supplyWait('lifecycle', 'The native output differs from its exact approved invocation');
}
