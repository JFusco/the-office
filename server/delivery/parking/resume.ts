import { metadataReturnEffectIds } from './metadata-recheck-cards';
import { protectedAlertOriginal } from '../closeout/covered-alert/protect-original';
import { harnessDelivers } from '../harness/scope';
import { assertRefusalBinding } from './refusal-binding';
import { matchingOwner } from '../intake/admitted-assignees';
import { holdReason } from '../../office/project-holds';
import { dependencyEligibility, type DependencyStores } from '../pipeline/dependencies';
import { hasUncertainEffects } from '../pipeline/github-delivery';
import { verifyOwnedIssueStatus } from '../intake/open-job-owner';
import type { Execute } from '../board/project-graphql';
import type { Store } from '../../store/store';
import type { AssignedIssue, TicketJob } from '../../../src/shared';

/** A parked card moved back to the pickup lane resumes the same job at its retained stage. */
export function resumeParked(store: Store, jobs: TicketJob[], assigned: AssignedIssue[], pickup: { enabled: boolean; status: string }, stores: DependencyStores, now: Date): string[] {
    const resumed: string[] = [], pickupStatus = pickup.status;
    if (!pickup.enabled) return resumed;
    for (const job of jobs) {
        const parked = job.parked, technical = parked?.technicalReview;
        if (!parked || parked.refusalStep !== undefined || protectedAlertOriginal(store,job) || job.status !== 'blocked' || (!parked.published && !technical?.supersededAt)) continue;
        if (parked.metadata && [...metadataReturnEffectIds(store, job, parked)].some(id => {
            const effect = store.getEffect(id);
            return !!effect?.dispatchedAt && effect.status !== 'verified';
        })) continue;
        const lane = assigned.find(issue => issue.key === job.key)?.pickupStatus;
        if (lane !== pickupStatus || holdReason(store.project, job.key) || job.steps.some(step => hasUncertainEffects(step.stage, step.result)) || dependencyEligibility(job.prerequisites || [], stores, now))
            continue;
        if (technical && (technical.head !== job.head || parked.published && technical.pickup !== pickupStatus)) continue;
        // A review start at the parked stage answers this park return once: keyed to the technical attempt, or to the park's own time.
        if (technical || parked.stage === 'review' || parked.stage === 'lead-pr')
            job.technicalReviewResume = { attempt: technical?.attempt ?? parked.at, head: job.head, pickup: pickupStatus, stage: parked.stage === 'lead-pr' ? 'lead-pr' : 'review' };
        const stage = parked.stage;
        if (parked.metadata?.verified && parked.published && stage === 'lead-pr')
            (job.releasedParks ??= []).push({ ...structuredClone(parked), releasedAt: now.toISOString(),
                releaseReason: 'Issue card returned to pickup for independent review.', pickupReturn: true });
        delete job.parked;
        job.status = 'queued';
        job.detail = `Card returned to ${pickupStatus}; resuming ${stage} on the same candidate.`;
        store.emit('delivery-resumed', `${job.key}: ${job.detail}`, 'pm', job.key);
        resumed.push(job.key);
    }
    return resumed;
}

/** Refusal parks require a current Status revision before a poll can consume the published decision. */
export async function resumeRefusalParks(store: Store, execute: Execute, jobs: TicketJob[], assigned: AssignedIssue[], stores: () => DependencyStores): Promise<string[]> {
    const resumed: string[] = [];
    for (const job of jobs) {
        const parked = job.parked, step = parked?.refusalStep;
        if (step === undefined || !parked?.published) continue;
        const matches = assigned.filter(issue => issue.key === job.key);
        const [issue] = matches, observed = issue?.pickupBoard, lane = issue?.pickupStatus;
        if (matches.length !== 1 || !lane || !observed?.revision ||
            issue.url !== `https://github.com/${store.project.repository}/issues/${job.key.slice(3)}`) continue;
        const eligible = () => {
            const rule = store.state.coordination?.pickup, card = job.steps[step]?.implementRefusal?.card;
            if (!rule?.enabled || rule.status !== lane || !card || card.pickup !== lane ||
                !card.project || !card.field || !card.item || !card.pickupOption ||
                card.project !== observed.project || card.field !== observed.field || card.item !== observed.item ||
                card.pickupOption !== observed.option || !issue.assignees ||
                !matchingOwner(job, issue.assignees.map(login => ({ login }))) ||
                store.state.paused || store.state.draining || store.state.coordination?.jobs?.find(current => current.id === job.id) !== job ||
                job.parked !== parked || !parked.published || parked.refusalStep !== step ||
                job.status !== 'blocked' || job.stage !== 'implement' || parked.stage !== 'implement' ||
                !harnessDelivers(store, job) || protectedAlertOriginal(store, job) || holdReason(store.project, job.key) ||
                job.pr && holdReason(store.project, 'GH-' + job.pr)) return false;
            try { assertRefusalBinding(store, job, step, stores(), store.clock.now()); } catch { return false; }
            return true;
        };
        if (!eligible()) continue;
        try {
            if (!await verifyOwnedIssueStatus(store, execute, job, observed, observed.revision)) continue;
        } catch { continue; }
        const queued = store.transaction(() => {
            if (!eligible()) return false;
            job.steps[step].implementRefusal!.resumed = true;
            job.refusalPickup = { step, lane, observed: { ...observed } };
            delete job.parked;
            job.status = 'queued';
            job.detail = `Card returned to ${lane}; resuming implement on the same candidate.`;
            store.emit('delivery-resumed', `${job.key}: ${job.detail}`, 'pm', job.key);
            return true;
        });
        if (queued) resumed.push(job.key);
    }
    return resumed;
}
