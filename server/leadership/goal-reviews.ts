import { z } from 'zod';
import { isDeepStrictEqual } from 'node:util';
import type { DailyGoalUpdate, GoalEvidenceRef, ProjectGoal } from '../../src/shared';
import type { Store } from '../store/store';
import { queueGoalNotice } from './queue-goal-notice';
import { currentCitations, NOT_CURRENT, PROVIDER_ERROR } from './current-citations';
export const EvidenceRefSchema = z.object({ projectId: z.string().max(80), kind: z.enum(['ticket', 'job', 'issue', 'pr', 'maintenance', 'blocker']), id: z.string().max(200), version: z.string().max(100), head: z.string().max(100) }).strict();
export const GoalEvidenceRequestSchema = z.object({ projectId: z.string().min(1).max(80), goals: z.array(z.object({ goalId: z.string().min(1).max(200), expectedUpdatedAt: z.string().min(1).max(100) }).strict()).min(1).max(12), inputFingerprint: z.string().regex(/^[a-f0-9]{64}$/), questions: z.array(z.string().trim().min(1).max(500)).min(1).max(6) }).strict();
export const DailyResultSchema = z.object({ evidenceRequests: z.array(GoalEvidenceRequestSchema).max(12).optional(), summary: z.string().min(1).max(12000), updates: z.array(z.object({ projectId: z.string(), goalId: z.string(), expectedUpdatedAt: z.string(), progress: z.string().max(2000), blockers: z.array(z.string().max(500)).max(10), evidence: z.array(EvidenceRefSchema).max(20), linkedWork: z.array(EvidenceRefSchema).max(20), rationale: z.string().min(1).max(4000), status: z.enum(['idea', 'planned', 'active', 'blocked', 'done']).nullable() }).strict()).max(200), unmapped: z.array(z.string().max(500)).max(200) }).strict();
export const FreshDailyResultSchema = DailyResultSchema.extend({ summary: z.string().min(1).max(1500), updates: z.array(DailyResultSchema.shape.updates.element.extend({ progress: z.string().max(350), blockers: z.array(z.string().max(220)).max(3) })).max(200), evidenceRequests: z.array(GoalEvidenceRequestSchema).max(12) });
/**
 * What a provider's pull request observation says about a goal: work has started, and nothing more. It is not
 * delivery acceptance, so it supports a verdict without deciding it. `workEvidence` returns this same object
 * for every such observation, which is how `statusAllowed` tells an observation from accepted or unaccepted work.
 */
const PR_OBSERVED: Readonly<{ started: boolean; accepted: boolean }> = Object.freeze({ started: true, accepted: false });
/** A cited provider observation is a full UTC timestamp, at most this long before the provider's latest read. */
const TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/, CITED_WITHIN_MS = 6 * 60 * 60 * 1000;
type DeliveryJob = NonNullable<NonNullable<Store['state']['coordination']>['jobs']>[number];
/** A delivery is accepted once its closeout passed with every receipt verified. */
const jobAccepted = (job: DeliveryJob) => job.status === 'completed' && job.stage === 'closeout' && job.steps.some(step => step.stage === 'closeout' && step.result.outcome === 'passed' && step.result.receipts.length > 0 && step.result.receipts.every(receipt => receipt.verified && !receipt.uncertain));

