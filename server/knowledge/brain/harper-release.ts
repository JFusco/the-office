import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, readdirSync, realpathSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, sep } from 'node:path';
import { z } from 'zod';
import type { OfficeProject } from '../../../src/shared';
import { digest } from '../digest';
import type { Sender } from './harper-sender';

const manifest = z.object({
    version: z.literal(1), destinationSha256: z.string(),
    files: z.array(z.object({
        path: z.string().max(256).regex(/^(?:receiver\.mjs|settings\.json|scripts\/lib\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.mjs)$/),
        sha256: z.string().regex(/^[0-9a-f]{64}$/),
    }).strict()).min(3).max(64),
}).strict();

export function outsideGit(directory: string) {
    for (let parent = directory; ; parent = dirname(parent)) {
        if (lstatSync(join(parent, '.git'), { throwIfNoEntry: false })) return false;
        if (dirname(parent) === parent) return true;
    }
}

function read(path: string, limit: number) {
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const file = fstatSync(fd);
        if (!file.isFile() || file.uid !== process.getuid?.() || (file.mode & 0o7777) !== 0o600 ||
            file.nlink !== 1 || file.size > limit || realpathSync(path) !== path) throw Error('Unsafe receiver file');
        const bytes = Buffer.alloc(file.size + 1);
        if (readSync(fd, bytes) !== file.size) throw Error('Receiver file changed');
        return bytes.subarray(0, -1);
    } finally { closeSync(fd); }
}

// Use the trusted service installation. Never resolve a command from PATH
// or allow an embedded runtime to interpret the receiver's entry point.
export function installedNode(runtime: Pick<NodeJS.Process, 'release' | 'versions' | 'execPath'> = process) {
    const { release, versions, execPath } = runtime;
    const node = realpathSync(execPath);
    const file = lstatSync(node);
    if (release.name !== 'node' || versions.bun || versions.electron || !/^24\.\d+\.\d+$/.test(versions.node) ||
        Number(versions.node.split('.')[1]) < 15 || basename(node) !== 'node' || !file.isFile() ||
        (file.uid !== process.getuid?.() && file.uid !== 0) || (file.mode & 0o022) || !(file.mode & 0o111))
        throw Error('Unsupported receiver runtime');
    return node;
}

// Only a separately provisioned, owner-only receiver can execute. The
// manifest and its digest come from different, operator-owned locations.
export function receiverPath(sender: Sender, brain: OfficeProject) {
    const cwd = sender.release;
    const root = realpathSync(brain.repo);
    if (brain.id !== 'brain' || brain.provider !== 'github' || brain.repository !== 'JFusco/brain' || brain.target !== 'main' ||
        digest(root) !== sender.destinationSha256 || cwd === root || cwd.startsWith(root + sep) ||
        !isAbsolute(cwd) || realpathSync(cwd) !== cwd || !outsideGit(cwd)) throw Error('Untrusted destination');
    const directory = (path: string) => {
        const info = lstatSync(path);
        if (!info.isDirectory() || info.uid !== process.getuid?.() || (info.mode & 0o7777) !== 0o700 ||
            realpathSync(path) !== path) throw Error('Unsafe release directory');
    };
    directory(dirname(cwd));
    directory(cwd);
    const raw = read(join(cwd, 'manifest.json'), 32768);
    if (digest(raw) !== sender.releaseSha256) throw Error('Receiver pin changed');
    const parsed = manifest.parse(JSON.parse(raw.toString()));
    if (parsed.destinationSha256 !== sender.destinationSha256 || !raw.equals(Buffer.from(JSON.stringify(parsed))))
        throw Error('Receiver destination changed');
    const paths = new Map(parsed.files.map(file => [file.path, file.sha256]));
    const ordered = [...paths.keys()].sort();
    if (!paths.has('receiver.mjs') || !paths.has('settings.json') || parsed.files.some((file, index) => ordered[index] !== file.path))
        throw Error('Invalid receiver inventory');
    // Enumerate only declared directories and reject every unlisted file.
    const directories = new Set(['']);
    for (const path of paths.keys()) {
        for (let parent = dirname(path); parent !== '.'; parent = dirname(parent)) directories.add(parent);
    }
    let remaining = 4 * 1024 * 1024;
    for (const relative of directories) {
        const folder = join(cwd, relative);
        directory(folder);
        for (const child of readdirSync(folder)) {
            const path = join(relative, child);
            if (directories.has(path) || path === 'manifest.json') continue;
            if (!paths.has(path)) throw Error('Unexpected receiver file');
        }
    }
    for (const [path, hash] of paths) {
        const bytes = read(join(cwd, path), Math.min(remaining, 512 * 1024));
        if (digest(bytes) !== hash) throw Error('Receiver file changed');
        remaining -= bytes.length;
    }
    return { cwd, entry: join(cwd, 'receiver.mjs'), node: installedNode() };
}
