import { closeSync, constants, fstatSync, lstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';

/** Both peers require the same single, private file. Do not follow a replaced link or wait on a FIFO. */
export function recoveryKey(dir: string): string {
    const path = join(dir, 'recovery.key');
    try {
        const root = lstatSync(dir);
        if (!root.isDirectory() || root.uid !== process.getuid?.() || root.mode & 0o022) throw Error();
        const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
        try {
            const file = fstatSync(fd);
            if (!file.isFile() || file.nlink !== 1 || file.uid !== root.uid || (file.mode & 0o7777) !== 0o600 ||
                (file.size !== 64 && file.size !== 65)) throw Error();
            const bytes = Buffer.alloc(66);
            const count = readSync(fd, bytes), text = bytes.toString('utf8', 0, count);
            const named = lstatSync(path);
            if (count !== file.size || !/^[a-f0-9]{64}\n?$/.test(text) || file.dev !== named.dev || file.ino !== named.ino ||
                file.ctimeMs !== named.ctimeMs || file.mode !== named.mode || file.nlink !== named.nlink) throw Error();
            return text.slice(0, 64);
        } finally { closeSync(fd); }
    } catch { throw Error('Private recovery key unavailable'); }
}
