import { expect, test } from 'vitest';
import { checkWikiMerge, earlierChecker, workflowPath } from '../../../../server/knowledge/sharing/wiki-check';
import { repair } from './fixture';

test('the second parent and the exact authored edits are checked independently of green CI', async () => {
    const { merge, store, trees, execute } = repair(1);
    const check = () => checkWikiMerge(store.project.repo, merge, execute);
    expect(await check()).toMatchObject({ failure: undefined });
    expect(await checkWikiMerge(store.project.repo, { ...merge, first: merge.head }, execute)).toBeUndefined();
    const head = trees.get(merge.head)!;
    head.set('wiki/left.md', 'f'.repeat(40));
    expect(await check()).toMatchObject({ failure: 'local' });
    head.delete('wiki/connections.md');
    expect(await check()).toMatchObject({ failure: 'shared' });
    head.set(workflowPath, 'b'.repeat(40));
    expect(await check()).toBeUndefined();
});

test('overlapping authored changes and a different checker do not prove the method', async () => {
    const { merge, store, trees, execute } = repair(2);
    const check = () => checkWikiMerge(store.project.repo, merge, execute);
    trees.get(merge.first)!.set('wiki/right.md', 'd'.repeat(40));
    expect(await check()).toBeUndefined();
    trees.get(merge.first)!.delete('wiki/right.md');
    trees.get(merge.base)!.set('scripts/wiki/check.cjs', 'f'.repeat(40));
    expect(await check()).toBeUndefined();
    for (const sha of [merge.base, merge.head]) trees.get(sha)!.set('scripts/wiki/check.cjs', earlierChecker);
    expect(await check()).toMatchObject({ failure: undefined });
});

test.each(['', '120000 blob ' + 'a'.repeat(40) + '\twiki/link.md\0'])(
    'an empty or unsupported ancestor is inapplicable (%j)', async records => {
        const { merge, store, execute } = repair(3);
        await expect(checkWikiMerge(store.project.repo, merge, async (...args) => {
            if (args[1][2] !== 'ls-tree') return execute(...args);
            if (args[1].includes(merge.ancestor)) return records;
            throw Error('A later tree is unavailable');
        })).resolves.toBeUndefined();
    });
