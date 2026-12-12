import { createHash } from 'node:crypto';
import { accessSync, constants, realpathSync, statSync } from 'node:fs';
import { basename, delimiter, dirname, isAbsolute, join } from 'node:path';
import { readBoundedNoFollowSync } from '../store/owned-artifact';

const version = /^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.-]+)?$/;

/** Local installation evidence only. Never launch a CLI just to decide whether to launch it.
 * An installation without a recoverable version still changes identity on binary replacement. */
export function contractCli(provider: 'codex' | 'claude', search = process.env.PATH ?? '') {
    for (const root of search.split(delimiter)) {
        if (!isAbsolute(root)) continue;
        try {
            const path = realpathSync(join(root, provider));
            accessSync(path, constants.X_OK);
            const file = statSync(path);
            if (!file.isFile()) continue;
            const identity = createHash('sha256').update(JSON.stringify([file.dev, file.ino, file.size, file.mtimeMs])).digest('hex');
            if (provider === 'claude' && version.test(basename(path))) return { identity, version: basename(path) };
            const manifest = readBoundedNoFollowSync(join(dirname(path), '..', 'package.json'), 65536);
            if ('text' in manifest) {
                try {
                    const pkg = JSON.parse(manifest.text);
                    if (pkg?.name === (provider === 'codex' ? '@openai/codex' : '@anthropic-ai/claude-code') &&
                        typeof pkg.version === 'string' && version.test(pkg.version)) return { identity, version: pkg.version as string };
                } catch { /* an unversioned executable */ }
            }
            return { identity, version: null };
        } catch { /* not an executable on this PATH */ }
    }
    return { identity: null, version: null };
}
