import { lstatSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { dependencyHash } from '../dependencies/dependency-policy';
import { plainDirectory, protectedBytes } from '../dependencies/protected-files';

export const stockTypeScriptShimPath = 'node_modules/.bin/tsc';
const projectToken = '@PROJECT@';

/** Scope the representation to pnpm's project-local TypeScript compiler, as used by the packed baseline check. */
export const stockTypeScriptTarget = (path: string) =>
    /^node_modules\/\.pnpm\/typescript@\d+\.\d+\.\d+(?:-[\da-zA-Z.-]+)?\/node_modules\/typescript\/bin\/tsc$/.test(path);

export interface StockTypeScriptShimPin {
    kind: 'pnpm-stock-tsc';
    path: typeof stockTypeScriptShimPath;
    sha256: string;
    mode: number;
    target: { path: string; sha256: string; mode: number };
}

const reject = (): never => {
    throw new Error('The declared stock pnpm TypeScript shim or exact sealed compiler does not match its pin');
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
function normalizeShim(bytes: Uint8Array, project: string, target: string): string {
    let text: string;
    try { text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
    catch { return reject(); }
    if (!isAbsolute(project) || !/^[\w./@ +%\-]+$/.test(project) || text.includes(projectToken) || !text.startsWith('#!/bin/sh\n'))
        return reject();
    const lines = text.split('\n');
    const packageDirectory = target.slice(0, -'/bin/tsc'.length);
    const virtual = 'node_modules/.pnpm', packageStore = packageDirectory.slice(0, -'/typescript'.length);
    const environment = [`${packageDirectory}/node_modules`, packageStore, `${virtual}/node_modules`].map(path => `${project}/${path}`).join(':');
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

/** The compiler is a pinned data input to the wrapper's already-qualified Node executable. */
export function verifyStockTypeScriptShim(project: string, pin: StockTypeScriptShimPin): string {
    if (pin.path !== stockTypeScriptShimPath || !stockTypeScriptTarget(pin.target.path)) return reject();
    plainDirectory(project);
    const binDirectory = plainDirectory(resolve(project, 'node_modules/.bin'));
    if (['node', 'node.exe'].some(name => lstatSync(resolve(binDirectory, name), { throwIfNoEntry: false })))
        return reject();
    const wrapper = resolve(project, pin.path), target = resolve(project, pin.target.path);
    const normalized = normalizeShim(readExecutable(wrapper, pin.mode, 32 * 1024), project, pin.target.path);
    if (dependencyHash(normalized) !== pin.sha256 || dependencyHash(readExecutable(target, pin.target.mode, 32 * 1024)) !== pin.target.sha256)
        return reject();
    return wrapper;
}
