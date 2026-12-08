import { episodeRefs } from '../published-target/refs';
import { resolve } from 'node:path';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { UnsentDraftBinding } from '../../../../src/contracts/unsent-draft';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { originalGit, type Execute } from '../../publication/original-git';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { pullRequestObservation, remoteRefs } from '../../publication/marker-publication';
import { assertExistingPublication } from '../../publication/existing-publication';
import { readPublication } from '../../publication/read-command';
import { checkReleaseMarkers } from '../../publication/release-marker-check';

/** Verify the checkout, provider identity and original PR/issue link. */
export async function draftSnapshot(store: Store, job: TicketJob, input: UnsentDraftBinding, execute: Execute) {
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    await verifyRepairCandidate(store.project, job, execute);
    await assertIssueOwner(store, execute, job);
    const pr = await readPublication(store, execute, job, root, 'pull-request');
    await assertExistingPublication(store, execute, job, root, input.pr, job.branch, pr);
    const snapshot = pullRequestObservation(store, pr, job);
    if (pr.number !== input.pr || snapshot?.tips.target !== input.snapshot || snapshot.tips.published !== input.published)
        throw new Error('The pinned existing PR changed');
    return snapshot;
}

/** Prove both original parents and current refs before a recovered publication. */
export async function assertDraftFacts(store: Store, job: TicketJob, input: UnsentDraftBinding, execute: Execute) {
    if (job.publishedTargets?.length) {
        await episodeRefs(store,job,execute,input.head);
        return; // The ordinary publishCandidate marker check and its immutable ref guards still run on this head.
    }
    const snapshot = await draftSnapshot(store, job, input, execute);
    const read = originalGit(execute, job.worktree);
    const parents = (await read(['show', '-s', '--format=%P', input.head, '--'])).trim();
    const first = job.staleDraftRefresh?.integrated === input.head ? job.staleDraftRefresh.input.head : input.published;
    if (parents !== first + ' ' + input.target) throw new Error('The accepted two-parent base update changed');
    const live = await remoteRefs(execute, job, store.project.target);
    if (live.candidate !== input.published || live.target !== input.target) throw new Error('The approved live refs changed');
    const verdict = await checkReleaseMarkers({ store, execute, job, head: job.head, worktree: job.worktree,
        observed: snapshot.tips, prBaseSnapshot: true, live: async () => ({ published: live.candidate, target: live.target }) });
    if (verdict.kind !== 'unmarked' || !verdict.rebound) throw new Error('The candidate is not the unmarked stale-base merge covered by this recovery');
}
