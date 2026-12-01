import { basename, resolve } from 'node:path';
import { supplyWait } from './dependency-policy';
import type { OfflineDependencyQualification } from './offline-dependency-runner';
import { pathsDisjoint } from './protected-files';
import { stockNodeOpenSslConfig as stockMaterializerOpenSslConfig, stockOpenSslParents, verifyStockNodeOpenSslFile } from './stock-node-openssl';

export { stockMaterializerOpenSslConfig };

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
    if (verifyPhysical) verifyStockNodeOpenSslFile('materializer');
    return path;
}

export function materializerOpenSslRules() {
    const { path } = stockMaterializerOpenSslConfig;
    const metadata = [...stockOpenSslParents, path].map(name => `(literal ${JSON.stringify(name)})`).join(' ');
    return `(allow file-read-metadata ${metadata})\n(allow file-read-data (literal ${JSON.stringify(path)}))`;
}
