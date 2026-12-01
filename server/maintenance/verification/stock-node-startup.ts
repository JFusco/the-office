import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { basename, delimiter, dirname, resolve } from 'node:path';
import { normalizedCmsPackShim, type PackedConsumerSeal } from './packed-artifacts';
import { packedPackage, readPackedFile } from './packed-script';
import { digest, type MaintenanceVerificationPolicy } from './policy';
import { verifyStockDependencyShim } from './stock-dependency-shim';

type Source = { kind: 'cms-cli'; cwd: string; seal: PackedConsumerSeal; approvedShim: string } | { kind: 'tsc'; project: string };
export interface StockNodeStartup { kind: Source['kind']; wrapper: string; node: string }

const refuse = (): never => { throw new Error('The stock launcher or its Node search path differs from the protected startup binding'); };

/** Only a sealed CMS consumer or the freshly verified stock compiler can request the optional process-tree listing. */
export function bindStockNodeStartup(policy: MaintenanceVerificationPolicy, source: Source, wrapper: string, node: string,
    effectivePath: string): StockNodeStartup | undefined {
    const startup = policy.startupDirectoryRead;
    if (!startup?.stockNodeWrappers?.includes(source.kind)) return undefined;
    const pin = startup.tools.find(t => t.path === node && basename(t.path) === 'node');
    if (!pin || !policy.executables.some(t => t.path === node && t.sha256 === pin.sha256)) return refuse();
    if (source.kind === 'cms-cli') {
        const { cwd, seal } = source;
        if (wrapper !== resolve(cwd, 'node_modules/.bin', packedPackage) || wrapper !== seal.shim ||
            seal.executable !== resolve(seal.packageRoot, 'bin', packedPackage + '.mjs') ||
            /[':\r\n]/.test(cwd) || /[':\r\n]/.test(seal.packageRoot)) return refuse();
        const bytes = readPackedFile(cwd, wrapper, 128 * 1024);
        const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
        if (!text.startsWith('#!/bin/sh\n') || text.includes('<installed-package>') || text.includes('<consumer>') ||
            digest(bytes) !== seal.shimSha256 || digest(normalizedCmsPackShim(text, seal.packageRoot, cwd)) !== source.approvedShim)
            return refuse();
    } else {
        const tsc = policy.dependencyExecutables.find(p => 'kind' in p && p.kind === 'pnpm-stock-tsc');
        if (!tsc || !('kind' in tsc) || verifyStockDependencyShim(source.project, tsc) !== wrapper) return refuse();
    }
    if (['node', 'node.exe'].some(name => lstatSync(resolve(dirname(wrapper), name), { throwIfNoEntry: false }))) return refuse();
    // The measured POSIX shims restore the caller's PATH before selecting their Node.
    const bins = effectivePath.split(delimiter);
    if (bins.some(dir => !dir.startsWith('/') || resolve(dir) !== dir)) return refuse();
    const selected = bins.map(dir => resolve(dir, 'node')).find(path => lstatSync(path, { throwIfNoEntry: false }));
    if (selected !== node || realpathSync(node) !== node) return refuse();
    const stat = lstatSync(node);
    if (!stat.isFile() || !(stat.mode & 0o111) || stat.size > 512 * 1024 * 1024 || digest(readFileSync(node)) !== pin.sha256)
        return refuse();
    return { kind: source.kind, wrapper, node };
}
