import { constants, createCipheriv, generateKeyPairSync, publicEncrypt, randomBytes } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { openSourceCapture } from '../../../server/maintenance/sealed-source-capture';
import { sha } from '../../../server/store/readback-evidence';

test('only the configured recipient can authenticate a bounded capture for its exact workflow attempt', () => {
    const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
    const recipient = privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    const wrong = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey.export({ type: 'pkcs8', format: 'pem' }).toString();
    const origin = { run: 24, attempt: 1, revision: 'a'.repeat(40) };
    const url = 'https://www.w3.org/WAI/example/';
    const html = '<h2 id="scope">A synthetic earlier observation</h2>';
    const key = randomBytes(32);
    const nonce = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', key, nonce, { authTagLength: 16 });
    cipher.setAAD(Buffer.from(JSON.stringify([origin.run, origin.attempt, origin.revision])));
    const value = gzipSync(JSON.stringify({ origin, documents: [{ url, html, representation: sha(html) }] }));
    const ciphertext = Buffer.concat([cipher.update(value), cipher.final()]);
    const envelope = {
        version: 1, nonce: nonce.toString('base64'), tag: cipher.getAuthTag().toString('base64'), ciphertext: ciphertext.toString('base64'),
        key: publicEncrypt({ key: publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, key).toString('base64'),
    };
    expect(openSourceCapture(JSON.stringify(envelope), recipient, origin).get(url)?.html).toBe(html);
    expect(() => openSourceCapture(JSON.stringify(envelope), wrong, origin)).toThrow();
    expect(() => openSourceCapture(JSON.stringify(envelope), recipient, { ...origin, attempt: 2 })).toThrow();
    const invalid = Buffer.from(envelope.tag, 'base64');
    invalid[0] ^= 1;
    expect(() => openSourceCapture(JSON.stringify({ ...envelope, tag: invalid.toString('base64') }), recipient, origin)).toThrow();
});
