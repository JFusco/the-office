import { createHash } from 'node:crypto';
import { lstatSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { ownedPath, sha } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { sha256 } from './source-observation';

const packetName = 'source-comparisons.json';
const partName = (index: number) => `source-comparisons.${index + 1}.part`;
const objectLimit = 32 * 1024 * 1024;
// Bound the logical packet too. A UTF-8 boundary can move up to three bytes per part.
const packetLimit = 4 * objectLimit;
const manifest = z.strictObject({
    version: z.literal(2), officeRun: z.string(), issueCount: z.number().int().nonnegative(),
    bytes: z.number().int().gt(objectLimit).max(packetLimit), sha256,
    parts: z.strictObject({
        file: z.string(), offset: z.number().int().nonnegative(),
        bytes: z.number().int().positive().max(objectLimit), sha256,
    }).array().min(2).max(Math.ceil(packetLimit / (objectLimit - 3))),
});
type Part = z.infer<typeof manifest>['parts'][number];
type Owner = Pick<Store, 'dataRoot'>;
const digest = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');

function writeObject(path: string, data: string | Buffer) {
    if (Buffer.byteLength(data) > objectLimit) throw new Error('Accessibility source comparison exceeds the private object limit');
    writeFileSync(path, data, { mode: 0o600, flag: 'wx' });
}

/** Large packets store the exact v1 JSON in ordered UTF-8 parts. Only the final index is bound to the run. */
export function writeComparisonPacket(root: string, packet: { version: 1; officeRun: string; issues: unknown[] }) {
    const path = join(root, packetName);
    let content = JSON.stringify(packet);
    const bytes = Buffer.byteLength(content);
    if (bytes > packetLimit) throw new Error('Accessibility source comparison exceeds the complete packet limit');
    if (bytes > objectLimit) {
        // Never add parts beside an existing single-file proof. Each write is also exclusive.
        if (lstatSync(path, { throwIfNoEntry: false })) throw new Error('Accessibility source comparison already exists');
        const raw = Buffer.from(content);
        const parts: Part[] = [];
        for (let offset = 0; offset < bytes;) {
            let end = Math.min(offset + objectLimit, bytes);
            while (end < bytes && (raw[end] & 0xc0) === 0x80) end--;
            const file = partName(parts.length);
            const chunk = raw.subarray(offset, end);
            writeObject(join(root, file), chunk);
            parts.push({ file, offset, bytes: chunk.length, sha256: digest(chunk) });
            offset = end;
        }
        content = JSON.stringify(manifest.parse({
            version: 2, officeRun: packet.officeRun, issueCount: packet.issues.length, bytes, sha256: digest(raw), parts,
        }));
    }
    writeObject(path, content);
    return { path, sha256: sha(content) };
}

function readObject(store: Owner, path: string, hash: string, limit = objectLimit) {
    ownedPath(store, path);
    const file = readBoundedBytesNoFollowSync(path, limit);
    if ('reason' in file || file.sha256 !== hash)
        throw new Error('The saved private accessibility comparison cannot be verified');
    return file.bytes;
}

export class UnreadableComparisonPart extends Error {
    constructor(index: number) { super(`The saved private accessibility comparison cannot be verified (unreadable part ${index + 1})`); }
}

export function readComparisonPacket(store: Owner, officeRun: string, hash: string): unknown {
    if (!/^[a-zA-Z0-9-]+$/.test(officeRun)) throw new Error('Accessibility comparison run has invalid ownership');
    const root = resolve(store.dataRoot, 'runs', officeRun);
    const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
    const saved = JSON.parse(decoder.decode(readObject(store, join(root, packetName), hash)));
    if (saved?.version !== 2) return saved;
    const index = manifest.parse(saved);
    if (index.officeRun !== officeRun) throw new Error('The saved accessibility comparison belongs to another Office run');
    let offset = 0;
    const aggregate = createHash('sha256');
    const text = index.parts.map((part, i) => {
        const name = partName(i);
        if (part.file !== name || part.offset !== offset || offset + part.bytes > index.bytes)
            throw new Error('The saved accessibility comparison has an invalid part sequence');
        try {
            const chunk = readObject(store, join(root, name), part.sha256, part.bytes);
            if (chunk.length !== part.bytes) throw new UnreadableComparisonPart(i);
            aggregate.update(chunk);
            offset += chunk.length;
            return decoder.decode(chunk);
        } catch { throw new UnreadableComparisonPart(i); }
    });
    if (offset !== index.bytes || aggregate.digest('hex') !== index.sha256)
        throw new Error('The complete accessibility comparison cannot be verified');
    const packet = JSON.parse(text.join(''));
    if (packet?.version !== 1 || !Array.isArray(packet.issues) || packet.issues.length !== index.issueCount)
        throw new Error('The saved accessibility comparison does not cover the complete issue set');
    return packet;
}
