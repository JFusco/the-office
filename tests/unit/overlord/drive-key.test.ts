import { chmodSync, linkSync, mkdirSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { recoveryKey } from '../../../server/overlord/drive-key';
import { fixture } from './fixture';

test('only one private regular key file with exactly 64 lowercase hex characters is accepted', () => {
    const { dir } = fixture(), path = join(dir, 'recovery.key'), key = 'a'.repeat(64);
    const read = () => recoveryKey(dir);
    expect(read).toThrow('Private recovery key unavailable');
    const write = (value: string) => writeFileSync(path, value, { mode: 0o600 });
    for (const value of [key, key + '\n']) {
        write(value);
        expect(read()).toBe(key);
    }
    for (const value of [key.toUpperCase(), key.slice(1), key + '0', key + ' ', key + '\n\n', 'z'.repeat(64)]) {
        write(value);
        expect(read).toThrow('Private recovery key unavailable');
    }
    write(key);
    chmodSync(path, 0o640);
    expect(read).toThrow();
    chmodSync(path, 0o600);
    const alternate = join(dir, 'other');
    linkSync(path, alternate);
    expect(read).toThrow();
    unlinkSync(path);
    symlinkSync(alternate, path);
    expect(read).toThrow();
    unlinkSync(path);
    mkdirSync(path);
    expect(read).toThrow();
});