export function workEvidence(store: Store, ref: GoalEvidenceRef): {
    started: boolean;
    accepted: boolean;
} | null {
    if (ref.projectId !== store.project.id)
        return null;
    const job = store.state.coordination?.jobs?.find(job => job.id === ref.id || job.key === ref.id || ref.kind === 'pr' && String(job.pr) === ref.id);
    if (job && ['job', 'issue', 'pr', 'blocker'].includes(ref.kind)) {
        if (ref.version === job.updatedAt && ref.head === (job.mergeCommit || job.head))
            return { started: !!job.steps.length, accepted: jobAccepted(job) };
        if (ref.kind !== 'pr') return null;
    }
    if (ref.kind === 'ticket' || ref.kind === 'blocker') {
        const ticket = store.state.tickets.find(ticket => ticket.key === ref.id);
        if (ticket && ref.version === ticket.updated && ref.head === ticket.commit)
            return { started: ticket.pilot, accepted: ticket.stage === 'complete' && ticket.results['staging-qa']?.outcome === 'passed' };
    }
    if (ref.kind === 'maintenance') {
        const run = store.state.maintenance?.runs.find(run => run.id === ref.id);
        if (run && ref.version === (run.endedAt || run.startedAt) && !ref.head)
            return { started: !!run.startedAt, accepted: run.status === 'completed' && !run.stage.startsWith('skipped:') && run.steps.length > 0 && run.steps.every(step => step.result.outcome === 'passed' && step.result.receipts.every(receipt => receipt.verified && !receipt.uncertain)) };
    }
    if (ref.kind === 'pr') {
        const provider = store.project.provider === 'github' ? store.state.github : store.state.azure;
        // The reference is current while the provider still shows this pull request at the cited head. The provider is
        // observed again every minute or so, so the cited time need not be the latest observation: it has to be a
        // full UTC timestamp no later than it and no more than a few hours before it, the span of one review.
        const cited = TIMESTAMP.test(ref.version) ? Date.parse(ref.version) : NaN, latest = Date.parse(provider?.observedAt || '');
        if (!provider || provider.error || !Number.isFinite(cited) || !Number.isFinite(latest) || cited > latest || latest - cited > CITED_WITHIN_MS) return null;
        const pr = store.project.provider === 'github' ? store.state.github?.prs.find(pr => String(pr.number) === ref.id) : store.state.azure.prs.find(pr => String(pr.id) === ref.id);
        const head = pr && ('head' in pr ? pr.head : pr.commit);
        // A pull request the Office is delivering cannot be set aside as an observation while that delivery is not
        // accepted: cited this way it is unaccepted work. A provider observation itself never reports acceptance.
        if (pr && head && ref.head === head) return job && !jobAccepted(job) ? { started: true, accepted: false } : PR_OBSERVED;
    }
    return null;
}
function statusAllowed(goal: ProjectGoal, update: DailyGoalUpdate, evidence: {
    started: boolean;
    accepted: boolean;
}[]): boolean {
    const next = update.status || goal.status;
    if (next === goal.status)
        return true;
    if (goal.status === 'idea' || goal.status === 'done')
        return false;
    if (next === 'done') {
        // Done rests on accepted work: at least one cited item that is work, and every such item accepted.
        // A pull request observation beside it neither supplies that nor vetoes it.
        const work = evidence.filter(item => item !== PR_OBSERVED);
        return ['active', 'blocked'].includes(goal.status) && work.length > 0 && work.every(item => item.accepted) && update.blockers.length === 0;
    }
    if (next === 'blocked')
        return ['planned', 'active'].includes(goal.status) && update.blockers.length > 0;
    if (next === 'active')
        return ['planned', 'blocked'].includes(goal.status) && update.blockers.length === 0 && evidence.some(item => item.started);
    return goal.status === 'blocked' && next === 'planned' && update.blockers.length === 0;
}
/** A previously linked item is resolved when it is accepted work, or a pull request observation cited again and still current. */
const resolved = (fact: ReturnType<typeof workEvidence>) => fact === PR_OBSERVED || !!fact?.accepted;
function savedApplication(store: Store, reviewId: string, goalId: string) {
    const row = store.db.prepare('SELECT body FROM goal_review_applications WHERE review_id=? AND project_id=? AND goal_id=?').get(reviewId, store.project.id, goalId) as { body: string } | undefined;
    return row && JSON.parse(row.body);
}

/** An earlier verdict covers only the exact goal it left, with every citation still current. */
export function hasCurrentGoalReview(store: Store, goal: ProjectGoal, fingerprint: string) {
    const progress = goal.progress;
    if (!fingerprint || goal.mapping !== 'mapped' || goal.projectId !== store.project.id || !progress?.lastReviewId ||
        !progress.note?.trim() || !progress.evidence?.length || !Array.isArray(progress.linkedWork)) return false;
    const saved = savedApplication(store, progress.lastReviewId, goal.id);
    if (saved?.reviewFingerprint !== fingerprint || saved.dropped?.length || !isDeepStrictEqual(saved.after, goal)) return false;
    const facts = [...progress.evidence, ...progress.linkedWork].map(ref => ref.id && ref.version ? workEvidence(store, ref) : null);
    return facts.every(fact => fact?.started) && (goal.status !== 'done' || facts.some(fact => fact?.accepted));
}

