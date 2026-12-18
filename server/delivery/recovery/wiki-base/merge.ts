import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { inspectionOverrides } from '../../closeout/covered-alert/inspection-env';

type Selection = NonNullable<HarnessRequest['wikiBase']>['selection'];
const sha = /^[a-f0-9]{40}$/;
const graph = 'scripts/wiki/graph/data/graph.json';
const journal = /^wiki\/journal\/[a-zA-Z0-9_-]+\.md$/;

/** Compare the full old and new trees. No renames, mode changes, submodules or hidden paths. */
function wikiOnly(raw: string) {
    const parts = raw.split('\0');
    if (parts.pop() !== '' || !parts.length || parts.length % 2) return false;
    let hasJournal = false;
    for (let i = 0; i < parts.length; i += 2) {
        const file = parts[i + 1];
        if (!/^:100644 100644 [0-9a-f]{40} [0-9a-f]{40} M$/.test(parts[i])) return false;
        if (journal.test(file)) hasJournal = true;
        else if (file !== graph) return false;
    }
    return hasJournal;
}

/** The worker may not have fetched the target. Fetch it only into disposable storage, never the checkout. */
export async function wikiMergeTree(delivery: GitHubDelivery, job: TicketJob, {published, local, target, graphBlob}: Selection,
    mechanical?: {tree: string; graphBlob: string}) {
    const { execute, store: {project} } = delivery;
    const env = { GIT_OPTIONAL_LOCKS:'0', GIT_NO_REPLACE_OBJECTS:'1', GIT_TERMINAL_PROMPT:'0' };
    const envRemove = inspectionOverrides();
    const origin = (await execute('git', ['remote','get-url','origin'], {cwd:job.worktree,readOnly:true,env,envRemove})).trim();
    if (![published,local,target,graphBlob].every(s => sha.test(s)) || /^0+$/.test(graphBlob) ||
        !['https://github.com/' + project.repository, 'git@github.com:' + project.repository].includes(origin.replace(/\.git$/, '')))
        throw Error('The published repository or selected heads are invalid');
    const cwd = await mkdtemp(join(tmpdir(), 'office-wiki-'));
    const run = (...args:string[]) => execute('git',args,{cwd,env,envRemove,readOnly:true,timeout:60000});
    try {
        await run('init','--bare','--quiet','--template=');
        await run('fetch','--no-tags','--quiet','--no-recurse-submodules',job.worktree,'HEAD');
        await run('fetch','--no-tags','--quiet','--no-recurse-submodules',origin,'refs/heads/' + project.target);
        if ((await run('rev-parse','FETCH_HEAD')).trim() !== target ||
            (await run('rev-parse','--is-shallow-repository')).trim() !== 'false') throw Error('Incomplete or changed wiki target');
        const old = (await run('show','-s','--format=%P',local)).trim().split(' ');
        const next = (await run('show','-s','--format=%P',target)).trim().split(' ');
        const parent = old[1];
        if (old.length !== 2 || old[0] !== published || !sha.test(parent) || next.length !== 2 || next[0] !== parent ||
            !sha.test(next[1]) || next[1] === parent || (await run('merge-base','--all',local,target)).trim() !== parent)
            throw Error('The saved conflict merge and direct wiki merge must share the exact previous target');
        const delta = await run('diff-tree','--no-commit-id','-r','--raw','--no-abbrev','--no-renames','-z',parent,target);
        if (!wikiOnly(delta)) throw Error('The target changed outside existing wiki journals and their generated graph');
        const tree = (await run('merge-tree','--write-tree',local,target)).trim();
        if (!sha.test(tree)) throw Error('A single clean wiki integration tree is required');
        // Only the operator has run the native generator. Its approved blob need not exist in this
        // temporary repository. Compute the exact tree by replacing that one entry in the bare index.
        const entry = await run('ls-tree','-z',tree,'--',graph);
        const oldBlob = /^100644 blob ([a-f0-9]{40})\t/.exec(entry)?.[1];
        if (!oldBlob || entry !== `100644 blob ${oldBlob}\t${graph}\0` || oldBlob === graphBlob)
            throw Error('Expected an existing regular graph file and a distinct approved graph blob');
        if (mechanical && (mechanical.tree !== tree || mechanical.graphBlob !== oldBlob))
            throw Error('Only the exact clean merge and its unmodified graph can supersede the original selection');
        await run('read-tree',tree);
        await run('update-index','--cacheinfo',`100644,${graphBlob},${graph}`);
        const approved = (await run('write-tree','--missing-ok')).trim();
        if (!sha.test(approved) || await run('diff-tree','-r','--raw','--no-abbrev','--no-renames','-z',tree,approved)
            !== `:100644 100644 ${oldBlob} ${graphBlob} M\0${graph}\0`)
            throw Error('The approved tree must change only the generated wiki graph');
        return approved;
    } finally { await rm(cwd,{recursive:true,force:true}); }
}
