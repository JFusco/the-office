import { lstatSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { dependencyHash } from '../dependencies/dependency-policy';
import { plainDirectory, protectedBytes } from '../dependencies/protected-files';

export const stockDependencyShimKinds = ['pnpm-stock-tsc', 'pnpm-stock-eslint', 'pnpm-stock-tsup'] as const;
export const stockTypeScriptShimPath = 'node_modules/.bin/tsc';
const projectToken = '@PROJECT@';
const virtualStore = 'node_modules/.pnpm';
const tools = {
    'pnpm-stock-tsc': { path: stockTypeScriptShimPath, packageName: 'typescript', entry: 'bin/tsc' },
    'pnpm-stock-eslint': { path: 'node_modules/.bin/eslint', packageName: 'eslint', entry: 'bin/eslint.js' },
    'pnpm-stock-tsup': { path: 'node_modules/.bin/tsup', packageName: 'tsup', entry: 'dist/cli-default.js' },
} as const;
type StockDependencyShimKind = typeof stockDependencyShimKinds[number];

export interface StockDependencyShimPin {
    kind: StockDependencyShimKind;
    path: string;
    sha256: string;
    mode: number;
    target: { path: string; sha256: string; mode: number };
}

function stockDependencyBinding(kind: StockDependencyShimKind, path: string, target: string) {
    const tool = tools[kind], prefix = `${virtualStore}/${tool.packageName}@`;
    const suffix = `/node_modules/${tool.packageName}/${tool.entry}`;
    if (path !== tool.path || !target.startsWith(prefix) || !target.endsWith(suffix)) return undefined;
    const version = target.slice(prefix.length, -suffix.length);
    if (!/^\d+\.\d+\.\d+(?:-[\da-zA-Z.-]+)?(?:_[\da-zA-Z@.+_-]+)?$/.test(version)) return undefined;
    const packageDirectory = target.slice(0, -tool.entry.length - 1);
    return { packageDirectory, dependencyDirectory: packageDirectory.slice(0, -tool.packageName.length - 1) };
}

export const isStockDependencyShimBinding = (pin: StockDependencyShimPin) =>
    !!stockDependencyBinding(pin.kind, pin.path, pin.target.path);

const reject = (): never => {
    throw new Error('The declared stock pnpm shim or exact sealed tool does not match its pin');
};

function readExecutable(path: string, mode: number, limit: number): Buffer {
    const observed = lstatSync(path, { throwIfNoEntry: false });
    if (!observed?.isFile() || !(mode & 0o100) || mode > 0o777 || (observed.mode & 0o7777) !== mode)
        return reject();
    const bytes = protectedBytes(path, limit);
    const final = lstatSync(path, { throwIfNoEntry: false });
    if (!final?.isFile() || final.ino !== observed.ino || final.dev !== observed.dev || (final.mode & 0o7777) !== mode)
        return reject();
    return bytes;
}

/** Normalize only the three stock path fields and preserve all other bytes, including final newline. */
function normalizeShim(bytes: Uint8Array, project: string, target: string,
    binding: NonNullable<ReturnType<typeof stockDependencyBinding>>): string {
    let text: string;
    try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
    catch { return reject(); }
    if (!isAbsolute(project) || !/^[\w./@ +%\-]+$/.test(project) || text.includes(projectToken) || !text.startsWith('#!/bin/sh\n'))
        return reject();
    const lines = text.split('\n');
    const environment = [`${binding.packageDirectory}/node_modules`, binding.dependencyDirectory, `${virtualStore}/node_modules`]
        .map(path => `${project}/${path}`).join(':');
    const exports = lines.filter(line => /^\s*export\s+NODE_PATH=/.test(line));
    const marker = `# cmd-shim-target=${project}/${target}`;
    if (exports.length !== 2 || exports[0] !== `  export NODE_PATH='${environment}'` ||
        exports[1] !== `  export NODE_PATH='${environment}':"$NODE_PATH"` ||
        lines.filter(line => line.startsWith('# cmd-shim-target=')).length !== 1 || lines.at(-2) !== marker ||
        lines.slice(0, -2).filter(line => line.includes(project)).length !== 2 ||
        text.split(project).length !== 8 || !text.endsWith('\n'))
        return reject();

    const relativeTarget = `../${target.slice('node_modules/'.length)}`;
    const expectedCommands = [
        ['"$basedir/node.exe"', '$basedir_win'], ['"$basedir/node"', '$basedir_abs'],
        ['node', '$basedir_win'], ['node', '$basedir_abs'], ['node.exe', '$basedir_win'], ['node', '$basedir_abs'],
    ].map(([runner, directory]) => `  exec ${runner}  "${directory}"/'${relativeTarget}' "$@"`);
    const commands = lines.filter(line => /^\s*exec\s/.test(line));
    if (commands.length !== expectedCommands.length || expectedCommands.some((expected, i) => commands[i] !== expected))
        return reject();
    const varying = new Set([...exports, marker]);
    return lines.map(line => varying.has(line) ? line.replaceAll(project, projectToken) : line).join('\n');
}

/** The package entry is a pinned data input to the wrapper's already-qualified Node executable. */
export function verifyStockDependencyShim(project: string, pin: StockDependencyShimPin): string {
    const binding = stockDependencyBinding(pin.kind, pin.path, pin.target.path);
    if (!binding) return reject();
    plainDirectory(project);
    const binDirectory = plainDirectory(resolve(project, 'node_modules/.bin'));
    if (['node', 'node.exe'].some(name => lstatSync(resolve(binDirectory, name), { throwIfNoEntry: false })))
        return reject();
    const wrapper = resolve(project, pin.path), target = resolve(project, pin.target.path);
    const normalized = normalizeShim(readExecutable(wrapper, pin.mode, 32 * 1024), project, pin.target.path, binding);
    if (dependencyHash(normalized) !== pin.sha256 || dependencyHash(readExecutable(target, pin.target.mode, 32 * 1024)) !== pin.target.sha256)
        return reject();
    return wrapper;
}
