import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { command } from '../workers/process';
import { readReleaseFloor, AS_COMMITTED } from './release-floor';
import type { RepairBinding } from './repair-binding';

/** Allow one reviewed commit on the exact running base and its two-parent merge. Compare the entire tree. */
export async function repairHistory(execute: typeof command, plan: RepairBinding, running: string) {
    const { source, merge, head, tree, repo, paths } = plan;
    const git = (...args: string[]) => execute('git', args, { cwd: repo, env: AS_COMMITTED, timeout: 30_000, readOnly: true });
    const floor = await readReleaseFloor(execute, repo, merge);
    if (!floor.holds) throw Error(floor.reason);
    const url = (await git('remote', 'get-url', 'origin')).trim();
    if (!['https://github.com/', 'git@github.com:'].some(prefix => url === prefix + OFFICE_REPOSITORY + '.git' || url === prefix + OFFICE_REPOSITORY))
        throw Error('Unexpected repair repository');
    const record = async (sha: string) => (await git('show', '-s', '--no-show-signature', '--format=%H %T %P', sha)).trim();
    if (await record(merge) !== [merge, tree, source, head].join(' ') || await record(head) !== [head, tree, source].join(' '))
        throw Error('Repair history includes a changed tree or additional work');
    const diff = await git('diff-tree', '-r', '--no-commit-id', '--no-renames', '--no-ext-diff', '--no-textconv', '--raw', '--no-abbrev', '-z', source, merge);
    const fields = diff.split('\0');
    if (fields.pop() !== '' || fields.length !== paths.length * 2 || paths.some((file, i) => {
        const mode = fields[i * 2];
        return !/^:(?:000000|100644) 100644 [a-f0-9]{40} [a-f0-9]{40} [AM]$/.test(mode) || file !== fields[i * 2 + 1];
    })) throw Error('Repair diff is incomplete or contains unapproved paths or modes');
    if (running !== source) {
        const contains = await readReleaseFloor(execute, repo, running, merge);
        if (contains.holds) return 'included';
        throw Error('The service no longer runs the approved base');
    }
    if ((await git('rev-parse', '--verify', 'refs/remotes/origin/main^{commit}')).trim() !== merge)
        throw Error('The repair is not the observed main head');
    return 'ready';
}
