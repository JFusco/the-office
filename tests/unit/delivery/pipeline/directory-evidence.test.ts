import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { captureReviewDirectory } from '../../../../server/delivery/pipeline/technical-review/directory-evidence';
import { reviewEvidenceProblem, verifyReviewBytes } from '../../../../server/delivery/pipeline/technical-review/artifacts';
import type { ReviewInput } from '../../../../server/delivery/pipeline/technical-review/assignment';

const dirs: string[] = [];
const head = 'a'.repeat(40), at = '2026-12-15T02:00:00Z';
afterEach(() => dirs.splice(0).forEach(dir => rmSync(dir, { recursive: true, force: true })));
function fixture() {
    const dataRoot = mkdtempSync(resolve(tmpdir(), 'office-directory-evidence-'));
    dirs.push(dataRoot);
    const writerRoot = resolve(dataRoot, 'writer'), locator = resolve(writerRoot, 'sources');
    mkdirSync(locator, { recursive: true });
    writeFileSync(resolve(locator, 'comparison.json'), '{"verified":true}');
    const input: ReviewInput = { id: 'writer-evidence-1', locator, suppliedBy: 'writer', producer: 'writer',
        required: true, expectedSha256: null, artifact: null, gap: 'unowned' };
    const destination = resolve(dataRoot, 'fresh-capture');
    const capture = () => captureReviewDirectory({ dataRoot }, writerRoot, input, head, destination, at);
    return { dataRoot, writerRoot, locator, input, capture };
}

test('captures and binds all files as fresh evidence while leaving the original binding intact', () => {
    const f = fixture();
    const result = f.capture();
    expect(f.input).toMatchObject({ gap: 'unowned', artifact: null });
    expect(result.gap).toBeNull();
    expect(result.directoryCapture?.observedAt).toBe(at);
    const member = result.directoryCapture!.files[0];
    expect(member.name).toBe('comparison.json');
    expect(verifyReviewBytes(f.dataRoot, member.artifact).toString()).toBe('{"verified":true}');
    const manifest = JSON.parse(verifyReviewBytes(f.dataRoot, result.artifact!).toString());
    expect(manifest).toMatchObject({ head, observedAt: at, files: [member] });
    expect(reviewEvidenceProblem(f.dataRoot, [result], [result.id])).toBeNull();
    chmodSync(member.artifact.path, 0o600);
    writeFileSync(member.artifact.path, 'changed');
    expect(reviewEvidenceProblem(f.dataRoot, [result], [result.id])).toBe('required-input-altered:writer-evidence-1');
});

test.each(['foreign root', 'unowned provider', 'symlink', 'pre-existing digest'])('refuses %s', mode => {
    const f = fixture();
    if (mode === 'foreign root') f.input.locator = f.dataRoot;
    if (mode === 'unowned provider') f.input.producer = 'another-writer';
    if (mode === 'symlink') symlinkSync(resolve(f.locator, 'comparison.json'), resolve(f.locator, 'link'));
    if (mode === 'pre-existing digest') f.input.expectedSha256 = 'b'.repeat(64);
    expect(f.capture).toThrow();
});
