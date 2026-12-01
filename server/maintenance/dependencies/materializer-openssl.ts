import { lstatSync, realpathSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { supplyWait } from './dependency-policy';
import type { OfflineDependencyQualification } from './offline-dependency-runner';
import { pathsDisjoint, protectedFileDigest } from './protected-files';

export const stockMaterializerOpenSslConfig = {
    path: '/System/Library/OpenSSL/openssl.cnf',
    sha256: '87d46eaa3376f42435f09976bd866461d4661753470423aa785f0942916db3fa',
} as const;
const parents = ['/', '/System', '/System/Library', '/System/Library/OpenSSL'];

/** The materializer may read one host file. It cannot select other configuration or a containing subtree. */
export function materializerOpenSslConfig(value: OfflineDependencyQualification, verifyPhysical = false) {
    const pin = value.startupOpenSslConfig;
    if (pin === undefined) return;
    const { path, sha256 } = stockMaterializerOpenSslConfig;
    if (!pin || pin.path !== path || pin.sha256 !== sha256 || Object.keys(pin).length !== 2 || value.role !== 'materialize' ||
        resolve(value.node.path) !== value.node.path || basename(value.node.path) !== 'node' ||
        resolve(value.pnpm.path) !== value.pnpm.path || basename(value.pnpm.path) !== 'pnpm.mjs' ||
        value.readRoots.some(root => !pathsDisjoint(root, path)) ||
        [value.sandbox, value.node, value.pnpm, ...value.executables, ...value.toolFiles].some(tool => tool.path === path))
        return supplyWait('policy', 'OpenSSL startup needs the exact stock materializer config and literal read');
    if (verifyPhysical) {
        for (const parent of parents) {
            const st = lstatSync(parent, { throwIfNoEntry: false });
            if (!st?.isDirectory() || realpathSync(parent) !== parent || st.uid !== 0 || (st.mode & 0o022))
                return supplyWait('policy', 'An OpenSSL configuration ancestor is not a trusted physical directory');
        }
        const st = lstatSync(path, { throwIfNoEntry: false });
        if (!st?.isFile() || st.uid !== 0 || st.nlink !== 1 || (st.mode & 0o7777) !== 0o644 || st.size !== 9390 ||
            protectedFileDigest(path, 9390) !== sha256)
            return supplyWait('policy', 'The stock OpenSSL configuration differs from its exact materializer pin');
    }
    return path;
}

export function materializerOpenSslRules() {
    const { path } = stockMaterializerOpenSslConfig;
    const metadata = [...parents, path].map(name => `(literal ${JSON.stringify(name)})`).join(' ');
    return `(allow file-read-metadata ${metadata})\n(allow file-read-data (literal ${JSON.stringify(path)}))`;
}
