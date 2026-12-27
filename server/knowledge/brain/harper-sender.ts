import { createPrivateKey, createPublicKey, sign } from 'node:crypto';
import { outsideGit } from './harper-release';
import { z } from 'zod';
import type { Store } from '../../store/store';
import { learningDigest } from '../digest';
import { grantDirectory } from './harper-authority';
import { harperGrant, ownerConfig, ownerFile } from './harper-grant';

const hash = z.string().regex(/^[0-9a-f]{64}$/);
const sender = z.object({
    version: z.literal(1), grantId: z.string(), mode: z.enum(['shadow', 'live']),
    destinationSha256: hash, release: z.string().min(1), releaseSha256: hash, publicKey: z.string().regex(/^[a-zA-Z0-9_-]{59}$/),
}).strict();

// A project may still stage locally without ever allowing sends. The sender
// requires a second grant and an authorization directory outside Git.
export function senderApproval(store: Store) {
    if (process.env.OFFICE_HARPER_SEND !== '1') return;
    const grant = harperGrant(store);
    if (!grant) return;
    try {
        const directory = grantDirectory(store, 'send');
        if (!outsideGit(directory)) return;
        const config = ownerConfig(directory, 'harper-sender.json', sender);
        if (!config) return;
        const { value } = config;
        if (value.grantId !== grant.grantId || value.mode !== grant.mode || value.destinationSha256 !== grant.destinationSha256) return;
        return { ...value, directory, grantBinding: grant.binding, binding: learningDigest([grant.binding, config.binding]) };
    } catch { return; }
}

export type Sender = NonNullable<ReturnType<typeof senderApproval>>;

export function signedInput(sender: Sender, command: 'submit' | 'status', requestId: string, lessonSha256: string, lesson?: object) {
    const { directory, grantId, mode, destinationSha256 } = sender;
    const key = ownerFile(directory, 'harper-sender.pk8');
    if (!key) throw Error('Missing signer');
    try {
        if (key.bytes.length !== 48) throw Error('Invalid key');
        const privateKey = createPrivateKey({ key: key.bytes, format: 'der', type: 'pkcs8' });
        if (privateKey.asymmetricKeyType !== 'ed25519' ||
            createPublicKey(privateKey).export({ type: 'spki', format: 'der' }).toString('base64url') !== sender.publicKey)
            throw Error('Mismatched key');
        const version = 1, producer = 'harper';
        const transcript = JSON.stringify({ purpose: 'brain-automatic-capture', version, command, producer,
            grantId, requestId, mode, lessonSha256, destinationSha256 });
        const signature = sign(null, Buffer.from(transcript), privateKey).toString('base64url');
        const envelope = { version, producer, grantId, signature, requestId, mode };
        if (command === 'status') return JSON.stringify({ ...envelope, lessonSha256 });
        if (!lesson || learningDigest(lesson) !== lessonSha256 || Buffer.byteLength(JSON.stringify(lesson)) > 2048)
            throw Error('Mismatched proposal');
        return JSON.stringify({ ...envelope, lesson });
    } finally { key.bytes.fill(0); }
}
