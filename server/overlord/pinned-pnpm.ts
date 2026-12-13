import { lstatSync, readlinkSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, join } from 'node:path';

const invalid = () => Error('Pinned offline pnpm unavailable');

/** A direct install or pnpm's single, same-version sibling link. Never follow an arbitrary alias. */
export function pinnedPnpm(pin: unknown): string {
    const version = typeof pin === 'string' && /^pnpm@(\d+\.\d+\.\d+)$/.exec(pin)?.[1];
    if (!version || version.split('.').some(part => /^0\d/.test(part))) throw Error('Exact pnpm pin missing');
    const uid = process.getuid?.(), home = homedir();
    if (uid === undefined || !isAbsolute(home) || /[:\x00-\x1f]/.test(home) || realpathSync(home) !== home) throw invalid();
    function directory(path: string) {
        const info = lstatSync(path);
        if (!info.isDirectory() || info.uid !== uid || info.mode & 0o022) throw invalid();
        return path;
    }
    let root = directory(home);
    for (const name of ['Library', 'pnpm', '.tools', 'pnpm']) root = directory(join(root, name));
    let install = join(root, version);
    const entry = lstatSync(install);
    if (entry.isSymbolicLink()) {
        // The protected parent controls replacement of the link. Its own mode may be 0777.
        const sibling = readlinkSync(install);
        if (entry.uid !== uid || entry.nlink !== 1 || /^(\d+\.\d+\.\d+)_tmp_\d+_\d+$/.exec(sibling)?.[1] !== version)
            throw invalid();
        install = join(root, sibling);
    }
    let path = directory(install);
    for (const name of ['node_modules', 'pnpm']) path = directory(join(path, name));
    const file = join(path, 'pnpm'), info = lstatSync(file);
    // The pnpm store may use several hard links to the same executable.
    if (!info.isFile() || info.uid !== uid || info.mode & 0o6022 || !(info.mode & 0o100) || realpathSync(file) !== file) throw invalid();
    return file;
}
