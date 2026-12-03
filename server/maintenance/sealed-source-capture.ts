import { constants, createDecipheriv, createHash, createPublicKey, privateDecrypt } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { ownedPath, sha } from '../store/readback-evidence';
import { canonical, origin, sha256, type ScanOrigin } from './source-observation';

export const maximumSealedCapture = 32 * 1024 * 1024;
const maximumPlainCapture = 128 * 1024 * 1024;
const sealed = z.object({
    version: z.literal(1), recipient: sha256.optional(), key: z.string().min(1), nonce: z.string().min(1), tag: z.string().min(1), ciphertext: z.string().min(1),
}).strict();
const payload = z.object({
    origin, documents: z.array(z.object({ url: z.url(), resolved: z.url().optional(), representation: sha256, html: z.string().min(1) }).strict()),
}).strict();

export type CaptureRecipient = string | ((fingerprint?: string) => string | null);

function recipientFingerprint(pem: string) {
    return createHash('sha256').update(createPublicKey(pem).export({ type: 'spki', format: 'der' })).digest('hex');
}

function readPrivateKey(dataRoot: string, name: string) {
    try {
        ownedPath({ dataRoot }, name);
        const stat = lstatSync(name);
        if ((stat.mode & 0o077) !== 0 || process.getuid && stat.uid !== process.getuid()) return null;
        const key = readBoundedNoFollowSync(name, 16 * 1024, { singleLink: true });
        if (!('text' in key)) return null;
        return { pem: key.text, fingerprint: recipientFingerprint(key.text) };
    } catch {
        return null;
    }
}

export function captureRecipient(dataRoot: string): CaptureRecipient | null {
    const current = readPrivateKey(dataRoot, join(dataRoot, 'accessibility-source-evidence.pem'));
    if (!current) return null;
    return fingerprint => {
        if (!fingerprint || fingerprint === current.fingerprint) return current.pem;
        if (!/^[a-f0-9]{64}$/.test(fingerprint)) return null;
        const prior = readPrivateKey(dataRoot, join(dataRoot, 'accessibility-source-evidence-keys', fingerprint + '.pem'));
        return prior?.fingerprint === fingerprint ? prior.pem : null;
    };
}

export function cmsCaptureRecipient(dataRoot: string): CaptureRecipient | null {
    const current = readPrivateKey(dataRoot, join(dataRoot, 'cms-source-evidence.pem'));
    return current ? fingerprint => fingerprint === current.fingerprint ? current.pem : null : null;
}

export function openCaptureEnvelope(
    text: string, recipient: CaptureRecipient, context: readonly (string | number)[],
    options = { sealedLimit: maximumSealedCapture, plainLimit: maximumPlainCapture, requireRecipient: false, label: 'Accessibility source capture' },
): Buffer {
    if (Buffer.byteLength(text) > options.sealedLimit) throw new Error('Sealed ' + options.label + ' exceeds its limit');
    const record = sealed.parse(JSON.parse(text));
    const pem = typeof recipient === 'string' ? recipient : recipient(record.recipient);
    if (!pem || options.requireRecipient && !record.recipient || record.recipient && recipientFingerprint(pem) !== record.recipient)
        throw new Error('No private ' + options.label + ' key matches the recipient');
    const key = privateDecrypt({ key: pem, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
        Buffer.from(record.key, 'base64'));
    const nonce = Buffer.from(record.nonce, 'base64');
    const tag = Buffer.from(record.tag, 'base64');
    if (key.length !== 32 || nonce.length !== 12 || tag.length !== 16)
        throw new Error('Sealed ' + options.label + ' has an invalid key, nonce, or tag size');
    const decipher = createDecipheriv('aes-256-gcm', key, nonce, { authTagLength: 16 });
    decipher.setAAD(Buffer.from(JSON.stringify(record.recipient ? [...context, record.recipient] : context)));
    decipher.setAuthTag(tag);
    const decoded = Buffer.concat([decipher.update(Buffer.from(record.ciphertext, 'base64')), decipher.final()]);
    return gunzipSync(decoded, { maxOutputLength: options.plainLimit });
}

export function openSourceCapture(text: string, recipient: CaptureRecipient, expected: ScanOrigin) {
    const decoded = openCaptureEnvelope(text, recipient, [expected.run, expected.attempt, expected.revision]);
    const capture = payload.parse(JSON.parse(decoded.toString('utf8')));
    if (canonical(capture.origin) !== canonical(expected)) throw new Error('Sealed Accessibility source capture belongs to another scan attempt');
    const documents = new Map<string, { representation: string; html: string; resolved?: string }>();
    for (const doc of capture.documents) {
        if (documents.has(doc.url) || Buffer.byteLength(doc.html) > 16 * 1024 * 1024 || sha(doc.html) !== doc.representation)
            throw new Error('Sealed Accessibility source capture has an invalid document representation');
        documents.set(doc.url, doc);
    }
    return documents;
}
