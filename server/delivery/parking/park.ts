import { publishRefusalPark } from './publish-refusal-park';
import type { DependencyStores } from '../pipeline/dependencies';
import { moveLane } from '../board/move-lane';
import { assertDeliveryMayMutate } from '../harness/guards';
import { harnessEffect } from '../harness/effect';
import { advanceMetadataPark } from './advance-metadata-park';
import { decisionMarker } from './decision-marker';
import { effectiveParkPickup } from './card-resume-route';
import { recordMetadataPark, type HarnessPark } from './record-metadata-park';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';
import { recordParked } from '../../knowledge/record-trigger';
import { currentAssignment } from '../../workers/assignment-context';
import { claimOwnsReview, claimOwnsReviewStage } from '../pipeline/technical-review/writer-handoff';
import type { Store } from '../../store/store';
import type { WorkClaim } from '../../../src/shared';

export { needsDecision } from './needs-decision';
export { decisionMarker } from './decision-marker';
export type { HarnessPark } from './record-metadata-park';

/** Retain the underlying failure and the exact pickup claim and park that encountered it. */
export class RefusalPickupParkFailure extends Error {
    constructor(private readonly claim: WorkClaim, private readonly decision: NonNullable<TicketJob['parked']>, cause: unknown) {
        super('A resumed implementation park failed', { cause });
    }

    ownsBlockedJob(store: Store, job: TicketJob, claim: WorkClaim) {
        return this.claim === claim && this.decision === job.parked && job.status === 'blocked' &&
            claimOwnsReviewStage(store, job, claim, 'implement');
    }
}

/**
 * Retains the job, candidate, PR and stage; asks on the issue and moves the card to Block. With `harness`, the
 * harness words the park itself and the cards go first: the park is recorded once, each card move is one lane
 * Effect keyed to this park's step, and the decision comment is posted last, once every card reads in Block
 * (`advance-metadata-park.ts`).
 */
export async function park(delivery: GitHubDelivery, job: TicketJob, result: StageResult, harness?: HarnessPark | { refusalStores: () => DependencyStores }): Promise<void> {
    if (harness && 'refusalStores' in harness) return publishRefusalPark(delivery, job, harness.refusalStores);
    if (harness) {
        recordMetadataPark(delivery, job, harness);
        try { return await advanceMetadataPark(delivery, job); }
        finally { job.status = 'blocked'; delivery.store.save(); }
    }
    const { store, execute } = delivery, repository = store.project.repository, issueNumber = Number(job.key.slice(3));
    const reason = (result.blocker || result.summary).trim(), head = job.head;
    assertDeliveryMayMutate(store, delivery.jobs, job, head);
    const release = result.resolution?.kind === 'provider-wait' ? result.resolution.release : undefined;
    const pickup = job.refusalPickup, claim = currentAssignment()?.claim;
    const pickupClaim = job.stage === 'implement' && pickup?.dispatched && claim && pickup.claim === claim.id ? claim : undefined;
    if (job.stage === 'implement' && pickup?.dispatched && pickup.step < job.steps.length - 1)
        delete job.refusalPickup;
    const decision = job.parked = { stage: job.stage, reason, at: new Date().toISOString(), published: false, ...(release ? { release } : {}) };
    const ownsPark = () => !pickupClaim || job.parked === decision && claimOwnsReview(store, job, pickupClaim, 'implement');
    const assertParkOwner = () => {
        if (!ownsPark()) throw new Error('The resumed implementation park lost its original claim or decision');
    };
    const guard = () => { assertParkOwner(); assertDeliveryMayMutate(store, delivery.jobs, job, head); };
    job.detail = `Decision needed: ${reason}`;
    store.save();
    const marker = decisionMarker(job);
    const findComment = async () => {
        const pages = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues/${issueNumber}/comments?per_page=100`, '--paginate', '--slurp'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
        const found = pages.flat().find((comment: any) => comment.body?.includes(marker));
        return found ? { id: found.id as number, url: found.html_url as string } : null;
    };
    // Only an enabled pickup lane resumes a park (`resume.ts`); with pickup off, the comment states the decision only.
    const pickupLane = effectiveParkPickup(store);
    const body = `${marker}: ${reason}\n\nThe Office paused this ticket at ${job.stage}.${pickupLane.enabled ? ` Move the card back to ${pickupLane.status} to resume from the same stage.` : ''}`;
    try {
        const prior = await findComment();
        assertParkOwner();
        const comment = prior || await harnessEffect(store, job, { key: `park-comment:${job.steps.length}`, operation: 'github-issue-comment', target: `https://github.com/${repository}/issues/${issueNumber}`, payload: { marker },
            guard, ...(pickupClaim && { assertCurrent: assertParkOwner }),
            dispatch: async () => { await execute('gh', ['api', `repos/${repository}/issues/${issueNumber}/comments`, '-f', `body=${body}`], { cwd: store.project.repo, timeout: 60000 }); return findComment(); },
            readBack: findComment });
        assertParkOwner();
        if (!comment)
            throw new Error('Decision comment could not be read back');
        await moveLane(store, execute, job, 'Block', guard);
        assertParkOwner();
        job.parked.published = true;
        recordParked(store, job, reason);
        store.emit('delivery-parked', `${job.key}: decision needed — ${reason}`, 'pm', job.key);
    } catch (error) {
        if (pickupClaim) throw new RefusalPickupParkFailure(pickupClaim, decision, error);
        throw error;
    } finally {
        if (ownsPark()) {
            job.status = 'blocked';
            store.save();
        }
    }
}
