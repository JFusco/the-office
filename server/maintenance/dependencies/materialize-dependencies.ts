import { chmodSync, cpSync, lstatSync, mkdirSync, readdirSync, readlinkSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import type { command } from '../../workers/process';
import { revalidateDependencyBundle, type DependencyBundle, type VerifiedDependencySnapshot } from './dependency-bundle';
import { dependencyPath, type DependencyInputs } from './dependency-inputs';
import { currentDependencyPolicy, dependencyHash, hashFields, supplyWait, type DependencyAuthority } from './dependency-policy';
import { checkOfflineQualification, materializationIsolationDigest, materializeCommandRequest, nativeLifecycleIsolationDigest, runOfflineDependencyCommand, type OfflineDependencyQualification } from './offline-dependency-runner';
import { nativeLifecycleRequest, nativePermitBinding, type NativeLifecyclePermit, type NativeOutputConsumer } from './native-lifecycle-request';
import { requireNativeStartupPermit } from './native-lifecycle-startup';
import { checkNativeLifecycleRuntime, readNativeLifecycleArchive, verifyNativeLifecycleEntry, verifyNativeLifecycleOutput } from './native-lifecycle-entry';
import { inspectPnpmStore } from './pnpm-store';
import { containedBy, inventory, pathsDisjoint, plainDirectory, privateDirectory, protectedBytes } from './protected-files';

export type { NativeLifecyclePermit, NativeOutputConsumer };

export interface DependencyMaterializationPolicy {
    qualification: OfflineDependencyQualification;
    /** Frozen pnpm flags/configuration from the reviewed independent policy. */
    npmConfig: string;
    requiredNative: readonly string[];
    native?: { qualification: OfflineDependencyQualification; permit: NativeLifecyclePermit };
}

export interface DependencyMaterializationReceipt {
    snapshot: VerifiedDependencySnapshot;
    modulesDigest: string;
    outputDigest: string;
    isolationDigest: string;
    native?: { key: string; output: string; relativeOutput: string; consumer: NativeOutputConsumer; digest: string; outputDigest: string; isolationDigest: string };
}

const artifactLimit = 128 * 1024 * 1024;

function modulesDigest(root: string): string {
    plainDirectory(root);
    const rows: unknown[] = [];
    function walk(dir: string) {
        for (const name of readdirSync(dir).sort()) {
            const path = resolve(dir, name), key = relative(root, path), stat = lstatSync(path);
            if (!dependencyPath(key)) return supplyWait('integrity', 'Unsupported materialized dependency path');
            if (stat.isDirectory()) { plainDirectory(path); rows.push([key, 'directory']); walk(path); }
            else if (stat.isSymbolicLink()) {
                const link = readlinkSync(path);
                if (isAbsolute(link) || !containedBy(root, resolve(dirname(path), link)) || !containedBy(root, realpathSync(path)))
                    return supplyWait('integrity', 'A materialized dependency link escapes node_modules');
                rows.push([key, 'link', link]);
            } else {
                rows.push([key, stat.mode & 0o777, dependencyHash(protectedBytes(path, artifactLimit))]);
            }
        }
    }
    walk(root);
    return hashFields(rows);
}

export function currentNativeLifecycle(runPolicy: DependencyMaterializationPolicy, inputs: DependencyInputs, policyDigest: string, now: number) {
    if (!runPolicy.requiredNative.length && !runPolicy.native) return;
    const native = runPolicy.native;
    if (!native || runPolicy.requiredNative.length !== 1 || runPolicy.requiredNative[0] !== native.permit.key)
        return supplyWait('lifecycle', 'A required native build lacks a distinct approved offline permit');
    const { qualification, permit } = native;
    const pkg = inputs.packages.find(pkg => pkg.key === permit.key);
    if (!pkg || pkg.integrity !== permit.integrity || !(now < Date.parse(permit.expiresAt)) ||
        ![permit.packageDirectory, permit.entry, permit.output].every(dependencyPath) ||
        !permit.consumer || !/^[a-z0-9-]{1,50}$/.test(permit.consumer.checkId) ||
        permit.consumer.argument !== `@native/${permit.output}` || hashFields(qualification) !== permit.toolchainDigest)
        return supplyWait('lifecycle', 'The native permit no longer matches this lock, toolchain or exact artifact');
    checkOfflineQualification(qualification, 'native-lifecycle', policyDigest, now);
    if (qualification.nativeLifecycleStartup)
        requireNativeStartupPermit(qualification.nativeLifecycleStartup, nativePermitBinding(permit));
    return native;
}

async function materializeNative(execute: typeof command, native: NonNullable<ReturnType<typeof currentNativeLifecycle>>,
    modules: string, sessionRoot: string, npmConfigDigest: string, assertRuntimeCurrent: () => void,
    readCurrent: () => number, archive?: ReturnType<typeof readNativeLifecycleArchive>) {
    const { permit, qualification } = native;
    const binding = nativePermitBinding(permit);
    const launch = { modules, session: sessionRoot, permit: binding, npmConfigDigest, archivePath: archive?.path };
    const request = nativeLifecycleRequest(launch);
    const outputRoot = request.write[0], output = request.command[1];
    verifyNativeLifecycleEntry(modules, binding, archive);
    mkdirSync(outputRoot, { mode: 0o700 });
    const recorded = modulesDigest(modules);
    assertRuntimeCurrent();
    const execution = await runOfflineDependencyCommand(execute, qualification, request, readCurrent);
    if (archive) {
        checkNativeLifecycleRuntime(launch);
        verifyNativeLifecycleOutput(outputRoot, binding, false);
    }
    if (modulesDigest(modules) !== recorded ||
        hashFields(inventory(outputRoot, artifactLimit)) !== hashFields([{ path: permit.output, sha256: permit.outputDigest }]))
        return supplyWait('lifecycle', 'The native build changed protected inputs or did not produce its exact private output');
    chmodSync(output, 0o400);
    return { key: permit.key, output, relativeOutput: permit.output, consumer: permit.consumer, digest: permit.outputDigest, ...execution };
}

export async function materializeDependencies(execute: typeof command, bundle: DependencyBundle, inputs: DependencyInputs,
    authority: DependencyAuthority, runPolicy: DependencyMaterializationPolicy, workspace: string, privateRoot: string,
    assertRuntimeCurrent: () => void = () => {}): Promise<DependencyMaterializationReceipt> {
    const snapshot = revalidateDependencyBundle(bundle, inputs, authority);
    const { policy, now } = currentDependencyPolicy(authority, snapshot.policyDigest);
    checkOfflineQualification(runPolicy.qualification, 'materialize', snapshot.policyDigest, now);
    const native = currentNativeLifecycle(runPolicy, inputs, snapshot.policyDigest, now);
    const nativeIdentity = native?.qualification.nativeLifecycleStartup ? hashFields(native) : undefined;
    const archive = native?.qualification.nativeLifecycleStartup ?
        readNativeLifecycleArchive(bundle, inputs, nativePermitBinding(native.permit), policy.maxTarballBytes) : undefined;
    if (dependencyHash(runPolicy.npmConfig) !== policy.trustPolicyDigest)
        return supplyWait('policy', 'The stock pnpm configuration differs from the approved trust policy');
    privateDirectory(privateRoot);
    plainDirectory(workspace);
    if (![bundle.root, privateRoot, workspace].every((root, i, paths) => paths.slice(i + 1).every(other => pathsDisjoint(root, other))))
        return supplyWait('materialization', 'The immutable supply, working tree and private preparation roots overlap');
    const sessionRoot = resolve(privateRoot, 'dependency-materialization');
    const modules = resolve(workspace, 'node_modules');
    if (lstatSync(sessionRoot, { throwIfNoEntry: false }) || lstatSync(modules, { throwIfNoEntry: false }))
        return supplyWait('materialization', 'This private destination already has a dependency attempt; preserve it for read-back');
    mkdirSync(sessionRoot, { mode: 0o700 });
    const store = resolve(sessionRoot, 'store'), cache = resolve(sessionRoot, 'cache');
    const home = resolve(sessionRoot, 'home'), tmp = resolve(sessionRoot, 'tmp'), config = resolve(sessionRoot, 'approved.npmrc');
    const globalConfig = resolve(sessionRoot, 'empty.npmrc');
    for (const path of [home, tmp]) mkdirSync(path, { mode: 0o700 });
    writeFileSync(config, runPolicy.npmConfig, { flag: 'wx', mode: 0o600 });
    writeFileSync(globalConfig, '', { flag: 'wx', mode: 0o600 });
    for (const name of ['store', 'cache']) cpSync(resolve(bundle.root, name), resolve(sessionRoot, name),
        { recursive: true, force: false, errorOnExist: true, dereference: false, preserveTimestamps: true });
    const storeBefore = inspectPnpmStore(store, inputs.packages), cacheBefore = hashFields(inventory(cache, policy.maxMetadataBytes));
    if (storeBefore.indexDigest !== snapshot.indexDigest || storeBefore.contentDigest !== snapshot.contentDigest || cacheBefore !== snapshot.metadataDigest)
        return supplyWait('integrity', 'The private offline store or metadata copy differs from the verified source');

    currentDependencyPolicy(authority, snapshot.policyDigest);
    assertRuntimeCurrent();
    const execution = await runOfflineDependencyCommand(execute, runPolicy.qualification,
        materializeCommandRequest(runPolicy.qualification, workspace, sessionRoot));
    const current = currentDependencyPolicy(authority, snapshot.policyDigest);
    const admitted = native ? currentNativeLifecycle(runPolicy, inputs, snapshot.policyDigest, current.now) : undefined;
    if (nativeIdentity && nativeIdentity !== hashFields(admitted))
        return supplyWait('lifecycle', 'The native startup permit or runtime changed during dependency installation');
    const nativeProof = admitted ? await materializeNative(execute, admitted, modules, sessionRoot, policy.trustPolicyDigest,
        assertRuntimeCurrent, () => {
            assertRuntimeCurrent();
            return currentDependencyPolicy(authority, snapshot.policyDigest).now;
        }, archive) : undefined;
    const readBack = revalidateDependencyBundle(bundle, inputs, authority);
    if (admitted) {
        const rechecked = currentNativeLifecycle(runPolicy, inputs, snapshot.policyDigest, currentDependencyPolicy(authority, snapshot.policyDigest).now);
        if (nativeIdentity && nativeIdentity !== hashFields(rechecked))
            return supplyWait('lifecycle', 'The native startup permit or runtime changed during lifecycle execution');
    }
    if (readBack.bundleDigest !== snapshot.bundleDigest ||
        hashFields(inspectPnpmStore(store, inputs.packages)) !== hashFields(storeBefore) ||
        hashFields(inventory(cache, policy.maxMetadataBytes)) !== cacheBefore)
        return supplyWait('integrity', 'The supplied or private dependency store changed during execution');
    assertRuntimeCurrent();
    return { snapshot: readBack, modulesDigest: modulesDigest(modules), ...execution, ...(nativeProof ? { native: nativeProof } : {}) };
}

/** Only a completed, still-current private materialization may be reused. Interrupted attempts stay held. */
export function verifyMaterialization(receipt: DependencyMaterializationReceipt, runPolicy: DependencyMaterializationPolicy, workspace: string,
    privateRoot: string, snapshot: VerifiedDependencySnapshot, inputs: DependencyInputs, authority: DependencyAuthority,
    bundle?: DependencyBundle, assertRuntimeCurrent: () => void = () => {}): void {
    const fields = Object.keys(receipt.snapshot) as (keyof VerifiedDependencySnapshot)[];
    const { policy, now } = currentDependencyPolicy(authority, snapshot.policyDigest);
    const native = currentNativeLifecycle(runPolicy, inputs, snapshot.policyDigest, now);
    const session = privateDirectory(resolve(privateRoot, 'dependency-materialization'));
    checkOfflineQualification(runPolicy.qualification, 'materialize', snapshot.policyDigest, now, false);
    if (receipt.isolationDigest !== materializationIsolationDigest(runPolicy.qualification, workspace, session))
        return supplyWait('integrity', 'The saved install isolation differs from the selected stock invocation');
    const contents = inspectPnpmStore(resolve(session, 'store'), inputs.packages);
    if (fields.length !== 7 || fields.some(key => receipt.snapshot[key] !== snapshot[key]) ||
        contents.indexDigest !== snapshot.indexDigest || contents.contentDigest !== snapshot.contentDigest ||
        hashFields(inventory(resolve(session, 'cache'), policy.maxMetadataBytes)) !== snapshot.metadataDigest ||
        receipt.modulesDigest !== modulesDigest(resolve(workspace, 'node_modules')))
        return supplyWait('integrity', 'The private materialization no longer matches the approved contents');
    if (!native && receipt.native || native && (!receipt.native || receipt.native.key !== native.permit.key ||
        receipt.native.relativeOutput !== native.permit.output || receipt.native.consumer?.checkId !== native.permit.consumer.checkId ||
        receipt.native.consumer.argument !== native.permit.consumer.argument || receipt.native.output !== resolve(session, 'native', native.permit.output) || receipt.native.digest !== native.permit.outputDigest ||
        dependencyHash(protectedBytes(receipt.native.output, artifactLimit)) !== native.permit.outputDigest))
        return supplyWait('lifecycle', 'The separate private build no longer matches its recorded output');
    if (native?.qualification.nativeLifecycleStartup) {
        if (!bundle || revalidateDependencyBundle(bundle, inputs, authority).bundleDigest !== snapshot.bundleDigest || !receipt.native)
            return supplyWait('lifecycle', 'Recovered native startup requires the same verified signed archive');
        const permit = nativePermitBinding(native.permit), modules = resolve(workspace, 'node_modules');
        const archive = readNativeLifecycleArchive(bundle, inputs, permit, policy.maxTarballBytes);
        const launch = { modules, session, permit, npmConfigDigest: policy.trustPolicyDigest, archivePath: archive.path };
        const isolation = nativeLifecycleIsolationDigest(native.qualification, launch, () => {
            assertRuntimeCurrent();
            return currentDependencyPolicy(authority, snapshot.policyDigest).now;
        });
        if (receipt.native.isolationDigest !== isolation)
            return supplyWait('lifecycle', 'The recovered native output or isolation differs from its exact approved invocation');
    }
}
