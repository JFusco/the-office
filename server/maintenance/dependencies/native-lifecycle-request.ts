import { basename, dirname, resolve } from 'node:path';
import { dependencyPath } from './dependency-inputs';
import { canonicalDependencyJSON, dependencyHash, hashFields, sha256Pattern, supplyWait } from './dependency-policy';
import { pathsDisjoint } from './protected-files';

export interface NativeOutputConsumer { checkId: string; argument: string }

export type NativeLifecycleArchiveSource = { kind: 'signed-supply' } |
    { kind: 'protected-fixture'; path: string; sha256: string };

export interface NativeLifecyclePermit {
    key: string;
    integrity: string;
    packageDirectory: string;
    entry: string;
    entryDigest: string;
    archiveEntry?: { sha512: string; size: number; mode: number };
    archiveSource?: NativeLifecycleArchiveSource;
    output: string;
    outputDigest: string;
    consumer: NativeOutputConsumer;
    toolchainDigest: string;
    expiresAt: string;
}

export type NativeLifecycleBinding = Omit<NativeLifecyclePermit, 'toolchainDigest'>;

export function nativePermitBinding(permit: NativeLifecyclePermit): NativeLifecycleBinding {
    const { toolchainDigest: _toolchain, ...binding } = permit;
    return binding;
}

export function nativePermitDigest(binding: NativeLifecycleBinding): string {
    return dependencyHash(canonicalDependencyJSON(['native-lifecycle-permit-v1', binding]));
}

export interface NativeLifecycleLaunch {
    modules: string; session: string; permit: NativeLifecycleBinding;
    npmConfigDigest?: string; archivePath?: string;
}

export function checkNativeArchivePath(binding: NativeLifecycleLaunch, readableFiles: readonly string[] = []) {
    const { archivePath, permit, modules, session } = binding;
    const source = permit.archiveSource;
    if (!archivePath || resolve(archivePath) !== archivePath ||
        [modules, session].some(root => !pathsDisjoint(root, archivePath)) || readableFiles.includes(archivePath))
        return supplyWait('lifecycle', 'The approved native archive must stay outside the child input and output roots');
    if (source?.kind === 'protected-fixture') {
        if (Object.keys(source).length !== 3 || source.path !== archivePath || !sha256Pattern.test(source.sha256))
            return supplyWait('lifecycle', 'There is no exact approved standalone native fixture archive');
    } else if (source?.kind !== 'signed-supply' || Object.keys(source).length !== 1 || basename(archivePath) !== 'package.tgz' ||
        basename(dirname(archivePath)) !== hashFields(permit.key) || basename(dirname(dirname(archivePath))) !== 'fetches')
        return supplyWait('lifecycle', 'There is no exact signed supply archive for the approved native entry');
    return archivePath;
}

export const nativeLifecycleCommand = (entry: string, output: string) => [entry, output];

/** One concrete request shape is used for dispatch, receipt qualification and physical recovery. */
export function nativeLifecycleRequest(binding: NativeLifecycleLaunch) {
    const { modules, session, permit } = binding;
    if (!permit || ![modules, session].every(path => resolve(path) === path && path !== '/') || !pathsDisjoint(modules, session) ||
        ![permit.packageDirectory, permit.entry, permit.output].every(dependencyPath))
        return supplyWait('lifecycle', 'The native request has an invalid module, session, entry or output path');
    const cwd = resolve(modules, permit.packageDirectory), outputRoot = resolve(session, 'native');
    const home = resolve(session, 'home'), tmp = resolve(session, 'tmp');
    return { cwd, command: nativeLifecycleCommand(resolve(cwd, permit.entry), resolve(outputRoot, permit.output)),
        home, tmp, config: resolve(session, 'approved.npmrc'), globalConfig: resolve(session, 'empty.npmrc'),
        read: [modules], write: [outputRoot, home, tmp], nativeLifecycle: binding };
}
