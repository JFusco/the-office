import { dashboardBlock } from './dependency-bots/dashboard-identity';
import { closeIntakeEpisode } from '../../features/handoff/intake-disposition';
import type { FeatureBinding } from '../../../src/contracts/features';
import { captureLearning } from '../../knowledge/learning-events';
import { admissionBlocker } from './admission-blocker';
import { automaticLane } from './automatic-lane';
import type { DependencyStores } from '../pipeline/dependencies';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { Store } from '../../store/store';
import type { AssignedIssue, AssignmentReview, Coordination, PickupPolicy, Prerequisite } from '../../../src/shared';

export interface IntakeContext { store: Store; state: Coordination; pickup: PickupPolicy; dependencyStores: () => DependencyStores }
export interface Admission { assessmentHold?: AssignmentReview['assessmentHold']; status: 'ready' | 'owned' | 'held'; detail: string; owner: string }

export interface IntakeRequest { key: string; workRequested?: 'automatic' | 'manual'; prerequisites: Prerequisite[]; featureBinding?: FeatureBinding; issue?: AssignedIssue }

export function admit(context: IntakeContext, delivery: GitHubDelivery, input: IntakeRequest, now: Date): Admission {
    const { store, state } = context;
    const dashboard = dashboardBlock(store.project.repository, input.key, input.issue?.dashboardDisposition);
    if (dashboard) return { status: 'held', detail: dashboard, owner: '' };
    const blocker = admissionBlocker(context, input, now);
    if (blocker) return blocker;
    store.transaction(() => {
        delivery.enqueue(input.key, 0, input.workRequested === 'automatic' ? input.issue?.pickupStatus ?? context.pickup.status : undefined,
            { kind: input.workRequested === 'automatic' ? 'pickup' : 'manual', reference: `${input.workRequested}:${input.key}:${now.toISOString()}` },
            input.issue?.assignees ?? (input.issue?.assignee ? [input.issue.assignee] : undefined));
        const queued = state.jobs!.find(candidate => candidate.key === input.key && candidate.status !== 'cancelled')!;
        if (input.workRequested === 'automatic' && input.issue?.observedBacklogPromotion) queued.triageEffect = input.issue.observedBacklogPromotion;
        if (input.issue?.priority) queued.priority = input.issue.priority;
        if (input.prerequisites.length) queued.prerequisites = structuredClone(input.prerequisites);
        closeIntakeEpisode(store, input.key);
    });
    return { status: 'ready', detail: 'Harness intake: no owner, linked PR, hold or unmet prerequisite. Implementation queued for Alex.', owner: '' };
}

export const WAIT_STATUSES = new Set(['queued', 'working', 'blocked', 'interrupted', 'owned']);

/** Poll-time admission for cards in the pickup lane. Appends at most one row per real change. */
export function admitReadyCards(context: IntakeContext, delivery: GitHubDelivery, assigned: AssignedIssue[], now: Date): void {
    const { store, state, pickup } = context;
    if (!(state.triage?.enabled ?? pickup.enabled)) return;
    for (const issue of assigned.filter(issue => automaticLane(context, issue))) {
        const latest = state.listener.reviews.slice().reverse().find(review => review.key === issue.key);
        if (latest && WAIT_STATUSES.has(latest.status)) continue;
        if (state.jobs?.some(job => job.key === issue.key && job.status !== 'cancelled')) continue;
        if (latest?.prerequisiteError) continue;
        const prerequisites = latest?.prerequisites || [];
        const outcome = admit(context, delivery, { key: issue.key, workRequested: 'automatic', prerequisites, issue }, now);
        if (outcome.status !== 'ready' && latest?.status === outcome.status && latest.detail === outcome.detail) continue;
        const at = now.toISOString();
        const row: AssignmentReview = { id: crypto.randomUUID(), key: issue.key, summary: issue.summary, url: issue.url, queuedAt: at, startedAt: at, endedAt: at, status: outcome.status, assessmentHold: outcome.assessmentHold, detail: outcome.detail, owner: outcome.owner, workRequested: 'automatic', prerequisites, ...(latest ? { parentReviewId: latest.id } : {}) };
        state.listener.reviews.push(row);
        // Keep changes to prior decisions available to Harper, including a hold that cleared.
        if (outcome.status !== 'ready' || (latest && latest.status !== 'ready'))
            captureLearning(store, { kind: 'orchestration', id: issue.key }, row.key, 'admission', row.id, outcome, outcome.detail);
        store.emit('assignment-reviewed', `${issue.key}: ${outcome.status}. ${outcome.detail}`, 'pm', issue.key);
    }
}