/** Local goal + application receipt commit together; central acknowledgement follows. */
export function applyGoalReview(store: Store, reviewId: string, update: DailyGoalUpdate, reviewFingerprint = '') {
    return store.transaction(() => {
        const previous = savedApplication(store, reviewId, update.goalId);
        if (previous)
            return previous;
        const goal = store.state.goals?.find(goal => goal.id === update.goalId);
        if (!goal || update.projectId !== store.project.id || goal.projectId !== store.project.id || goal.mapping !== 'mapped')
            throw new Error('Goal has no unambiguous canonical project mapping');
        if (goal.updatedAt !== update.expectedUpdatedAt)
            throw new Error('Goal was edited after collection; a fresh assessment is required');
        const references = [...update.evidence, ...update.linkedWork];
        // Only this project's pull request observations may be left out (`current-citations.ts`), and never one an
        // unaccepted Office delivery owns: that is the delivery's own work, which vetoes done.
        const provider = store.project.provider === 'github' ? store.state.github : store.state.azure;
        const cited = currentCitations(
            update,
            ref => workEvidence(store, ref),
            ref => ref.kind === 'pr' && ref.projectId === store.project.id &&
                !store.state.coordination?.jobs?.some(job => String(job.pr) === ref.id && !jobAccepted(job)) && (provider?.error ? PROVIDER_ERROR : NOT_CURRENT),
        );
        if (goal.status === 'blocked' && update.status && update.status !== 'blocked' && goal.progress &&
            !goal.progress.linkedWork.every(old => references.some(ref =>
                ref.projectId === old.projectId && ref.kind === old.kind && ref.id === old.id && resolved(workEvidence(store, ref)))))
            throw new Error('Previously recorded blockers lack positive resolution evidence');
        if (!statusAllowed(goal, update, cited.facts))
            throw new Error('Proposed status lacks scope acceptance, started work or blocker evidence');
        const before = structuredClone(goal), at = store.clock.now().toISOString();
        // A review that leaves the goal blocked can remove a stale PR from linked work. A later review only
        // needs to resolve the links saved here when it moves the goal out of blocked.
        goal.progress = { note: update.progress, blockers: update.blockers, evidence: cited.evidence, linkedWork: cited.linkedWork, lastReviewId: reviewId, reviewedAt: at };
        if (update.status && update.status !== goal.status) {
            goal.status = update.status;
            goal.requestId = `review:${reviewId}`;
        }
        goal.updatedAt = new Date(Math.max(Date.parse(at), Date.parse(goal.updatedAt) + 1)).toISOString();
        queueGoalNotice(store, before.status, goal, 'Avery');
        const application = { reviewId, projectId: store.project.id, goalId: goal.id, at, proposal: update, before, after: structuredClone(goal), ...(reviewFingerprint ? { reviewFingerprint } : {}), ...(cited.dropped.length ? { dropped: cited.dropped } : {}) };
        store.db.prepare('INSERT INTO goal_review_applications VALUES(?,?,?,?,?)').run(reviewId, store.project.id, goal.id, at, JSON.stringify(application));
        store.emit('goal-review-applied', `Avery updated progress for ${goal.title}.${cited.dropped.length ? ' A pull request citation that was no longer current was left out.' : ''}`, 'cto');
        return application;
    });
}
export function goalHistory(store: Store, goalId = '', limit = 50, before = '') {
    if (!Number.isInteger(limit) || limit < 1 || limit > 100)
        throw new Error('History limit must be between 1 and 100');
    let cursor = ['', '', ''];
    if (before) {
        try {
            cursor = JSON.parse(Buffer.from(before, 'base64url').toString());
        }
        catch {
            throw new Error('Invalid history cursor');
        }
        if (!Array.isArray(cursor) || cursor.length !== 3 || cursor.some(value => typeof value !== 'string'))
            throw new Error('Invalid history cursor');
    }
    return (store.db.prepare("SELECT body FROM goal_review_applications WHERE project_id=? AND (?='' OR goal_id=?) AND (?='' OR (at,review_id,goal_id)<(?,?,?)) ORDER BY at DESC,review_id DESC,goal_id DESC LIMIT ?").all(store.project.id, goalId, goalId, before, ...cursor, limit) as {
        body: string;
    }[]).map(row => { const value = JSON.parse(row.body); return { ...value, cursor: Buffer.from(JSON.stringify([value.at, value.reviewId, value.goalId])).toString('base64url') }; });
}
