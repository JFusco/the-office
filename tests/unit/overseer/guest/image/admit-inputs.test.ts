import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, symlinkSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { admitInputs, InputAdmissionError, readAdmitted } from '../../../../../server/overseer/guest/image/admit-inputs';
import type { ImageInput } from '../../../../../server/overseer/guest/image/image-inputs';

const folders: string[] = [];
afterEach(() => { for (const folder of folders.splice(0)) rmSync(folder, { recursive: true, force: true }); });
const folder = () => { const path = mkdtempSync(join(tmpdir(), 'admit-inputs-')); folders.push(path); return path; };
const sha = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
const input = (role: string, bytes: Buffer): ImageInput => ({ role, url: `https://dl-cdn.alpinelinux.org/${role}`, revision: 'r', arch: 'aarch64', length: bytes.length, sha256: sha(bytes), verification: 'release-pin', trust: 't' });

test('each recorded input is its content-addressed file, read whole and digested', () => {
    const dir = folder(), a = Buffer.from('alpha'), b = Buffer.alloc(70_000, 3);
    writeFileSync(join(dir, sha(a)), a);
    writeFileSync(join(dir, sha(b)), b);
    const admitted = admitInputs(dir, [input('a', a), input('b', b)]);
    expect([...admitted.keys()]).toEqual(['a', 'b']);
    expect(admitted.get('a')).toEqual({ input: input('a', a), path: join(dir, sha(a)) });
    expect(readAdmitted(admitted.get('b')!.path, admitted.get('b')!.input).equals(b)).toBe(true);
    expect(Object.isFrozen(admitted.get('a'))).toBe(true);
});

test('a missing, linked, other-typed, resized or changed file is refused, as is a role listed twice', () => {
    const dir = folder(), a = Buffer.from('alpha');
    const refused = (inputs: ImageInput[], reason: RegExp) => {
        expect(() => admitInputs(dir, inputs)).toThrow(InputAdmissionError);
        expect(() => admitInputs(dir, inputs)).toThrow(reason);
    };
    refused([input('a', a)], /input a is not at/);
    writeFileSync(join(dir, 'target'), a);
    symlinkSync(join(dir, 'target'), join(dir, sha(a)));
    refused([input('a', a)], /is not at/);
    rmSync(join(dir, sha(a)));
    mkdirSync(join(dir, sha(a)));
    refused([input('a', a)], /is not a regular file/);
    rmSync(join(dir, sha(a)), { recursive: true });
    writeFileSync(join(dir, sha(a)), Buffer.from('alphabet'));
    refused([input('a', a)], /is 8 bytes, not 5/);
    writeFileSync(join(dir, sha(a)), Buffer.from('ALPHA'));
    refused([input('a', a)], /has sha256 .*, not /);
    writeFileSync(join(dir, sha(a)), a);
    refused([input('a', a), input('a', a)], /input a is listed twice/);
});
