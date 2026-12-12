import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { measureFile, recoveryFile, sha256 } from '../../../server/release/restore-files';

test('a bounded archive prefix spans chunks, preserves duplicate record IDs and rejects torn lines', () => {
    const root = mkdtempSync(resolve(tmpdir(), 'restore-file-'));
    try {
        const path = resolve(root, 'month.jsonl'), text = JSON.stringify({ id: 12, summary: 'a'.repeat(300000) }) + '\n{"id":12}\n';
        writeFileSync(path, text);
        expect(measureFile(path, true)).toEqual({ bytes: text.length, sha256: sha256(text), records: 2, idsSha256: sha256('12\n12\n') });
        expect(() => measureFile(path, true, text.length - 1)).toThrow();
        expect(() => recoveryFile(root, '../month.jsonl')).toThrow();
        expect(() => recoveryFile(root, path)).toThrow();
        writeFileSync(path, '{}\n');
        expect(() => measureFile(path, true)).toThrow();
    } finally { rmSync(root, { recursive: true, force: true }); }
});
