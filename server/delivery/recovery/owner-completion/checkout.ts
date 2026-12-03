import { readFileSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, resolve } from 'node:path';
import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { readUnpublishedCheckout } from '../../publication/unpublished-candidate';

type Candidate = { head: string; branch: string; worktree: string };

/** Check both directions of the linked-worktree registration, then read the branch, tip and changes together. */
export async function ownerCompletionCheckout(delivery: GitHubDelivery, job: TicketJob, candidate: Candidate, execute = delivery.execute) {
    const { store } = delivery, repo = store.project.repo;
    const publication = await readUnpublishedCheckout(store, execute, job, candidate);
    if (!publication.target) throw new Error('Missing remote target branch.');

    const git = (cwd: string, args: string[]) => execute('git', args, { cwd, readOnly: true, timeout: 30000 });
    const common = (await git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir'])).trimEnd();
    const admin = (await git(candidate.worktree, ['rev-parse', '--absolute-git-dir'])).trimEnd();
    const tree = realpathSync(candidate.worktree);
    if (!isAbsolute(common) || !isAbsolute(admin) || dirname(realpathSync(admin)) !== resolve(realpathSync(common), 'worktrees'))
        throw new Error('Candidate Git directory no longer belongs to the original repository worktree registry.');

    const registration = await git(repo, ['worktree', 'list', '--porcelain', '-z']);
    const ref = 'branch refs/heads/' + candidate.branch;
    const matches = registration.split('\0\0').map(record => record.split('\0')).filter(fields => fields.includes(ref));
    const entry = matches[0], location = entry?.find(field => field.startsWith('worktree '))?.slice(9);
    if (matches.length !== 1 || !location || !isAbsolute(location) || realpathSync(location) !== tree ||
        !entry.includes('HEAD ' + candidate.head) || entry.some(field => /^(locked|prunable)( |$)/.test(field)))
        throw new Error('Missing original linked-worktree registration at the recorded path, branch and base.');

    const status = await git(tree, ['--no-optional-locks', 'status', '--porcelain=v2', '-z', '--branch', '--untracked-files=all', '--ignore-submodules=none']);
    const rows = status.split('\0').filter(Boolean);
    const oid = '# branch.oid ' + candidate.head, branch = '# branch.head ' + candidate.branch;
    if (!rows.includes(oid) || !rows.includes(branch) || rows.some(row => row !== oid && row !== branch && !/^# branch\.(upstream|ab) /.test(row)))
        throw new Error('Candidate branch, commit or working tree contains unpublished changes.');

    // Git can store either absolute or relative pointers in a linked checkout.
    const dotGit = resolve(tree, '.git'), link = readFileSync(dotGit, 'utf8').trimEnd();
    const back = readFileSync(resolve(admin, 'gitdir'), 'utf8').trimEnd();
    if (!link.startsWith('gitdir: ') || realpathSync(resolve(tree, link.slice(8))) !== realpathSync(admin) ||
        realpathSync(resolve(admin, back)) !== dotGit)
        throw new Error('Candidate Git directory and original worktree registration disagree.');
    return publication;
}
