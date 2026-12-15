import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { ownedPath } from '../../../store/readback-evidence';
import type { ReviewArtifact, ReviewInput } from './assignment';

export const REVIEW_ARTIFACT_LIMIT = 8 * 1024 * 1024;
export const byteDigest = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

export function readReviewBytes(dataRoot: string, path: string, maximum = REVIEW_ARTIFACT_LIMIT): Buffer {
    const ownership = ownedPath({ dataRoot }, path), leaf = ownership.at(-1)!;
    const result = readBoundedBytesNoFollowSync(path, maximum);
    if ('reason' in result) {
        if (result.reason === 'too-large') throw new RangeError('Oversized review artifact');
        if (result.reason === 'missing') throw Object.assign(new Error('Review artifact is missing'), { code: 'ENOENT' });
        throw new Error('Unowned or changed review artifact');
    }
    if (result.identity.dev !== leaf.dev || result.identity.ino !== leaf.ino ||
        !isDeepStrictEqual(ownedPath({ dataRoot }, path), ownership))
        throw new Error('Review artifact changed during read');
    return result.bytes;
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
                for (const { artifact } of input.directoryCapture?.files ?? []) verifyReviewBytes(dataRoot, artifact);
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
