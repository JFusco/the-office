import { generateKeyPairSync, verify } from 'node:crypto';
import { chmodSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { signedInput } from '../../../../server/knowledge/brain/harper-sender';
import { fixture } from './harper-fixture';

test('only a per-project Ed25519 signature signs the exact command, identity, mode, destination and compact proposal digest', async () => {
    const { run, request, publicKey } = fixture();
    await run();
    const { sender, requestId, lesson, lessonSha256 } = request();
    const { grantId, mode, destinationSha256 } = sender;
    for (const command of ['submit', 'status'] as const) {
        const value = signedInput(sender, command, requestId, lessonSha256, lesson);
        const { signature } = JSON.parse(value);
        expect(value).toBe(JSON.stringify({ version: 1, producer: 'harper', grantId, signature, requestId, mode,
            ...(command === 'submit' ? { lesson } : { lessonSha256 }) }));
        const transcript = Buffer.from(JSON.stringify({ purpose: 'brain-automatic-capture', version: 1, command,
            producer: 'harper', grantId, requestId, mode, lessonSha256, destinationSha256 }));
        expect(verify(null, transcript, publicKey, Buffer.from(signature, 'base64url'))).toBe(true);
    }
    expect(() => signedInput(sender, 'submit', requestId, lessonSha256, {})).toThrow();
});

test.each(['other', 'readable', 'symlink'])('refuse %s private key', async mode => {
    const { run, request, directory } = fixture();
    await run();
    const { sender, requestId, lesson, lessonSha256 } = request();
    const path = join(directory, 'harper-sender.pk8');
    if (mode === 'other') writeFileSync(path, generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'der' }));
    if (mode === 'readable') chmodSync(path, 0o644);
    if (mode === 'symlink') { unlinkSync(path); symlinkSync('harper-sender.json', path); }
    expect(() => signedInput(sender, 'submit', requestId, lessonSha256, lesson)).toThrow();
});
