import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, openSync, readSync, writeSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import type { RetrospectivePacket } from '../knowledge/retrospective-facts';

export const sha256 = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

/** Resolve only ordinary descendants. A manifest never grants access through a symlink or to a device. */
export function recoveryFile(directory: string, name: string): string {
    if (!name || isAbsolute(name) || relative(directory, resolve(directory, name)) !== name || name.split(sep).includes('..'))
        throw Error('File outside recovery root');
    let path = directory;
    for (const part of name.split(sep)) {
        path = resolve(path, part);
        const stat = lstatSync(path);
        if (path === resolve(directory, name) ? !stat.isFile() : !stat.isDirectory()) throw Error('Unexpected recovery file type');
    }
    return path;
}

export interface FileProof { bytes: number; sha256: string; records?: number; idsSha256?: string }
export type LearningPacketProof = Pick<RetrospectivePacket, 'job' | 'catalog'>;

/** Measure [0, bytes). Only a monthly archive may have grown. Hash ordered record IDs including duplicates. */
export function measureFile(path: string, history = false, prefix?: number, destination?: string,
    onPacket?: (packet: LearningPacketProof) => void): FileProof {
    const input = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    let output: number | undefined;
    try {
        const before = fstatSync(input), bytes = prefix ?? before.size;
        if (!before.isFile() || bytes > before.size || (!history && bytes !== before.size)) throw Error('Incomplete copy');
        const packet = /\/retrospectives\/([a-f0-9]{64})\/facts\.json$/.exec(path);
        if (packet && (history || bytes > 65536 || !bytes)) throw Error('Invalid learning packet size');
        if (destination) output = openSync(destination, 'wx', 0o600);
        const buffer = Buffer.alloc(256 * 1024), hash = createHash('sha256'), ids = createHash('sha256');
        let records = 0, offset = 0, rest = Buffer.alloc(0);
        while (offset < bytes) {
            const n = readSync(input, buffer, 0, Math.min(buffer.length, bytes - offset), offset);
            if (!n) throw Error('Incomplete prefix');
            const chunk = buffer.subarray(0, n);
            hash.update(chunk);
            if (output !== undefined && writeSync(output, chunk) !== n) throw Error('Incomplete copy');
            offset += n;
            if (!history) continue;
            const lines = Buffer.concat([rest, chunk]);
            let from = 0;
            for (let end = lines.indexOf(10); end !== -1; end = lines.indexOf(10, from)) {
                const { id } = JSON.parse(lines.toString('utf8', from, end));
                if (!(typeof id === 'string' && id.length) && !Number.isSafeInteger(id)) throw Error('Missing archive identity');
                ids.update(JSON.stringify(id) + '\n');
                records++;
                from = end + 1;
            }
            rest = lines.subarray(from);
            if (rest.length > 32 * 1024 * 1024) throw Error('Unbounded archive record');
        }
        if (packet) {
            // Read the exact bytes again from the same descriptor, bounded by the learning packet limit.
            if (readSync(input, buffer, 0, bytes, 0) !== bytes) throw Error('Incomplete learning packet');
            const saved = JSON.parse(buffer.toString('utf8', 0, bytes)), id = saved.trigger?.id;
            if (typeof id !== 'string' || sha256(JSON.stringify(id)) !== packet[1]) throw Error('Learning packet identity mismatch');
            onPacket?.({ job: saved.job, catalog: saved.catalog });
        }
        const after = fstatSync(input);
        if (rest.length || before.size !== after.size || before.mtimeMs !== after.mtimeMs || before.ctimeMs !== after.ctimeMs)
            throw Error('Unstable or torn file');
        return { bytes, sha256: hash.digest('hex'), ...(history && { records, idsSha256: ids.digest('hex') }) };
    } finally {
        closeSync(input);
        if (output !== undefined) closeSync(output);
    }
}
