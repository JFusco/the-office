import { expect, test } from 'vitest';
import { repairHistory } from '../../../server/release/repair-history';
import { FROM, PIN } from './deploy-world';
import { history, rawDiff, repair } from './repair-fixture';

test('only a single reviewed parent with the same tree and complete history can go forward', async () => {
    expect(await repairHistory(history(), repair, FROM)).toBe('ready');
    expect(await repairHistory(history(), repair, PIN)).toBe('included');
    const changes: Record<string, string>[] = [{ 'rev-parse': 'true' }, { 'rev-list': 'missing' }, { remote: 'https://github.com/another/repository' },
        { show: 'unexpected parent' }, { 'diff-tree': rawDiff.slice(0, -1) }, { 'diff-tree': rawDiff + rawDiff },
        { 'diff-tree': rawDiff.replace('100644 100644', '100644 120000') },
        { 'diff-tree': rawDiff.replace(repair.paths[0], 'server/store/effects.ts') }];
    for (const input of changes)
        await expect(repairHistory(history(input), repair, FROM)).rejects.toThrow();
    await expect(repairHistory(history(), { ...repair, tree: PIN }, FROM)).rejects.toThrow('changed tree');
});
