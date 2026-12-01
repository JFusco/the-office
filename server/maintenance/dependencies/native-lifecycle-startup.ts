import { basename, resolve } from 'node:path';
import { dependencyPath, integrityPattern } from './dependency-inputs';
import { canonicalDependencyJSON, sha256Pattern, supplyWait } from './dependency-policy';
import { materializerAncestors } from './materializer-ancestors';
import { checkNativeArchivePath, nativeLifecycleRequest, nativePermitDigest, type NativeLifecycleBinding } from './native-lifecycle-request';
import type { OfflineDependencyCommand, OfflineDependencyQualification } from './offline-dependency-runner';
import { stockNodeOpenSslConfig, verifyStockNodeOpenSslFile } from './stock-node-openssl';

export interface NativeLifecycleStartup {
    scope: 'literal-stock-node-process-tree';
    openSslConfig: typeof stockNodeOpenSslConfig;
    permitDigest: string;
}

export function checkNativeLifecycleStartup(qualification: OfflineDependencyQualification, verifyPhysical = false) {
    const startup = qualification.nativeLifecycleStartup;
    if (startup === undefined) return;
    if (!startup || Object.keys(startup).length !== 3 || startup.scope !== 'literal-stock-node-process-tree' ||
        canonicalDependencyJSON(startup.openSslConfig) !== canonicalDependencyJSON(stockNodeOpenSslConfig) ||
        !sha256Pattern.test(startup.permitDigest) || qualification.role !== 'native-lifecycle' ||
        qualification.startupDirectoryRead !== undefined || qualification.startupAncestorMetadata !== undefined ||
        qualification.startupOpenSslConfig !== undefined || qualification.readRoots.length || qualification.executables.length ||
        resolve(qualification.node.path) !== qualification.node.path || basename(qualification.node.path) !== 'node' ||
        !sha256Pattern.test(qualification.node.sha256) ||
        [qualification.sandbox, qualification.node, qualification.pnpm, ...qualification.toolFiles].some(pin => pin.path === stockNodeOpenSslConfig.path))
        return supplyWait('policy', 'Native startup requires its exact pinned Node, literal OpenSSL input and separate permit');
    if (verifyPhysical) verifyStockNodeOpenSslFile('native-lifecycle');
    return startup;
}

export function requireNativeStartupPermit(startup: NativeLifecycleStartup, permit: NativeLifecycleBinding) {
    const member = permit?.archiveEntry;
    if (!member || !/^[a-f0-9]{128}$/.test(member.sha512) || !Number.isSafeInteger(member.size) || member.size < 1 ||
        member.size > 64 * 1024 * 1024 || !Number.isInteger(member.mode) || member.mode < 0 || member.mode > 0o777 ||
        !integrityPattern.test(permit.integrity) || !sha256Pattern.test(permit.entryDigest) || !sha256Pattern.test(permit.outputDigest) ||
        ![permit.packageDirectory, permit.entry, permit.output].every(dependencyPath) ||
        nativePermitDigest(permit) !== startup.permitDigest)
        return supplyWait('lifecycle', 'The native startup does not match its exact archive member and approved permit');
}

export function nativeStartupMetadata(startup: NativeLifecycleStartup, request: OfflineDependencyCommand, files: string[]) {
    if (!request.nativeLifecycle || basename(request.nativeLifecycle.modules) !== 'node_modules' ||
        !sha256Pattern.test(request.nativeLifecycle.npmConfigDigest ?? ''))
        return supplyWait('lifecycle', 'A native startup requires the exact bound module request and configuration');
    requireNativeStartupPermit(startup, request.nativeLifecycle.permit);
    const expected = nativeLifecycleRequest(request.nativeLifecycle);
    if (canonicalDependencyJSON(request) !== canonicalDependencyJSON(expected))
        return supplyWait('lifecycle', 'The native startup request differs from the approved argv, cwd or private roots');
    checkNativeArchivePath(request.nativeLifecycle, files);
    const path = startup.openSslConfig.path;
    return [...materializerAncestors([...request.read, ...request.write], [...files, path]), path];
}

export function checkNativeStartupExpiry(qualification: OfflineDependencyQualification, permit: NativeLifecycleBinding, now: number) {
    if (!permit || !(now < Date.parse(qualification.expiresAt) && now < Date.parse(permit.expiresAt)))
        return supplyWait('lifecycle', 'The approved native startup qualification or permit expired');
}
