import { digest } from '../../store/readback-evidence';
import type { command } from '../../workers/process';

/** Reviewed Git blob identities of the shared Wiki integrity workflow and its checker.
 * Both workflow templates run the same check on a pull request. The checker calls build-graph --check. */
export const workflowPath = '.github/workflows/wiki-check.yml';
export const workflowTemplates = [
    '101b2852a3d4032196e330721731f8c8b4f8e537',
    '0071f01502a6534cf7899d9c404075c051788409',
];
export const checks = {
    'scripts/wiki/check.cjs': '6824a0dadc6c6925ef852e118f1ad05f965085db',
    'scripts/wiki/build-graph.cjs': '0d866356f7b1677161e5f8a1232c5d806b6ee7d8',
};
// The earlier checker omits the unrelated viewer routing.js requirement. Both demand a fresh graph.
export const earlierChecker = '0709606d5624dd4f0b1b484498ef6512902efedc';
const outputs = ['wiki/connections.md', 'scripts/wiki/graph/data/graph.json'];
const commit = /^[a-f0-9]{40}$/;
const markdown = (path: string) => path.startsWith('wiki/') && path.endsWith('.md') && !outputs.includes(path);
type Tree = Map<string, string>;

function tree(records: string): Tree | undefined {
    const entries = new Map<string, string>();
    if (!records) return entries;
    if (!records.endsWith('\0')) throw Error('Incomplete tree');
    for (const line of records.slice(0, -1).split('\0')) {
        const match = /^100(?:644|755) blob ([a-f0-9]{40})\t([^\n\r\t]+)$/.exec(line);
        if (!match || entries.has(match[2])) return;
        entries.set(match[2], match[1]);
    }
    return entries;
}

export interface WikiMerge { head: string; first: string; base: string; ancestor: string }
type Failure = 'local' | 'shared';

/** Inspect immutable Git metadata only. Never check out the candidate or execute its scripts.
 * The run already passed on a PR whose base is the second parent, so its merge tree is this tree. */
export async function checkWikiMerge(cwd: string, input: WikiMerge, execute: typeof command) {
    const { head, first, base, ancestor } = input;
    if (![head, first, base, ancestor].every(sha => commit.test(sha)) ||
        new Set([head, first, base, ancestor]).size !== 4) return;
    const git = (...args: string[]) => execute('git', ['--no-optional-locks', '--no-replace-objects', ...args],
        { cwd, env: { GIT_NO_LAZY_FETCH: '1' }, timeout: 10000, readOnly: true });
    if ((await git('show', '-s', '--format=%P', '--no-show-signature', head)).trim() !== first + ' ' + base ||
        (await git('merge-base', '--all', first, base)).trim() !== ancestor) return;
    const load = async (sha: string) => tree(await git('ls-tree', '-r', '-z', '--full-tree', sha, '--',
        'wiki', outputs[1], workflowPath, ...Object.keys(checks)));
    const trees: Tree[] = [];
    for (const sha of [ancestor, first, base, head]) {
        const entries = await load(sha);
        if (!entries?.size) return;
        trees.push(entries);
    }
    const [original, left, right, merged] = trees;
    const template = merged.get(workflowPath);
    if (!template || !workflowTemplates.includes(template) || right.get(workflowPath) !== template ||
        !Object.entries(checks).every(([path, blob]) => merged.get(path) === right.get(path) &&
            (merged.get(path) === blob || path === 'scripts/wiki/check.cjs' && merged.get(path) === earlierChecker))) return;
    if (!outputs.every(path => [original, left, right].every(side => side.has(path)) &&
        new Set([original.get(path), left.get(path), right.get(path)]).size === 3)) return;
    const paths = [...new Set([original, left, right, merged].flatMap(side => [...side.keys()].filter(markdown)))].sort();
    const changes = (side: Tree) => paths.filter(path => original.get(path) !== side.get(path));
    const a = changes(left), b = changes(right);
    if (!a.length || !b.length || a.some(path => b.includes(path)) ||
        !a.some(path => left.has(path)) || !b.some(path => right.has(path))) return;
    // Independent content, not independent report IDs. Replays and copies of the same inputs count once.
    const fingerprint = (side: Tree) => digest(changes(side).map(path => [path, original.get(path), side.get(path)]));
    const change = digest([fingerprint(left), fingerprint(right)].sort());
    const failed = (failure: Failure, reason: string) => ({ change, failure, reason });
    if (!outputs.every(path => merged.has(path)))
        return failed('shared', 'The pinned integrity check passed a tree missing a required generated file.');
    if (!paths.every(path => merged.get(path) === (a.includes(path) ? left : right).get(path)))
        return failed('local', 'The repaired tree did not preserve both authored edits.');
    if (!outputs.every(path => merged.get(path) !== left.get(path) && merged.get(path) !== right.get(path))) return;
    return { change, failure: undefined, reason: 'Both authored edits survived and the regenerated files passed the pinned integrity check.' };
}
