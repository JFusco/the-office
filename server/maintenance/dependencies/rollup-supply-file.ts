import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { packageEvidenceDirectory, type DependencyBundle } from './dependency-bundle';
import { integrityPattern, type DependencyInputs } from './dependency-inputs';
import { dependencyHash, sha256Pattern, supplyWait, type DependencyPolicy } from './dependency-policy';
import { inspectPnpmTarball } from './pnpm-tarball';
import { protectedBytes } from './protected-files';

const rollupKey = '@rollup/rollup-darwin-arm64@4.68.0';
const rollupFile = 'rollup.darwin-arm64.node';
const fileLimit = 8 * 1024 * 1024;
export const rollupSupplyPath = `node_modules/.pnpm/@rollup+rollup-darwin-arm64@4.68.0/node_modules/@rollup/rollup-darwin-arm64/${rollupFile}`;

export interface RollupSupplyFilePin {
    lockIntegrity: string;
    sha256: string;
    sha512: string;
    size: number;
    archiveMode: number;
}

const sha512 = (bytes: Uint8Array, encoding: 'base64' | 'hex') => createHash('sha512').update(bytes).digest(encoding);

/** Give one literal file identity from the already reverified bundle and index. No installed path is opened here. */
export function readRollupSupplyFile(bundle: DependencyBundle, inputs: DependencyInputs, policy: DependencyPolicy, pin: RollupSupplyFilePin) {
    const pkg = inputs.packages.find(item => item.key === rollupKey);
    if (policy.platform.os !== 'darwin' || policy.platform.arch !== 'arm64' || !pkg || pkg.integrity !== pin.lockIntegrity ||
        !integrityPattern.test(pin.lockIntegrity) || !sha256Pattern.test(pin.sha256) || !/^[a-f0-9]{128}$/.test(pin.sha512) ||
        !Number.isInteger(pin.size) || pin.size < 1 || pin.size > fileLimit || pin.archiveMode !== 0o644)
        return supplyWait('policy', 'The requested native file is outside the exact selected Rollup supply policy');

    const evidence = packageEvidenceDirectory(bundle.root, rollupKey);
    const payload = protectedBytes(resolve(evidence, 'package.tgz'), policy.maxTarballBytes);
    if (`sha512-${sha512(payload, 'base64')}` !== pin.lockIntegrity)
        return supplyWait('integrity', 'The pinned Rollup archive changed during native file read-back');
    let archive: ReturnType<typeof inspectPnpmTarball>;
    try { archive = inspectPnpmTarball(payload); }
    catch { return supplyWait('integrity', 'The pinned Rollup archive could not be read as stock pnpm package contents'); }
    const member = archive.get(rollupFile);
    if (!member || member.digest !== pin.sha512 || member.size !== pin.size || member.mode !== pin.archiveMode)
        return supplyWait('integrity', 'The selected Rollup archive does not contain the exact pinned native file');

    const cas = resolve(bundle.root, 'store', 'v11', 'files', member.digest.slice(0, 2), member.digest.slice(2));
    const bytes = protectedBytes(cas, fileLimit);
    if (bytes.length !== member.size || sha512(bytes, 'hex') !== member.digest || dependencyHash(bytes) !== pin.sha256)
        return supplyWait('integrity', 'The addressed Rollup native file no longer matches the pinned bytes');
    return { path: rollupSupplyPath, sha256: pin.sha256, sha512: member.digest, size: member.size, archiveMode: member.mode };
}
