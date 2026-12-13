import { expect, test } from 'vitest';
import { repairHistory } from '../../../server/release/repair-history';
import { repairTip, repairUpdates } from '../../../server/release/repair-tip';
import type { command } from '../../../server/workers/process';
import { mapChange, repairTipFixture, wikiChange } from './repair-tip-fixture';

test('accepts an exact readable merge, then its journal, parallel graph and graph journal in first-parent order', async () => {
    const { execute, repo, merge, add, plan } = repairTipFixture();
    const first = add(merge, 101, 100);
    const second = add(first.merge, 102, undefined, { base: merge });
    const last = add(second.merge, 103, 102);
    expect(await repairUpdates(execute, repo, merge, merge)).toEqual([]);
    expect(await repairUpdates(execute, repo, merge, first.merge)).toEqual([first]);
    expect(await repairUpdates(execute, repo, merge, second.merge)).toEqual([first, second]);
    expect(await repairUpdates(execute, repo, merge, last.merge)).toEqual([first, second, last]);
    await expect(repairHistory(execute, plan, plan.source)).rejects.toThrow('observed main head');
    await expect(repairHistory(execute, { ...plan, observedMain: first.merge }, plan.source)).rejects.toThrow('observed main head');
    expect(await repairHistory(execute, { ...plan, observedMain: last.merge }, plan.source)).toBe('ready');
    // A generated tip is never itself the reviewed target, even after proving the path.
    await expect(repairHistory(execute, { ...plan, merge: last.merge }, plan.source)).rejects.toThrow();
});

test('refuses an unreadable or ambiguous identity, shallow history, and altered or missing Git objects', async () => {
    const { execute, repo, merge, add, commits } = repairTipFixture();
    const first = add(merge, 101, 100);
    expect(await repairTip(execute, repo, merge, 'main')).toBe(false);
    expect(await repairTip(execute, repo, merge, 'a'.repeat(40))).toBe(false);
    expect(await repairTip(async () => 'true', repo, merge, merge)).toBe(false);
    expect(await repairTip(async () => { throw Error('missing'); }, repo, merge, merge)).toBe(false);
    expect(await repairTip(execute, repo, merge, first.head)).toBe(false);
    commits.set(first.head, commits.get(first.head)! + 'changed');
    expect(await repairTip(execute, repo, merge, first.merge)).toBe(false);
    commits.delete(first.head);
    expect(await repairUpdates(execute, repo, merge, first.merge)).toBeUndefined();
});

test('only canonical generated merges from a single bot commit on a known main base can advance', async () => {
    const foreign = 'Other <other@example.org>';
    for (const patch of [
        { branch: 'codex/12-update' }, { branch: 'bot/wiki-maintenance' }, { branch: 'bot/graphify-refresh/other' },
        { title: 'manual changes' }, { message: 'chore(graph): refresh Office code map\n\nmanual' },
        { author: foreign }, { committer: foreign }, { signer: foreign }, { unsigned: true },
        { extra: 'c'.repeat(40) }, { base: 'd'.repeat(40) },
    ]) {
        const { execute, repo, merge, add } = repairTipFixture();
        expect(await repairTip(execute, repo, merge, add(merge, 101, undefined, patch).merge)).toBe(false);
    }
});

test('rejects non-generated paths, hidden modes, repeated records, truncation, or a merge that changed the staged delta', async () => {
    for (const diff of ['', mapChange + mapChange, mapChange.slice(0, -1),
        mapChange.replace('graphify-out/graph.html', 'server/index.ts'),
        mapChange.replace('graphify-out/graph.html', 'graphify-out/untracked.json'),
        mapChange.replace('100644 100644', '100644 100755'),
        mapChange.replace('100644 100644', '100644 120000'),
        mapChange.replace('100644 100644', '160000 100644'),
        mapChange.replace(' M\0', ' D\0'), wikiChange(100)]) {
        const { execute, repo, merge, add } = repairTipFixture();
        expect(await repairTip(execute, repo, merge, add(merge, 101, undefined, { diff }).merge)).toBe(false);
    }
    const { execute, repo, merge, add } = repairTipFixture();
    const changed = add(merge, 101, undefined, { applied: mapChange.replace('b'.repeat(40), 'c'.repeat(40)) });
    expect(await repairTip(execute, repo, merge, changed.merge)).toBe(false);
});

test('a later revert cannot conceal an intermediate runtime change', async () => {
    const { execute, repo, merge, add } = repairTipFixture();
    const runtime = ':100644 100644 ' + 'a'.repeat(40) + ' ' + 'b'.repeat(40) + ' M\0src/main.tsx\0';
    const first = add(merge, 101, undefined, { diff: mapChange + runtime });
    const undo = ':100644 100644 ' + 'b'.repeat(40) + ' ' + 'a'.repeat(40) + ' M\0src/main.tsx\0';
    const second = add(first.merge, 102, 101, { diff: wikiChange(101) + undo });
    expect(await repairTip(execute, repo, merge, second.merge)).toBe(false);
});

test('journal targets must have landed by the bot base and may be reconciled only once', async () => {
    const { execute, repo, merge, add } = repairTipFixture();
    const accept = (tip: string) => repairTip(execute, repo, merge, tip);
    expect(await accept(add(merge, 101, 99).merge)).toBe(false);
    expect(await accept(add(merge, 101, 100, { diff: wikiChange(99) }).merge)).toBe(false);
    expect(await accept(add(merge, 101, 100, { diff: wikiChange(100).replace('wiki/connections.md', 'wiki/office.md') }).merge)).toBe(false);
    const graph = add(merge, 101);
    expect(await accept(add(graph.merge, 102, 101, { base: merge }).merge)).toBe(false);
    const wiki = add(graph.merge, 102, 100);
    expect(await accept(add(wiki.merge, 103, 100).merge)).toBe(false);
    expect(await accept(add(wiki.merge, 103, 102).merge)).toBe(false);
    expect(await accept(add(wiki.merge, 103).merge)).toBe(false);
    const third = add(wiki.merge, 103, 101);
    expect(await accept(third.merge)).toBe(true);
    expect(await accept(add(third.merge, 104).merge)).toBe(false);
});

test('a moving remote-tracking reference fails the final controller check', async () => {
    const { execute, merge, plan, add } = repairTipFixture();
    const tip = add(merge, 101);
    let reads = 0;
    const racing: typeof command = async (program, args, options) =>
        args[2] === 'refs/remotes/origin/main^{commit}' && ++reads > 1 ? merge : execute(program, args, options);
    await expect(repairHistory(racing, { ...plan, observedMain: tip.merge }, plan.source)).rejects.toThrow('observed main');
    expect(reads).toBe(2);
});
