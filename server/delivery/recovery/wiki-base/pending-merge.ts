import { realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { inspectionOverrides } from '../../closeout/covered-alert/inspection-env';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

type Wiki = NonNullable<HarnessRequest['wikiBase']>;

/** Compare the staged merge without writing the index. No repository scripts run in the Office process. */
export async function pendingWikiMerge(delivery: GitHubDelivery, job: TicketJob, wiki: Wiki, tree: string) {
    const { project } = delivery.store;
    const { local, target } = wiki.selection;
    const run = (cwd: string, ...args: string[]) => delivery.execute('git', args, {
        cwd, readOnly: true, timeout: 15000, envRemove: inspectionOverrides(),
        env: { GIT_OPTIONAL_LOCKS: '0', GIT_NO_REPLACE_OBJECTS: '1', GIT_ALLOW_PROTOCOL: '' },
    });
    const read = (...args: string[]) => run(job.worktree, ...args);
    const root = realpathSync(job.worktree);
    const trees = (await run(project.repo, 'worktree', 'list', '--porcelain', '-z')).split('\0\0');
    if (realpathSync(project.repo) === root || !trees.some(row => row ===
        ['worktree ' + root, 'HEAD ' + local, 'branch refs/heads/' + job.branch].join('\0')))
        throw Error('The pending merge must belong to the original isolated branch');
    const origin = (await read('remote','get-url','origin')).trim().replace(/\.git$/,'');
    const file = resolve(root, (await read('rev-parse','--git-path','MERGE_HEAD')).trim());
    const merge = readBoundedBytesNoFollowSync(file, 41);
    if (!['https://github.com/' + project.repository, 'git@github.com:' + project.repository].includes(origin) ||
        !('bytes' in merge) || merge.bytes.toString() !== target + '\n' ||
        (await read('rev-parse','--verify','refs/office/salvage/' + job.id + '/' + wiki.selection.worker)).trim() !== local ||
        await read('diff','--cached','--raw','--no-ext-diff','--ignore-submodules=none',tree,'--'))
        throw Error('The pending merge target, repository, preserved head or staged tree changed');
    const entries = (await read('ls-files','-v','-z')).split('\0');
    if (entries.pop() !== '' || !entries.length || entries.some(line => !line.startsWith('H ')))
        throw Error('The pending merge must have a complete, visible index');
    const status = (await read('status','--porcelain=v2','--branch','--untracked-files=all','--ignore-submodules=none')).trimEnd().split('\n');
    const changes = status.filter(line => !line.startsWith('# '));
    if (!status.includes('# branch.oid ' + local) || !status.includes('# branch.head ' + job.branch) ||
        !changes.length || changes.some(line => !line.startsWith('1 M. N... 100644 100644 100644 ')))
        throw Error('The pending merge has extra changes or no longer matches the original checkout');
}
