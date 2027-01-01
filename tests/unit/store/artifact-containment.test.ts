import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { parse, relative, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { containedFile } from '../../../server/store/artifact-containment';

test('only existing descendants count, including directories and relative paths', () => {
    const parent = mkdtempSync(resolve(tmpdir(), 'office-containment-'));
    try {
        const root = resolve(parent, 'run'), directory = resolve(root, 'nested');
        const file = resolve(directory, 'report.json'), sibling = resolve(parent, 'run-other');
        mkdirSync(directory, { recursive: true });
        writeFileSync(file, '{}');
        mkdirSync(sibling);

        expect(containedFile(directory, root)).toBe(true);
        expect(containedFile(file, root)).toBe(true);
        expect(containedFile(relative(process.cwd(), file), root)).toBe(true);
        expect(containedFile(root, root)).toBe(false);
        expect(containedFile(sibling, root)).toBe(false);
        expect(containedFile('', root)).toBe(false);
        expect(containedFile(resolve(root, 'missing'), root)).toBe(false);
        expect(containedFile(file, resolve(parent, 'missing'))).toBe(false);
        // Preserve the existing separator comparison for a filesystem root.
        expect(containedFile(file, parse(root).root)).toBe(false);
    } finally { rmSync(parent, { recursive: true, force: true }); }
});

test('both the root and the candidate are resolved before comparison', () => {
    const parent = mkdtempSync(resolve(tmpdir(), 'office-containment-'));
    try {
        const root = resolve(parent, 'run'), alias = resolve(parent, 'alias');
        mkdirSync(root);
        symlinkSync(root, alias, 'dir');
        const file = resolve(root, 'checks.txt'), outside = resolve(parent, 'outside.txt');
        writeFileSync(file, 'checks');
        writeFileSync(outside, 'outside');
        symlinkSync(file, resolve(root, 'inside'));
        symlinkSync(outside, resolve(root, 'outside'));
        symlinkSync(resolve(root, 'missing'), resolve(root, 'broken'));

        expect(containedFile(file, alias)).toBe(true);
        expect(containedFile(resolve(alias, 'inside'), root)).toBe(true);
        expect(containedFile(resolve(root, 'outside'), root)).toBe(false);
        expect(containedFile(resolve(root, 'broken'), root)).toBe(false);
    } finally { rmSync(parent, { recursive: true, force: true }); }
});
