import type { UnsentDraftBinding } from '../../../../src/contracts/unsent-draft';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { originalGit, type Execute } from '../../publication/original-git';
import { remoteRefs } from '../../publication/marker-publication';
import { draftSnapshot } from '../unsent-draft/facts';

export async function checkRefreshRefs(store: Store, job: TicketJob, input: UnsentDraftBinding,
    previousTarget: string, execute: Execute, integrated?: string) {
    const inspected = integrated ? { ...job, head: integrated } : job;
    await draftSnapshot(store, inspected, input, execute);
    const git = originalGit(execute, job.worktree);
    const parents = async (head: string) => (await git(['show', '-s', '--format=%P', head, '--'])).trim();
    if (await parents(input.head) !== input.published + ' ' + previousTarget || previousTarget === input.target)
        throw new Error('The retained merge and strictly advanced target are required');
    if (integrated && await parents(integrated) !== input.head + ' ' + input.target)
        throw new Error('The refreshed merge must join the retained candidate and the authorized target');
    // The new target need not exist in the old worktree at admission. Compare immutable commits at the provider.
    const comparison = JSON.parse(await execute('gh', ['api', 'repos/' + store.project.repository + '/compare/' +
        previousTarget + '...' + input.target, '--jq', '{base:.base_commit.sha,common:.merge_base_commit.sha,status}'],
        { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
    if (comparison.base !== previousTarget || comparison.common !== previousTarget || comparison.status !== 'ahead')
        throw new Error('The target advance is unverified');
    const refs = await remoteRefs(execute, job, store.project.target);
    if (refs.candidate !== input.published || refs.target !== input.target)
        throw new Error('The published branch or authorized target moved');
}
