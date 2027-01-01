import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { HarnessRequest } from '../../../../src/shared';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { deliveryInputSha256 } from '../../../github/delivery-inputs';
import { enqueueRequest } from '../../../scheduling/enqueue-request';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { jobMayRun } from '../../../triage/work-authority';
import { currentAssignment } from '../../../workers/assignment-context';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { metadataAppliesToHead } from '../../publication/metadata-context';
import { assertAutomationEffects } from '../../readiness/automation-effects';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { exhaustedPublisher, MAX_BASE_UPDATES, refreshSettled, stoppedPublisher } from '../../repairs/refresh-conflicted';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { assertWikiOwners, settledWikiEffects } from '../wiki-base/verify';
import { publisherCheckout } from './checkout';
import { livePublisher } from './verify';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const approval = z.strictObject({ approved: z.literal(true), job: z.string().min(1), episode: z.string().min(1),
    pr: z.number().int().positive(), target: sha, testMerge: sha });

function stopped(store: Store, key: string, head: string, selected: z.infer<typeof approval>, request?: HarnessRequest) {
    assertFeatureGate(store, key);
    const co = store.state.coordination!, job = co.jobs?.find(j => j.id === selected.job);
    if (!job || job.key !== key || job.head !== sha.parse(head) || job.pr !== selected.pr || !jobMayRun(co, job) ||
        !stoppedPublisher(store, job) || !stoppedCardEligible(store, job) || !refreshSettled(store, job) ||
        job.stoppedCard?.id !== selected.episode || job.stoppedCard.stop !== stoppedAt(job) || job.stoppedCard.stage !== job.stage ||
        job.prerequisites?.length || job.featureBinding || job.mergeIntentId || job.ciRepairs?.some(r => r.phase !== 'done') ||
        metadataAppliesToHead(store, job) || !assessDeliveryEligibility(store, job).eligible ||
        conflictRefreshesUsed(job) !== MAX_BASE_UPDATES || job.repairCycle?.pendingFindingIds?.length ||
        store.activeClaims().some(c => c.work.id === 'ticket:' + key) ||
        co.jobs?.some(j => j !== job && j.status !== 'cancelled' && (j.key === key || j.pr === job.pr ||
            j.worktree === job.worktree || j.branch === job.branch || j.key === 'GH-' + job.pr)) ||
        co.requests?.some(r => r !== request && (r.publisherBase?.selection.job === job.id && r.head === head ||
            [key, 'GH-' + job.pr].includes(r.key) && ['working', 'queued'].includes(r.status))))
        throw Error('Exclusive stopped publisher and exhausted automatic budget required');
    assertAutomationEffects(store, job);
    const lane = draftLaneReceipt(store, job, false);
    const effects = settledWikiEffects(store, job, [head, 'GH-' + job.pr]);
    return { job, binding: digest([store.project, job, selected, lane, effects, deliveryInputSha256(store, key)]) };
}

export function enqueuePublisher(store: Store, key: string, head: string, raw: unknown) {
    const selection = approval.parse(raw);
    return store.transaction(() => {
        const prior = store.state.coordination?.requests?.find(r => r.publisherBase?.selection.job === selection.job && r.head === head);
        if (prior) {
            const base = prior.publisherBase!;
            if (prior.key !== key || !isDeepStrictEqual(base.selection, selection)) throw Error('Approval already bound');
            if (!base.decision && !base.writerClaim && !base.accepted && ['blocked', 'interrupted'].includes(prior.status)) {
                if (store.activeClaims().some(c => c.work.kind === 'reconciliation' && c.work.id === prior.id))
                    throw Error('The original publisher request claim is still active');
                base.binding = stopped(store, key, head, selection, prior).binding;
                prior.status = 'queued';
                prior.detail = 'Waiting for scheduler ownership.';
                delete prior.stop;
                store.save();
            }
            return prior;
        }
        const { binding } = stopped(store, key, head, selection);
        const request = enqueueRequest(store, 'reconcile-base-update', key, head);
        request.publisherBase = { selection, binding };
        store.save();
        return request;
    });
}

export async function resumePublisher(delivery: GitHubDelivery, request: HarnessRequest) {
    const { store, execute } = delivery, claim = currentAssignment()?.claim;
    const decision = request.publisherBase!, selection = approval.parse(decision?.selection);
    const token = digest([request, claim]);
    const guard = () => {
        if (!claim || claim.work.kind !== 'reconciliation' || claim.work.id !== request.id || claim.work.projectId !== store.project.id ||
            claim.stage !== request.action || claim.status !== 'running' || claim.lane !== 'delivery' ||
            !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) || token !== digest([request, currentAssignment()?.claim]) ||
            !store.state.coordination?.requests?.includes(request) || request.status !== 'working' ||
            request.action !== 'reconcile-base-update' || request.lane !== 'delivery' || request.boardPreflightId ||
            request.wikiBase || request.repairResume || request.supervisedWriter || decision.decision || decision.writerClaim || decision.accepted)
            throw Error('Original operator approval and active claim required');
        const state = stopped(store, request.key, request.head, selection, request);
        if (state.binding !== decision.binding) throw Error('Approved publisher evidence changed');
        return state.job;
    };
    const job = guard();
    const first = await livePublisher(delivery, job, request, 'stopped');
    const checkout = await publisherCheckout(store.project, job, execute);
    const assertCurrent = () => {
        assertWikiOwners(delivery, job, request.id);
        if (guard() !== job || !exhaustedPublisher(store, job, first.pr)) throw Error('Publisher eligibility changed');
    };
    assertCurrent();
    if (checkout.absent) await checkout.restore();
    const last = await livePublisher(delivery, job, request, 'stopped');
    if (last.identity !== first.identity || (await publisherCheckout(store.project, job, execute)).absent)
        throw Error('Published evidence or checkout changed');
    store.transaction(() => {
        assertCurrent();
        decision.decision = first.identity;
        job.baseRefreshResume = { localHead: job.head, publishedHead: job.head, requestId: request.id, publisherDecision: first.identity };
        job.stage = 'update-base';
        job.repairReason = 'conflicts';
        job.status = 'queued';
        delete job.stop;
        delete job.reviewContext;
        delete job.reviewInputSha256;
        request.status = 'completed';
        request.detail = job.detail = 'Approved one publisher base merge. Full review and independent QA required before publication.';
        store.save();
    });
}
