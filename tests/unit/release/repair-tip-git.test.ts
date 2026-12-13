import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { repairUpdates } from '../../../server/release/repair-tip';
import { AS_COMMITTED } from '../../../server/release/release-floor';
import type { command } from '../../../server/workers/process';

// Real Git objects and binary diffs, without contacting a provider or invoking any signing program.
// Signature-shaped headers here exercise local parsing only. GitHub verification is a separate requirement.
test('real Git accepts up to three wiki and map merges and refuses invalid ancestry, paths and modes', async () => {
    const cwd = mkdtempSync(join(tmpdir(), 'office-generated-'));
    const env = { PATH: process.env.PATH, HOME: cwd, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null' };
    const call = (args: string[], input = '') => execFileSync('git', args, { cwd, input, encoding: 'utf8', stdio: 'pipe', env: { ...env, ...AS_COMMITTED } });
    const git = (...args: string[]) => call(args).trim();
    let diffs = 0;
    const execute: typeof command = async (program, args, opts) => {
        if (program !== 'git' || opts?.cwd !== cwd || opts.readOnly !== true || opts.env !== AS_COMMITTED)
            throw Error('Unexpected read');
        if (args[0] === 'diff-tree') diffs++;
        return call(args);
    };
    const write = (file: string, value: string, mode = '100644') => {
        const blob = call(['hash-object', '-w', '--stdin'], value).trim();
        git('update-index', '--add', '--cacheinfo', mode, blob, file);
    };
    const bot = 'github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>';
    const stamp = ' 1797141215 +0000';
    const commit = (parents: string[], message: string) => {
        const merge = parents.length === 2;
        const headers = ['tree ' + git('write-tree'), ...parents.map(p => 'parent ' + p),
            'author ' + bot + stamp, 'committer ' + (merge ? 'GitHub <noreply@github.com>' : bot) + stamp];
        if (merge) headers.push('gpgsig -----BEGIN PGP SIGNATURE-----\n \n fixture\n -----END PGP SIGNATURE-----\n ');
        return call(['hash-object', '-t', 'commit', '-w', '--stdin'], headers.join('\n') + '\n\n' + message + '\n').trim();
    };
    const merge = (base: string, head: string, pr: number, branch: string, title: string) =>
        commit([base, head], 'Merge pull request #' + pr + ' from JFusco/' + branch + '\n\n' + title);
    const map = 'graphify-out/graph.json', title = 'chore(graph): refresh Office code map';
    const journal = 'wiki/journal/2026-12-01-pr-100-fix-ui-queue.md';
    try {
        git('init', '-q', '--object-format=sha1');
        write(map, 'before');
        write('src/main.tsx', 'before');
        const source = commit([], 'initial');
        write('src/main.tsx', 'repair');
        const head = commit([source], 'fix(ui): update queue');
        const root = merge(source, head, 100, 'codex/12-repair-012345abcdef', 'fix(ui): update queue');
        write(journal, 'journal');
        const wiki = commit([root], 'docs(wiki): reconcile merged PR #100 [skip release]');
        const first = merge(root, wiki, 101, 'bot/wiki-sync/100', 'docs(wiki): reconcile PR #100');
        git('read-tree', root);
        write(map, 'after');
        const graph = commit([root], title);
        write(journal, 'journal');
        const last = merge(first, graph, 102, 'bot/graphify-refresh', title);
        expect((await repairUpdates(execute, cwd, root, last))?.map(item => item.pr)).toEqual([101, 102]);
        write('wiki/journal/2026-12-01-pr-102-refresh-map.md', 'map journal');
        const mapJournal = commit([last], 'docs(wiki): reconcile merged PR #102 [skip release]');
        const third = merge(last, mapJournal, 103, 'bot/wiki-sync/102', 'docs(wiki): reconcile PR #102');
        expect((await repairUpdates(execute, cwd, root, third))?.map(item => item.pr)).toEqual([101, 102, 103]);
        write(map, 'another update');
        const fourth = merge(third, commit([third], title), 104, 'bot/graphify-refresh', title);
        const beforeFourth = diffs;
        expect(await repairUpdates(execute, cwd, root, fourth)).toBeUndefined();
        expect(diffs).toBe(beforeFourth);

        git('read-tree', root);
        write(map, 'after');
        // The reviewed candidate has the same tree as the repair merge and is outside the allowed main bases.
        const offMain = merge(root, commit([head], title), 102, 'bot/graphify-refresh', title);
        expect(await repairUpdates(execute, cwd, root, offMain)).toBeUndefined();

        git('read-tree', root);
        write(map, 'after', '100755');
        const executable = merge(root, commit([root], title), 102, 'bot/graphify-refresh', title);
        expect(await repairUpdates(execute, cwd, root, executable)).toBeUndefined();
        write(map, 'after');
        write('src/main.tsx', 'unauthorized');
        const altered = merge(root, commit([root], title), 102, 'bot/graphify-refresh', title);
        expect(await repairUpdates(execute, cwd, root, altered)).toBeUndefined();
        write(journal, 'journal');
        write('src/main.tsx', 'repair');
        const undo = commit([altered], 'docs(wiki): reconcile merged PR #100 [skip release]');
        const reverted = merge(altered, undo, 103, 'bot/wiki-sync/100', 'docs(wiki): reconcile PR #100');
        expect(git('rev-parse', last + '^{tree}')).toBe(git('rev-parse', reverted + '^{tree}'));
        expect(await repairUpdates(execute, cwd, root, reverted)).toBeUndefined();
    } finally { rmSync(cwd, { recursive: true, force: true }); }
});
