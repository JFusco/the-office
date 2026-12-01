import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, openSync, readSync, writeFileSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { ownedPath } from '../../../store/readback-evidence';
import type { ReviewArtifact, ReviewInput } from './assignment';

export const REVIEW_ARTIFACT_LIMIT = 8 * 1024 * 1024;
export const byteDigest = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

export function readReviewBytes(dataRoot: string, path: string, maximum = REVIEW_ARTIFACT_LIMIT): Buffer {
    ownedPath({ dataRoot }, path);
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile() || stat.nlink !== 1) throw new Error('Unowned review artifact');
        if (stat.size > maximum) throw new RangeError('Oversized review artifact');
        const bytes = Buffer.alloc(stat.size);
        for (let offset = 0; offset < bytes.length;) {
            const count = readSync(fd, bytes, offset, bytes.length - offset, null);
            if (!count) throw new Error('Review artifact changed during read');
            offset += count;
        }
        if (readSync(fd, Buffer.alloc(1), 0, 1, null) || fstatSync(fd).mtimeMs !== stat.mtimeMs)
            throw new Error('Review artifact changed during read');
        return bytes;
    } finally {
        closeSync(fd);
    }
}

export function storeReviewBytes(dataRoot: string, path: string, content: Buffer | string): ReviewArtifact {
    const bytes = Buffer.isBuffer(content) ? content : Buffer.from(content);
    if (bytes.length > REVIEW_ARTIFACT_LIMIT) throw new RangeError('Oversized review artifact');
    ownedPath({ dataRoot }, resolve(path, '..'));
    writeFileSync(path, bytes, { flag: 'wx', mode: 0o400, flush: true });
    return { path, bytes: bytes.length, sha256: byteDigest(bytes) };
}

export function verifyReviewBytes(dataRoot: string, artifact: ReviewArtifact): Buffer {
    const bytes = readReviewBytes(dataRoot, artifact.path);
    if (bytes.length !== artifact.bytes || byteDigest(bytes) !== artifact.sha256)
        throw new Error('Review artifact digest changed');
    return bytes;
}

export function pathWithin(root: string, path: string) {
    const suffix = relative(root, path);
    return path === resolve(path) && !!suffix && !isAbsolute(suffix) && suffix !== '..' && !suffix.startsWith('..' + sep);
}

/** Evidence availability and the reviewer's citations are checked independently. */
export function reviewEvidenceProblem(dataRoot: string, inputs: readonly ReviewInput[], citations: readonly string[]) {
    const available = new Set<string>();
    for (const input of inputs) {
        if (input.artifact && !input.gap) {
            try {
                verifyReviewBytes(dataRoot, input.artifact);
                available.add(input.id);
                continue;
            } catch (error) {
                if (input.required) return `required-input-${(error as NodeJS.ErrnoException).code === 'ENOENT' ? 'missing' : 'altered'}:${input.id}`;
            }
        } else if (input.required) {
            return `required-input-${input.gap ?? 'missing'}:${input.id}`;
        }
    }
    if (new Set(citations).size !== citations.length) return 'duplicate-input-citation';
    const unknown = citations.find(id => !available.has(id));
    return unknown === undefined ? null : `unavailable-input-citation:${unknown}`;
}
