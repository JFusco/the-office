import { expect, test } from 'vitest';
import { fetchMissingTips } from '../../../../server/delivery/publication/fetch-missing-tips';
import type { Execute } from '../../../../server/delivery/publication/original-git';

const TARGET = 'a'.repeat(40), PUBLISHED = 'b'.repeat(40), CWD = '/candidate';

/** A runner where `present` commits exist; a fetch adds its commit unless `fails`. */
function runner(present: string[], fails = false) {
    const have = new Set(present), calls: { args: string[]; options: any }[] = [];
    const execute = (async (program: string, args: string[], options: any = {}) => {
        calls.push({ args, options });
        if (program !== 'git') throw new Error(`unexpected ${program}`);
        if (args[0] === 'cat-file') { if (have.has(args[2].replace('^{commit}', ''))) return ''; throw new Error('missing'); }
        if (args[0] === 'fetch') { if (fails) throw new Error('fatal: could not read from remote repository'); have.add(args.at(-1)!); return ''; }
        throw new Error(`unexpected git ${args[0]}`);
    }) as Execute;
    return { execute, calls, fetches: () => calls.filter(call => call.args[0] === 'fetch') };
}

test('only a missing full-SHA tip is fetched, by its exact commit, read-only in the checkout, with no tags, FETCH_HEAD or maintenance', async () => {
    const r = runner([PUBLISHED]);
    await fetchMissingTips(r.execute, CWD, { target: TARGET, published: PUBLISHED });
    expect(r.fetches()).toEqual([{ args: ['fetch', '--quiet', '--no-tags', '--no-recurse-submodules', '--no-write-fetch-head', '--no-auto-maintenance', 'origin', TARGET], options: { cwd: CWD, timeout: 120000, readOnly: true } }]);
    // The presence check is the check's own read: original objects only, no lazy fetch.
    expect(r.calls[0].options).toMatchObject({ cwd: CWD, readOnly: true, env: { GIT_NO_LAZY_FETCH: '1', GIT_ALLOW_PROTOCOL: '' } });
    // Both missing: each once; the same tip twice: once.
    const both = runner([]);
    await fetchMissingTips(both.execute, CWD, { target: TARGET, published: PUBLISHED });
    expect(both.fetches().map(call => call.args.at(-1))).toEqual([TARGET, PUBLISHED]);
    const same = runner([]);
    await fetchMissingTips(same.execute, CWD, { target: TARGET, published: TARGET });
    expect(same.fetches()).toHaveLength(1);
});

test('nothing is fetched when both tips are present, absent or not a full SHA', async () => {
    for (const tips of [{ target: TARGET, published: PUBLISHED }, { target: '', published: '' }, { target: 'main', published: 'abc1234' }]) {
        const r = runner([TARGET, PUBLISHED]);
        await fetchMissingTips(r.execute, CWD, tips);
        expect(r.fetches(), JSON.stringify(tips)).toEqual([]);
    }
});

test('a failing fetch is swallowed, so the check decides on what the repository holds', async () => {
    const r = runner([], true);
    await expect(fetchMissingTips(r.execute, CWD, { target: TARGET, published: '' })).resolves.toBeUndefined();
    expect(r.fetches()).toHaveLength(1);
});
