import { chmodSync, mkdirSync, mkdtempSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { dependencyExecutables, digest, type MaintenanceVerificationPolicy } from '../../../../server/maintenance/verification/policy';
import { stockTypeScriptShimPath, type StockDependencyShimPin } from '../../../../server/maintenance/verification/stock-dependency-shim';
import { bindStockNodeStartup } from '../../../../server/maintenance/verification/stock-node-startup';

let root: string;
const targetPath = 'node_modules/.pnpm/typescript@5.9.3/node_modules/typescript/bin/tsc';
const compiler = '#!/usr/bin/env node\n// An inert fixture compiler.\n';

beforeEach(() => { root = mkdtempSync(resolve(realpathSync(tmpdir()), 'office-stock-shim-')); });
afterEach(() => { rmSync(root, { recursive: true, force: true }); });

const policy = (...dependencyExecutables: MaintenanceVerificationPolicy['dependencyExecutables']): MaintenanceVerificationPolicy =>
    ({ dependencyExecutables } as MaintenanceVerificationPolicy);

function fixtureShim(project: string, installed = targetPath) {
    const base = `${project}/node_modules/.pnpm`;
    const [, storeEntry, , packageName] = installed.slice('node_modules/'.length).split('/');
    const surrounding = `${base}/${storeEntry}/node_modules`;
    const nodePath = `${surrounding}/${packageName}/node_modules:${surrounding}:${base}/node_modules`;
    const target = `../${installed.slice('node_modules/'.length)}`;
    return `#!/bin/sh
# Inert fixture preserving the archived stock binding fields and execution branches.
if [ -z "$NODE_PATH" ]; then
  export NODE_PATH='${nodePath}'
else
  export NODE_PATH='${nodePath}':"$NODE_PATH"
fi
if [ -n "$exe" ] && [ -x "$basedir/node.exe" ]; then
  exec "$basedir/node.exe"  "$basedir_win"/'${target}' "$@"
elif [ -x "$basedir/node" ]; then
  exec "$basedir/node"  "$basedir_abs"/'${target}' "$@"
elif [ -n "$msys" ] && command -v node >/dev/null 2>&1; then
  exec node  "$basedir_win"/'${target}' "$@"
elif command -v node >/dev/null 2>&1; then
  exec node  "$basedir_abs"/'${target}' "$@"
elif [ -n "$exe" ] && command -v node.exe >/dev/null 2>&1; then
  exec node.exe  "$basedir_win"/'${target}' "$@"
else
  exec node  "$basedir_abs"/'${target}' "$@"
fi
# cmd-shim-target=${project}/${installed}
`;
}

function physicalFile(path: string, bytes: string, mode: number) {
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    writeFileSync(path, bytes);
    chmodSync(path, mode);
}

function prepare(name = 'project') {
    const project = resolve(root, name);
    const pin: StockDependencyShimPin = { kind: 'pnpm-stock-tsc', path: stockTypeScriptShimPath,
        sha256: digest(fixtureShim('@PROJECT@')), mode: 0o755, target: { path: targetPath, sha256: digest(compiler), mode: 0o711 } };
    const wrapper = resolve(project, pin.path), target = resolve(project, targetPath);
    physicalFile(wrapper, fixtureShim(project), pin.mode);
    physicalFile(target, compiler, pin.target.mode);
    return { project, pin, wrapper, target };
}

it('normalizes only pinned path fields across physical workspaces and grants only the wrapper', () => {
    for (const name of ['first-project', 'second project']) {
        const { project, pin, wrapper } = prepare(name);
        const legacyPath = 'node_modules/.bin/legacy';
        const raw = '#!/bin/sh\n# Inert legacy raw pin\n';
        physicalFile(resolve(project, legacyPath), raw, 0o755);
        expect(dependencyExecutables(policy(pin, { path: legacyPath, sha256: digest(raw) }), project))
            .toEqual([wrapper, resolve(project, legacyPath)]);
    }
});

it('holds when the exported paths, terminal target, execution branches or untouched bytes differ from stock', () => {
    const { project, pin, wrapper } = prepare();
    const original = fixtureShim(project);
    const nearMatches = [
        original.replace('# cmd-shim-target=', '# cmd-shim-target ='),
        original.replace('typescript/node_modules:', 'typescript/other:'),
        original.replaceAll("/bin/tsc' ", "/bin/tsserver' "),
        original.trimEnd(),
        original.replace('Inert fixture', 'Changed fixture'),
    ];
    for (const content of nearMatches) {
        physicalFile(wrapper, content, 0o755);
        expect(() => dependencyExecutables(policy(pin), project)).toThrow(/exact sealed tool/);
    }
});

it('holds changed executable modes or compiler bytes', () => {
    const { project, pin, wrapper, target } = prepare();
    chmodSync(wrapper, 0o711);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
    chmodSync(wrapper, 0o755);
    chmodSync(target, 0o755);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
    physicalFile(target, compiler + '// changed exact bytes\n', 0o711);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
});

it('holds wrapper aliases, redirected compiler targets and alternate local Node entries', () => {
    const { project, pin, wrapper, target } = prepare();
    renameSync(wrapper, wrapper + '-other');
    symlinkSync(wrapper + '-other', wrapper);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
    rmSync(wrapper);
    renameSync(wrapper + '-other', wrapper);
    renameSync(target, target + '-other');
    symlinkSync(target + '-other', target);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
    rmSync(target);
    renameSync(target + '-other', target);
    physicalFile(resolve(dirname(wrapper), 'node'), '#!/bin/sh\n', 0o755);
    expect(() => dependencyExecutables(policy(pin), project)).toThrow();
});

it('holds a second explicit executable grant that resolves to the compiler behind the wrapper', () => {
    const { project, pin, target } = prepare();
    const alias = 'node_modules/.bin/other-tsc';
    symlinkSync(target, resolve(project, alias));
    expect(() => dependencyExecutables(policy(pin, { path: alias, sha256: digest(compiler) }), project))
        .toThrow(/ambiguous executable pin/);
});

it('admits the stock tsc startup only with its protected compiler identity and the selected Node', () => {
    const { project, pin, wrapper, target } = prepare();
    const bins = resolve(root, 'tools'), node = resolve(bins, 'node'), nodePin = { path: node, sha256: digest('inert node') };
    physicalFile(node, 'inert node', 0o700);
    const manifest = policy(pin);
    manifest.executables = [nodePin];
    manifest.startupDirectoryRead = { tools: [nodePin], stockNodeWrappers: ['tsc'] };
    const bind = () => bindStockNodeStartup(manifest, { kind: 'tsc', project }, wrapper, node, bins);
    expect(bind()).toEqual({ kind: 'tsc', wrapper, node });
    physicalFile(target, 'changed compiler', pin.target.mode);
    expect(bind).toThrow();
    manifest.dependencyExecutables = [{ path: pin.path, sha256: pin.sha256 }];
    expect(bind).toThrow();
});

it.each([
    ['pnpm-stock-eslint', 'node_modules/.bin/eslint',
        'node_modules/.pnpm/eslint@10.15.0_jiti@2.7.0_supports-color@7.2.0/node_modules/eslint/bin/eslint.js'],
    ['pnpm-stock-tsup', 'node_modules/.bin/tsup',
        'node_modules/.pnpm/tsup@9.0.0_jiti@2.7.0_typescript@5.9.3_yaml@2.9.1/node_modules/tsup/dist/cli-default.js'],
] as const)('pins the real %s package shape across private workspace names', (kind, path, target) => {
    const artifact = '#!/usr/bin/env node\n// Inert baseline tool.\n';
    const pin: StockDependencyShimPin = { kind, path, sha256: digest(fixtureShim('@PROJECT@', target)),
        mode: 0o755, target: { path: target, sha256: digest(artifact), mode: 0o711 } };
    for (const dir of ['space one', 'space-two']) {
        const project = resolve(root, dir), wrapper = resolve(project, path);
        physicalFile(wrapper, fixtureShim(project, target), pin.mode);
        physicalFile(resolve(project, target), artifact, pin.target.mode);
        expect(dependencyExecutables(policy(pin), project)).toEqual([wrapper]);
        const nearby = target.replace(/[^/]+$/, 'unexpected.js');
        physicalFile(resolve(project, nearby), artifact, pin.target.mode);
        expect(() => dependencyExecutables(policy({ ...pin, target: { ...pin.target, path: nearby } }), project)).toThrow();
        expect(() => dependencyExecutables(policy({ ...pin, path: stockTypeScriptShimPath }), project)).toThrow();
    }
});
