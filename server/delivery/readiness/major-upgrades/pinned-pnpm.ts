import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';

export function pnpmVersion(pin: unknown) {
    const version = typeof pin === 'string' && /^pnpm@(\d+\.\d+\.\d+)(?:\+sha\d+\.[a-f0-9]+)?$/.exec(pin)?.[1];
    if (!version) throw Error('Invalid package manager');
    return version;
}

/** The version directory is a pnpm-managed link. Never follow project bin declarations or fall back to PATH. */
export function pinnedPnpm(pin: string) {
    const root = realpathSync(resolve(homedir(), 'Library/pnpm/.tools/pnpm', pnpmVersion(pin), 'node_modules/pnpm'));
    for (const name of ['pnpm.mjs', 'pnpm.cjs']) {
        const path = resolve(root, 'bin', name);
        if (lstatSync(path, { throwIfNoEntry: false })?.isFile() && realpathSync(path) === path) return path;
    }
    throw Error('Pinned pnpm executable unavailable');
}
