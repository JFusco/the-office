import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import type { Provider } from '../../telemetry/subscription/boundary';

const clients = {
    codex: {
        path: '.npm-global/lib/node_modules/@openai/codex/node_modules/@openai/codex-darwin-arm64/vendor/aarch64-apple-darwin/bin/codex',
        sha256: '80203a1d83c9e8ec14ae4089f33adc3cd0d9df1007498cb129f14b2fe811316c',
    },
    claude: {
        path: '.local/share/claude/versions/2.1.358',
        sha256: '82c0947e258f28cc8531d6d37fb367f06f2731c9bc06368a54038250c34b8d89',
    },
};

// Never select a shim from PATH. Pins are for the reviewed, signed Apple Silicon builds.
export function nativeClient(provider: Provider, home: string) {
    const pin = clients[provider], path = join(home, pin.path);
    const fingerprint = () => {
        const stat = lstatSync(path, { bigint: true });
        if (!stat.isFile() || realpathSync(path) !== path || (stat.mode & 0o022n) !== 0n)
            throw Error('Unsafe client');
        return [stat.dev, stat.ino, stat.ctimeNs, stat.size].join('/');
    };
    const original = fingerprint();
    const verify = () => { if (fingerprint() !== original) throw Error('Changed client'); };
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW);
    try {
        const hash = createHash('sha256'), buffer = Buffer.alloc(1024 * 1024);
        if (!fstatSync(fd).isFile()) throw Error('Invalid client');
        for (let size; (size = readSync(fd, buffer)) > 0;) hash.update(buffer.subarray(0, size));
        if (hash.digest('hex') !== pin.sha256) throw Error('Unapproved client');
    } finally { closeSync(fd); }
    verify();
    return { path, verify };
}
