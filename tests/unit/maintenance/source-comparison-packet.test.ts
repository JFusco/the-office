import { linkSync, readFileSync, readdirSync, renameSync, rmSync, statSync, symlinkSync, truncateSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { writeComparisonPacket } from '../../../server/maintenance/source-comparison-packet';
import { savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { sha } from '../../../server/store/readback-evidence';
import { qualifySourceReview } from '../../../server/workers/source-review-boundary';
import { createSourceReviewFixture } from '../workers/source-review-fixture';

const limit = 32 * 1024 * 1024;
function fixture() {
    const f = createSourceReviewFixture(3);
    const packet = savedSourceEvidence(f.store, f.run)!;
    const read = () => savedSourceEvidence(f.store, f.run);
    const bind = (sha256: string) => { f.run.sourceComparison!.sha256 = sha256; };
    const root = f.options.artifactsRoot;
    const path = f.input.path;
    const qualify = () => qualifySourceReview(f.store, f.decision, f.options, f.task(), f.decision.expectedSchema);
    const middle = packet.issues[1].comparison.scopes[0];
    // Force a UTF-8 code point across the old single-file boundary, in the middle of an issue.
    middle.observed = 'boundary';
    const prefix = JSON.stringify(packet).split('boundary')[0];
    middle.observed = 'x'.repeat(limit - Buffer.byteLength(prefix) - 1) + 'ü-end';
    const write = () => {
        rmSync(path);
        const result = writeComparisonPacket(root, packet);
        expect(result.path).toBe(path);
        bind(result.sha256);
        return JSON.parse(readFileSync(path, 'utf8'));
    };
    return { ...f, root, path, bind, read, qualify, packet, write };
}

test('the former single-file proof fails over 32 MiB, but a bounded set qualifies with every passage and issue in order', () => {
    const f = fixture();
    try {
        const original = JSON.stringify(f.packet);
        expect(Buffer.byteLength(original)).toBeGreaterThan(limit);
        writeFileSync(f.path, original);
        f.bind(sha(original));
        expect(f.read).toThrow(/cannot be verified/);

        const index = f.write();
        expect(index).toMatchObject({ version: 2, officeRun: f.run.id, issueCount: 3, sha256: sha(original) });
        expect(index.parts).toHaveLength(2);
        expect(index.parts[0].bytes).toBe(limit - 1);
        expect(index.parts[1].offset).toBe(limit - 1);
        expect(readFileSync(join(f.root, index.parts[1].file), 'utf8').startsWith('ü-end')).toBe(true);
        for (const path of [f.path, ...index.parts.map(({ file }: { file: string }) => join(f.root, file))]) {
            expect(statSync(path).size).toBeLessThanOrEqual(limit);
            expect(statSync(path).mode & 0o777).toBe(0o600);
        }
        expect(sha(JSON.stringify(f.read()))).toBe(sha(original));
        expect(f.qualify).not.toThrow();

        const last = join(f.root, index.parts[1].file);
        writeFileSync(last, 'changed');
        expect(f.qualify).toThrow(/cannot be verified/);
        rmSync(last);
        expect(f.read).toThrow();
    } finally { f.close(); }
});

test('rejects unbound, incomplete, reordered, duplicated or foreign manifests even with individually intact parts', () => {
    const f = fixture();
    try {
        const index = f.write();
        const [first, last] = index.parts;
        writeFileSync(f.path, JSON.stringify(index) + '\n');
        expect(f.read).toThrow(/cannot be verified/);
        for (const change of [
            { parts: [first] }, { parts: [last, first] }, { parts: [first, first] },
            { parts: [{ ...first, file: '../other' }, last] }, { parts: [{ ...first, offset: 1 }, last] },
            { parts: [{ ...first, bytes: limit + 1 }, last] }, { parts: [first, { ...last, sha256: sha('another part') }] },
            { officeRun: 'other' }, { bytes: index.bytes + 1 }, { bytes: 4 * limit + 1 },
            { sha256: sha('different complete packet') }, { issueCount: index.issueCount - 1 },
        ]) {
            const text = JSON.stringify({ ...index, ...change });
            writeFileSync(f.path, text);
            f.bind(sha(text));
            expect(f.read).toThrow();
        }
    } finally { f.close(); }
});

test('private parts are exclusive, single-link, unsymlinked and bounded on disk', () => {
    const f = fixture();
    try {
        const original = readdirSync(f.root);
        expect(() => writeComparisonPacket(f.root, f.packet)).toThrow(/already exists/);
        expect(readdirSync(f.root)).toEqual(original);
        const index = f.write();
        const first = join(f.root, index.parts[0].file);
        const other = join(f.root, 'elsewhere');
        linkSync(first, other);
        expect(f.read).toThrow();
        rmSync(first);
        symlinkSync(other, first);
        expect(f.read).toThrow();
        rmSync(first);
        renameSync(other, first);
        truncateSync(first, limit + 1);
        expect(f.read).toThrow(/cannot be verified/);
        rmSync(f.path);
        const files = readdirSync(f.root);
        expect(() => writeComparisonPacket(f.root, f.packet)).toThrow(/EEXIST/);
        expect(readdirSync(f.root)).toEqual(files);
        expect(statSync(first).size).toBe(limit + 1);
    } finally { f.close(); }
});

test('a small comparison stays byte-for-byte v1 and cannot be rebound to a different run', () => {
    const f = createSourceReviewFixture();
    try {
        const packet = savedSourceEvidence(f.store, f.run)!;
        const path = f.input.path;
        rmSync(path);
        const saved = writeComparisonPacket(f.options.artifactsRoot, packet);
        expect(readFileSync(path, 'utf8')).toBe(JSON.stringify(packet));
        expect(saved.sha256).toBe(sha(JSON.stringify(packet)));
        const text = JSON.stringify({ ...packet, officeRun: 'another' });
        writeFileSync(path, text);
        f.run.sourceComparison!.sha256 = sha(text);
        expect(() => savedSourceEvidence(f.store, f.run)).toThrow(/another Office run/);
    } finally { f.close(); }
});
