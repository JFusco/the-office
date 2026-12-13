import { createHash } from 'node:crypto';
import { AS_COMMITTED } from '../../../server/release/release-floor';
import type { command } from '../../../server/workers/process';
import { history, repair } from './repair-fixture';

const bot = 'github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>';
const hub = 'GitHub <noreply@github.com>';
const actor = 'Merger <example@example.org>';
const signature = '\ngpgsig -----BEGIN PGP SIGNATURE-----\n \n fixture\n -----END PGP SIGNATURE-----\n ';
const graph = 'chore(graph): refresh Office code map';
const committedAt = Date.parse('2026-12-13T05:53:35Z');
const diff = (path: string, add = false) =>
    ':' + (add ? '000000' : '100644') + ' 100644 ' + (add ? '0' : 'a').repeat(40) + ' ' + 'b'.repeat(40) + (add ? ' A' : ' M') + '\0' + path + '\0';
export const mapChange = diff('graphify-out/graph.json') + diff('graphify-out/graph.html');
export const wikiChange = (target: number) => diff('scripts/wiki/graph/data/graph.json') + diff('wiki/connections.md') +
    diff('wiki/journal/2026-12-13-pr-' + target + '-fix-ui-queue.md', true);

interface Change {
    base?: string; branch?: string; title?: string; message?: string; author?: string; committer?: string;
    signer?: string; unsigned?: boolean; extra?: string; diff?: string; applied?: string; committedAt?: number;
}

/** Recreate the signed-merge header shape, including GitHub's final blank continuation. No signing program runs. */
export function repairTipFixture(root = {
    source: repair.source, head: repair.head, tree: repair.tree, paths: repair.paths,
    pr: 100, branch: 'codex/12-repair-012345abcdef',
}) {
    const commits = new Map<string, string>(), changes = new Map<string, string>();
    const date = (time: number) => ' ' + time / 1_000 + ' +0000';
    const save = (parents: string[], message: string, author: string, committer: string, signed: boolean, tree?: string, time = committedAt) => {
        tree ??= createHash('sha1').update(parents.join(' ') + message).digest('hex');
        const raw = ['tree ' + tree, ...parents.map(p => 'parent ' + p), 'author ' + author + date(committedAt),
            'committer ' + committer + date(time) + (signed ? signature : ''), '', message].join('\n');
        const id = createHash('sha1').update('commit ' + Buffer.byteLength(raw) + '\0' + raw).digest('hex');
        commits.set(id, raw);
        return id;
    };
    const { source, head, tree, paths, pr, branch } = root;
    const merge = save([source, head], 'Merge pull request #' + pr + ' from JFusco/' + branch + '\n\nfix(ui): update queue',
        actor, hub, true, tree);
    const observed = { tip: merge };
    const add = (parent: string, pr: number, journal?: number, options: Change = {}) => {
        const base = options.base ?? parent;
        const branch = options.branch ?? (journal ? 'bot/wiki-sync/' + journal : 'bot/graphify-refresh');
        const title = options.title ?? (journal ? 'docs(wiki): reconcile PR #' + journal : graph);
        const message = options.message ?? (journal ? 'docs(wiki): reconcile merged PR #' + journal + ' [skip release]' : graph);
        const time = options.committedAt ?? committedAt;
        const head = save(options.extra ? [base, options.extra] : [base], message + '\n',
            options.author ?? bot, options.committer ?? bot, false, undefined, time);
        const next = save([parent, head], 'Merge pull request #' + pr + ' from JFusco/' + branch + '\n\n' + title,
            actor, options.signer ?? hub, !options.unsigned);
        const delta = options.diff ?? (journal ? wikiChange(journal) : mapChange);
        changes.set(base + head, delta);
        changes.set(parent + next, options.applied ?? delta);
        observed.tip = next;
        return { head, merge: next, branch, pr, committedAt: time };
    };
    const fallback = history();
    const execute: typeof command = async (program, args, options) => {
        if (program !== 'git' || !options?.readOnly || options.env !== AS_COMMITTED || options.cwd !== repair.repo)
            throw Error('Unbound Git call');
        if (args[0] === 'cat-file' && args[1] === 'commit') return commits.get(args[2]) ?? '';
        if (args[0] === 'show') {
            if (args.at(-1) === merge) return [merge, tree, source, head].join(' ');
            if (args.at(-1) === head) return [head, tree, source].join(' ');
        }
        if (args[0] === 'rev-parse' && args[2] === 'refs/remotes/origin/main^{commit}') return observed.tip;
        if (args[0] === 'diff-tree') {
            if (args.at(-2) === source && args.at(-1) === merge) return paths.map(path => diff(path)).join('');
            return changes.get(args.at(-2)! + args.at(-1)!) ?? '';
        }
        return fallback(program, args, options);
    };
    return { merge, add, commits, execute, observed, plan: { ...repair, source, head, tree, paths, merge }, repo: repair.repo };
}
