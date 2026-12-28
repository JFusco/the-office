import { createRequire } from 'node:module';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { expect, test } from 'vitest';

const { reconcile } = createRequire(import.meta.url)('../../../scripts/wiki/on-merge-sync.cjs');

test('replay leaves withdrawn entries absent and still journals other changes and repositories', () => {
    const root = mkdtempSync(join(tmpdir(), 'journal-replay-'));
    const replay = (repository: string, number: number) => reconcile({
        repository, number, url: `https://github.com/${repository}/pull/${number}`,
        title: 'Change the service', mergedAt: '2026-12-18', changedPaths: ['server/index.ts'], commits: [],
    }, root);
    try {
        expect(replay('JFusco/the-office', 621)).toEqual([]);
        expect(replay('jfusco/the-office', 2198)).toEqual([]);
        expect(replay('jfusco/the-office', 2298)).toEqual([]);
        expect(readdirSync(root)).toEqual([]);
        expect(replay('other/the-office', 621)).toHaveLength(1);
        expect(replay('JFusco/the-office', 2206)).toHaveLength(1);
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});
