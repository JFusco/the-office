import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { byteDigest, reviewEvidenceProblem, storeReviewBytes, verifyReviewBytes } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import type { ReviewInput } from '../../../../../server/delivery/pipeline/technical-review/assignment';

const roots: string[] = [];
afterEach(() => roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })));

function storage() {
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-artifact-'));
    roots.push(root);
    mkdirSync(resolve(root, 'sessions'));
    return { root, path: resolve(root, 'sessions', 'input') };
}

test('verified bytes remain available under their sealed reference and alterations fail', () => {
    const { root, path } = storage();
    const bytes = Buffer.from([0, 0x80, 0xff, 10]);
    const ref = storeReviewBytes(root, path, bytes);
    expect(verifyReviewBytes(root, ref)).toEqual(bytes);
    expect(() => storeReviewBytes(root, path, 'another result')).toThrow();
    rmSync(path);
    writeFileSync(path, 'same locator, different artifact');
    expect(() => verifyReviewBytes(root, ref)).toThrow('digest changed');
});

test('a known historical digest with missing bytes stays unavailable even without a citation', () => {
    const { root } = storage();
    const source: ReviewInput = { id: 'historical-passage', locator: 'synthetic://document#section', suppliedBy: 'writer',
        producer: 'scanner', expectedSha256: byteDigest('missing earlier version'), required: true, artifact: null, gap: 'missing' };
    expect(reviewEvidenceProblem(root, [source], [])).toBe('required-input-missing:historical-passage');
});

test('a later full observation cannot make a partial original of unresolved ownership citable', () => {
    const { root, path } = storage();
    const source: ReviewInput = { id: 'original-output', locator: 'synthetic://execution/original', suppliedBy: 'writer',
        producer: null, expectedSha256: null, required: true, artifact: null, gap: 'partial' };
    const later = { ...source, id: 'later-observation', required: false, producer: 'different-worker', gap: null,
        artifact: storeReviewBytes(root, path, 'complete later response') };
    expect(reviewEvidenceProblem(root, [source, later], [later.id])).toBe('required-input-partial:original-output');
    expect(reviewEvidenceProblem(root, [{ ...source, required: false }, later], [source.id])).toBe('unavailable-input-citation:original-output');
});
