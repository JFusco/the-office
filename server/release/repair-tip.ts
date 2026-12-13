import { createHash } from 'node:crypto';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { command } from '../workers/process';
import { AS_COMMITTED } from './release-floor';

export type RepairUpdate = { pr: number; branch: string; head: string; merge: string; committedAt: number };
type Git = (...args: string[]) => Promise<string>;
const owner = OFFICE_REPOSITORY.split('/')[0];
const bot = 'github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>';
const graph = 'chore(graph): refresh Office code map';
const maps = new Set(['graph.json', 'graph.html', 'GRAPH_REPORT.md', '.graphify_analysis.json',
    '.graphify_labels.json', '.graphify_labels.json.sig'].map(name => 'graphify-out/' + name));
const sha = (s: string) => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s) && s !== '0'.repeat(40);

function check(ok: unknown): asserts ok {
    if (!ok) throw Error('Unproved generated update');
}

/** Read raw objects without configured pretty formats, notes, mailmaps, replacements or signature programs. */
async function commit(git: Git, id: string) {
    check(sha(id));
    const raw = await git('cat-file', 'commit', id);
    const split = raw.indexOf('\n\n');
    check(split > 0 && raw.length <= 16384 &&
        createHash('sha1').update('commit ' + Buffer.byteLength(raw) + '\0' + raw).digest('hex') === id);
    const headers = raw.slice(0, split).split(/\n(?! )/);
    check(/^tree [0-9a-f]{40}$/.test(headers.shift()!));
    const parents: string[] = [];
    while (headers[0]?.startsWith('parent ')) parents.push(headers.shift()!.slice(7));
    check(parents.every(sha) && new Set(parents).size === parents.length);
    const [author, committer, signature] = headers;
    const identity = (field: string, role: string) => {
        const match = /^([^\n]+) (\d+) [+-]\d{4}$/.exec(field.slice(role.length + 1));
        check(field.startsWith(role + ' ') && match);
        return { name: match[1], time: Number(match[2]) * 1_000 };
    };
    check(headers.length === 2 || headers.length === 3 && signature.startsWith('gpgsig -----BEGIN PGP SIGNATURE-----\n ') &&
        signature.replace(/\n $/, '').endsWith('\n -----END PGP SIGNATURE-----'));
    const committed = identity(committer, 'committer');
    return { parents, author: identity(author, 'author').name, committer: committed.name, committedAt: committed.time, signed: !!signature,
        message: raw.slice(split + 2).replace(/\n$/, '') };
}

/** The observer separately checks the matching GitHub PR, actor and workflow. Local metadata alone cannot prove who merged. */
async function pull(git: Git, merge: string) {
    const row = await commit(git, merge);
    const match = /^Merge pull request #([1-9]\d*) from ([^/]+)\/([^\n ]+)\n\n([^\n]+)$/.exec(row.message);
    check(row.parents.length === 2 && row.signed && row.committer === 'GitHub <noreply@github.com>' &&
        match && match[2] === owner && Number.isSafeInteger(Number(match[1])));
    const [parent, head] = row.parents;
    return { parent, title: match[4], update: { pr: Number(match[1]), branch: match[3], head, merge } };
}

async function delta(git: Git, from: string, to: string) {
    return git('diff-tree', '-r', '--no-commit-id', '--no-renames', '--no-ext-diff', '--no-textconv',
        '--ignore-submodules=none', '--raw', '--no-abbrev', '-z', from, to);
}

/** Match the whole applied delta, including both blob IDs. Even a subsequently reverted runtime change fails. */
function generated(raw: string, journal?: number) {
    const fields = raw.split('\0');
    check(fields.pop() === '' && fields.length > 0 && fields.length <= 2 * maps.size && fields.length % 2 === 0);
    const seen = new Set<string>();
    let added = false;
    for (let i = 0; i < fields.length; i += 2) {
        const path = fields[i + 1];
        const change = /^:(100644|000000) 100644 ([a-f0-9]{40}) ([a-f0-9]{40}) ([AM])$/.exec(fields[i]);
        check(change && sha(change[3]) && !seen.has(path));
        seen.add(path);
        if (change[4] === 'A') {
            const match = /^wiki\/journal\/\d{4}-\d\d-\d\d-pr-([1-9]\d*)-[a-z0-9-]+\.md$/.exec(path);
            check(change[1] === '000000' && change[2] === '0'.repeat(40) && journal && match && match[1] === String(journal) && !added);
            added = true;
        } else {
            check(change[1] === '100644' && sha(change[2]) && change[2] !== change[3] &&
                (journal ? path === 'wiki/connections.md' || path === 'scripts/wiki/graph/data/graph.json' : maps.has(path)));
        }
    }
    check(journal ? added : seen.has('graphify-out/graph.json'));
}

/** At most one map refresh and one journal each for the repair and refresh. A concurrent map
 * can be based on the repair before its journal merged, provided its exact delta lands unchanged. */
export async function repairUpdates(execute: typeof command, repo: string, merge: string, observed: string): Promise<RepairUpdate[] | undefined> {
    const git: Git = (...args) => execute('git', args, { cwd: repo, env: AS_COMMITTED, timeout: 30000, readOnly: true });
    try {
        check(sha(merge) && sha(observed) && (await git('rev-parse', '--is-shallow-repository')).trim() === 'false' &&
            (await git('rev-parse', '--verify', merge + '^{commit}')).trim() === merge);
        if (observed === merge) return [];
        const root = await pull(git, merge);
        check(/^codex\/[1-9]\d*-[a-z0-9-]+$/.test(root.update.branch));
        const chain: Awaited<ReturnType<typeof pull>>[] = [];
        for (let tip = observed; tip !== merge;) {
            check(chain.length < 3);
            const item = await pull(git, tip);
            chain.unshift(item);
            tip = item.parent;
        }
        const bases = new Map([[merge, 0]]), targets = new Map([[root.update.pr, 0]]);
        const numbers = new Set([root.update.pr]), branches = new Set<string>();
        const updates: RepairUpdate[] = [];
        for (const { parent, title, update } of chain) {
            const { pr, branch, head } = update;
            check(pr > root.update.pr && !numbers.has(pr) && !branches.has(branch));
            const child = await commit(git, head), [base] = child.parents;
            const position = bases.get(base);
            check(child.parents.length === 1 && position !== undefined && child.author === bot && child.committer === bot);
            const journal = /^bot\/wiki-sync\/([1-9]\d*)$/.exec(branch);
            if (journal) {
                const target = Number(journal[1]), since = targets.get(target);
                check(since !== undefined && position >= since && pr > target && title === 'docs(wiki): reconcile PR #' + target &&
                    child.message === 'docs(wiki): reconcile merged PR #' + target + ' [skip release]');
            } else {
                check(branch === 'bot/graphify-refresh' && title === graph && child.message === graph);
                targets.set(pr, bases.size);
            }
            const diff = await delta(git, base, head);
            generated(diff, journal ? Number(journal[1]) : undefined);
            check(diff === await delta(git, parent, update.merge));
            bases.set(update.merge, bases.size);
            numbers.add(pr);
            branches.add(branch);
            updates.push({ ...update, committedAt: child.committedAt });
        }
        return updates;
    } catch { return undefined; }
}

export async function repairTip(execute: typeof command, repo: string, merge: string, observed: string): Promise<boolean> {
    return !!await repairUpdates(execute, repo, merge, observed);
}
