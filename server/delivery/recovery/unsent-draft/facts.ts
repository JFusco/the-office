import { episodeRefs } from '../published-target/refs';
import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { UnsentDraftBinding } from '../../../../src/contracts/unsent-draft';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { originalGit, type Execute } from '../../publication/original-git';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { priorMove, assertFieldSettled } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';
import { pullRequestObservation, remoteRefs } from '../../publication/marker-publication';
import { assertExistingPublication } from '../../publication/existing-publication';
import { readPublication } from '../../publication/read-command';
import { checkReleaseMarkers } from '../../publication/release-marker-check';

/** The original Block or return receipt remains bound even after the admitted final issue move. */
export function draftLaneReceipt(store: Store, job: TicketJob, returned: boolean) {
    const card = job.stoppedCard, route = card?.route;
    if (!card || !route || card.humanMoved || card.repository !== store.project.repository ||
        (returned ? card.phase !== 'released' : card.phase !== 'commented' || priorMove(store, job, card, true)))
        throw new Error('The stopped card or its original return changed');
    const option = returned ? route.source : route.block;
    const move = priorMove(store, job, card, returned);
    const receipt = move?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    if (move?.status !== 'verified' || !move.dispatchedAt || move.operation !== 'github-project-status' ||
        move.work.projectId !== store.project.id || move.work.id !== job.id || move.work.kind !== 'delivery' ||
        move.attemptId !== job.id || move.target !== route.project + ':' + route.item ||
        !isDeepStrictEqual(move.payload, { project: route.project, item: route.item, field: route.field, option }) ||
        receipt?.item !== route.item || receipt.option !== option || !receipt.revision)
        throw new Error('A verified original lane receipt is required');
    return { route, option, revision: receipt.revision };
}

/** The board may have gone out of and back into the original lane between Office polls. */
export async function assertDraftLane(store: Store, job: TicketJob, execute: Execute, returned: boolean, ownId = ''): Promise<void> {
    const { route, option, revision } = draftLaneReceipt(store, job, returned);
    assertFieldSettled(store, route, ownId);
    const live = await statusRevision(store, execute, route.item, route.field);
    if (live.option !== option || live.revision !== revision) throw new Error('A person changed the stopped issue card');
}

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
