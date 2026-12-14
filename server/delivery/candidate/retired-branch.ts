import type { TicketJob } from '../../../src/shared';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import { repositoryOf } from './create-candidate';
import { remoteRefs } from '../publication/marker-publication';

/** No merge receipt at retirement. Only positive ancestry of the live target releases a local branch. */
export async function retiredBranchMerged(store: Store, execute: typeof command, job: TicketJob, local: string) {
    const { repo, repository, target } = store.project;
    const git = (args: string[]) => execute('git', args, { cwd: repo, readOnly: true, timeout: 60000 });
    if (repositoryOf(await git(['remote', 'get-url', 'origin'])) !== repository.toLowerCase())
        throw Error('Candidate repository changed before retirement');
    const refs = await remoteRefs(execute, { branch: job.branch, head: local, worktree: repo }, target);
    if (!refs.target || refs.candidate) throw Error('Retirement requires an unpublished branch and a verified target');
    // The object may not have been fetched locally. A failed proof keeps the branch for recovery.
    try {
        await git(['merge-base', '--is-ancestor', local, refs.target]);
        return true;
    } catch { return false; }
}
