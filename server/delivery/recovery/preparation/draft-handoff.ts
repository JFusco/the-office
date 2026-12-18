import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { harnessDelivers } from '../../harness/scope';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { DRAFT_COMMENT_REFUSAL, protectedOriginalClaim } from '../../publication/link-draft-issue';
import { publishedStep } from '../../publication/published-step';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { reviewStopReceipts } from '../technical-review/stopped-card';

export type HandoffOwner = { project: string; key: string; complete: boolean; fresh: boolean; ownership?: { status: string } };

/** An owner already visible at admission must not spend the only automatic read-back. */
export const clearHandoffOwner = (store: Store, key: string, view?: HandoffOwner) =>
    !!view?.complete && view.fresh && view.project === store.project.id && view.key === key && view.ownership?.status === 'clear';

/** Only the original harness publication can put older claims in context. Never authorizes a comment. */
export function draftHandoff(store: Store, job: TicketJob) {
    const card = job.stoppedCard;
    if (job.stage !== 'draft' || job.status !== 'blocked' || job.stop?.kind !== 'unclassified' ||
        job.detail !== 'Error: ' + DRAFT_COMMENT_REFUSAL || card?.reason !== job.detail || card.phase !== 'commented' ||
        card.stage !== 'draft' || card.stop !== stoppedAt(job) ||
        !harnessDelivers(store, job) || job.existingPR || !job.pr || job.prUrl !== 'https://github.com/' + store.project.repository + '/pull/' + job.pr ||
        job.repairCycle || job.prMetadataRepair || job.mergeAttempt || job.mergeIntentId || job.mergeCommit || job.prerequisites?.length ||
        !stoppedCardEligible(store, job) || store.state.draining || job.boardUpdates?.some(b => b.status !== 'verified' || b.readBack) ||
        job.steps.some(s => hasUncertainEffects(s.stage, s.result)) || unsettledFor(store, job, unsettledEffects(store))) return;
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    const drafts = job.steps.filter(s => s.stage === 'draft');
    if (!drafts.length || drafts.at(-1) !== job.steps.at(-1) || drafts.at(-1)!.result.commit !== job.head ||
        drafts.some(s => !publishedStep(job, s, s.result.commit))) return;
    const first = drafts[0].result.commit;
    const key = 'pr-create:' + first;
    const intent = store.getEffect(`harness:${job.id}:${key}`);
    const receipt = intent?.receipt as { number?: number; url?: string } | undefined;
    if (!intent || intent.status !== 'verified' || intent.operation !== 'github-pr-create' || !intent.dispatchedAt ||
        intent.authorization !== 'office-harness' || !isDeepStrictEqual(intent.work, work) || intent.attemptId !== job.id ||
        !isDeepStrictEqual(intent.expectedState, { key }) || intent.target !== store.project.repository + ':' + job.branch ||
        !isDeepStrictEqual(intent.payload, { head: first, branch: job.branch, base: store.project.target }) ||
        receipt?.number !== job.pr || receipt.url !== job.prUrl) return;

    const prefix = `harness:${job.id}:draft-link-comment:`;
    if (store.db.prepare('SELECT 1 FROM effects WHERE substr(id,1,?)=?').get(prefix.length, prefix)) return;
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    const rows = store.db.prepare('SELECT id, status, body FROM work_claims WHERE work_key=?').all(workKey(work)) as { id:string; status:string; body:string }[];
    const published = [...new Set(drafts.map(step => step.result.commit))];
    const covered = new Set<string>();
    let gap = false;
    for (const row of rows) {
        const claim: WorkClaim = JSON.parse(row.body);
        if (claim.stage !== 'draft') continue;
        if (row.id !== claim.id || row.status !== 'completed' || claim.status !== 'completed' || claim.lane !== 'delivery' ||
            !isDeepStrictEqual(claim.work, work) || !(Date.parse(claim.endedAt) >= Date.parse(claim.claimedAt))) return;
        const heads = published.filter(head => protectedOriginalClaim(store, { ...job, head }, root, claim));
        for (const head of heads) covered.add(head);
        if (heads.includes(job.head)) continue;
        // A claim that ended before this PR existed cannot identify its first comment.
        const earlier = Date.parse(claim.endedAt) < Date.parse(intent.createdAt) &&
            !store.db.prepare("SELECT 1 FROM attempts WHERE stage='publication-read' AND session=?").get(claim.id);
        if (!heads.length && !earlier) return;
        gap = true;
    }
    if (!gap || published.some(head => !covered.has(head))) return;
    try {
        const stop = reviewStopReceipts(store, job);
        if (stop) return { id: 'draft-handoff:' + job.id + ':' + card.id, episode: card.id, stop };
    } catch { return; }
}
