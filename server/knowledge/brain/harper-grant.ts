import { closeSync, constants, fstatSync, lstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import type { Store } from '../../store/store';
import { learningDigest } from '../digest';
import { authorityPath, grantDirectory } from './harper-authority';

// Operator metadata only. No signing key belongs in configuration, model
// input, snapshots, logs or the request queue.
const grant = z.object({
    version: z.literal(1), producer: z.literal('harper'),
    project: z.string(), repository: z.string(), checkout: z.string(),
    destination: z.literal('brain-private-inbox'), destinationSha256: z.string().regex(/^[0-9a-f]{64}$/), mode: z.enum(['shadow', 'live']),
    grantId: z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
}).strict();

// Keep a file-generation identity so deleting and recreating the same
// authorization never grants access to an older request.
export function ownerFile(dataRoot: string, name: string) {
    authorityPath(dataRoot);
    const owner = process.getuid?.();
    const folder = lstatSync(dataRoot);
    if (!folder.isDirectory() || folder.uid !== owner || (folder.mode & 0o077)) return;
    const fd = openSync(join(dataRoot, name), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const file = fstatSync(fd, { bigint: true });
        if (!file.isFile() || file.size > 4096n || file.nlink !== 1n || Number(file.uid) !== owner || file.mode & 0o077n) return;
        if (process.env.OFFICE_HARPER_AUTHORITY_ROOT !== undefined && (file.mode & 0o7777n) !== 0o600n) return;
        const bytes = Buffer.alloc(Number(file.size) + 1);
        if (readSync(fd, bytes) !== Number(file.size)) return;
        return { bytes: bytes.subarray(0, -1), stamp: [String(file.dev), String(file.ino), String(file.ctimeNs)] };
    } finally { closeSync(fd); }
}

export function ownerConfig<T>(dataRoot: string, name: string, schema: z.ZodType<T>) {
    const file = ownerFile(dataRoot, name);
    if (!file) return;
    const raw = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(file.bytes);
    const value = schema.parse(JSON.parse(raw));
    const canonical = JSON.stringify(value);
    if (raw !== canonical && raw !== canonical + '\n') return;
    const location = process.env.OFFICE_HARPER_AUTHORITY_ROOT === undefined ? dataRoot : ['harper-authority-v1', dataRoot];
    return { value, binding: learningDigest([location, canonical, ...file.stamp]) };
}

export function harperGrant(store: Store) {
    const { project } = store;
    if (process.env.OFFICE_HARPER_INBOX !== '1' || project.provider !== 'github') return;
    try {
        const config = ownerConfig(grantDirectory(store, 'stage'), 'harper-inbox.json', grant);
        if (!config) return;
        const { value, binding } = config;
        if (value.project !== project.id || value.repository !== project.repository || value.checkout !== project.repo) return;
        return { binding, grantId: value.grantId, destinationSha256: value.destinationSha256, mode: value.mode };
    } catch { return; }
}
