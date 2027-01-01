import { readReviewStopComment } from '../technical-review/stopped-card';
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
import { subjectEffects } from '../../harness/subject-effects';
import { verifyOwnedIssueStatus } from '../../intake/open-job-owner';
import { recordJobApproach } from '../../pipeline/approach';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { originalGit } from '../../publication/original-git';
import { checkReleaseMarkers } from '../../publication/release-marker-check';
import { samePublication, unpublishedCandidate } from '../../publication/unpublished-candidate';
import { observeReviewCheckout } from '../../pipeline/technical-review/checkout';
import { sealWriterHandoff } from '../../pipeline/technical-review/writer-handoff';
import { projectGraphql } from '../../board/project-graphql';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { readGitHubValidationIssue } from '../validation/validation-provider-context';
import { markerOriginal, recordedMarkerPublication } from './original';
import { markerReceipt } from './receipt';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const selection = z.strictObject({ job: z.string().min(1), episode: z.string().min(1), commit: sha, target: sha });

function snapshot(store: Store, key: string, worker: string, selected: z.infer<typeof selection>, request?: HarnessRequest) {
    const co = store.state.coordination!, job = co.jobs?.find(j => j.id === selected.job);
    assertFeatureGate(store, key);
    if (!job || job.key !== key || !jobMayRun(co, job) || !stoppedCardEligible(store, job) ||
        !assessDeliveryEligibility(store, job).eligible || job.stoppedCard?.id !== selected.episode ||
        job.stoppedCard.stage !== job.stage || job.stoppedCard.stop !== stoppedAt(job) || job.candidateBase !== selected.target ||
        job.mergeAttempt || job.mergeIntentId || job.mergeCommit || job.boardUpdates?.some(u => u.status !== 'verified') ||
        co.jobs?.some(j => j !== job && j.status !== 'cancelled' && (j.key === key || j.branch === job.branch || j.worktree === job.worktree)) ||
        co.requests?.some(r => r !== request && r.key === key && ['working', 'queued'].includes(r.status)))
        throw Error('Original stopped implementation and exclusive delivery authority required');
    if (co.requests?.some(r => r.action === 'reconcile-implementation' && r.key === key && r.head === worker &&
        r.markerReview?.selected.job === job.id && r.markerReview.selected.commit === selected.commit &&
        recordedMarkerPublication(r.stop, job.branch)))
        throw Error('Original candidate was previously observed on the remote');
    const lane = draftLaneReceipt(store, job, false);
    assertFieldSettled(store, lane.route, '');
    const { seal, ...original } = markerOriginal(store, job, worker);
    const effects = subjectEffects(store, job, [worker, selected.commit, lane.route.item, lane.route.project + ':' + lane.route.item,
        store.project.repository + ':' + job.branch, ...store.state.workLog!.filter(w => w.requestId === job.id).map(w => w.claimId || '')],
        { populatedOnly: true });
    if (original.result.commit !== selected.commit || effects.some(e => e.status !== 'verified' && !(e.status === 'rejected' && !e.dispatchedAt) ||
        ['git-push', 'github-pr-create'].includes(e.operation) && (e.status === 'verified' || e.dispatchedAt)))
        throw Error('Candidate changed or a publication or unresolved effect exists');
    return { job, lane, ...original, binding: digest([store.project, job, worker, selected, deliveryInputSha256(store, key), seal, effects, lane]) };
}

/** Only an operator can bind a stopped original. Never specialize an already queued request. */
export function enqueueMarkerReview(store: Store, key: string, worker: string, raw: unknown) {
    const selected = selection.parse(raw);
    return store.transaction(() => {
        const prior = store.state.coordination?.requests?.filter(r => r.action === 'reconcile-implementation' &&
            r.key === key && r.head === worker && isDeepStrictEqual(r.markerReview?.selected, selected)).at(-1);
        if (prior && (!['blocked', 'interrupted'].includes(prior.status) || store.activeClaims().some(c => c.work.id === prior.id))) return prior;
        const { binding } = snapshot(store, key, worker, selected);
        if (prior && prior.markerReview?.binding !== binding) throw Error('Original marker evidence changed since the prior request');
        const request = enqueueRequest(store, 'reconcile-implementation', key, worker);
        request.markerReview = { selected, binding };
        store.save();
        return request;
    });
}

/** Reclassify without spending a writer return. Refusals belong to the request, leaving the original job intact. */
export async function recheckMarker(delivery: GitHubDelivery, request: HarnessRequest) {
    const { store, execute, sessionBridge } = delivery;
    const { key, head: worker, markerReview } = request;
    const selected = selection.parse(markerReview?.selected);
    const claim = currentAssignment()?.claim, identity = digest([request, claim]);
    const stable = () => {
        if (!claim || !markerReview || request.status !== 'working' || request.action !== 'reconcile-implementation' ||
            request.lane !== 'delivery' || request.repairResume || request.supervisedWriter || claim.status !== 'running' ||
            claim.stage !== request.action || claim.lane !== 'delivery' || claim.work.kind !== 'reconciliation' ||
            claim.work.id !== request.id || claim.work.projectId !== store.project.id ||
            digest([request, currentAssignment()?.claim]) !== identity ||
            !store.activeClaims().some(c => isDeepStrictEqual(c, claim)) ||
            !store.state.coordination?.requests?.includes(request))
            throw Error('A live, exact operator reconciliation claim is required');
        const state = snapshot(store, key, worker, selected, request);
        if (state.binding !== markerReview.binding) throw Error('Original marker review evidence changed');
        return state;
    };
    const { job, lane, issueInputSince, authenticated } = stable();
    const issueInputTime = Date.parse(issueInputSince);
    const candidate = { worktree: job.worktree, branch: job.branch, head: selected.commit };
    const ownership = () => {
        const view = sessionBridge?.forProject(store, key, request.id);
        if (!view?.fresh || !view.complete || view.project !== store.project.id || view.key !== key || view.ownership.status !== 'clear')
            throw Error('Fresh, exclusive issue ownership required');
    };
    const observe = async () => {
        await sessionBridge?.refresh();
        ownership();
        const issue = await readGitHubValidationIssue(delivery, key);
        const exempt = await readReviewStopComment(delivery, job, issue);
        const [owner, name] = store.project.repository.split('/');
        const data = await projectGraphql(store, execute, `query($owner:String!, $name:String!, $number:Int!, $since:DateTime!) {
          repository(owner:$owner,name:$name){ issue(number:$number){ lastEditedAt
            timelineItems(first:1,since:$since,itemTypes:[RENAMED_TITLE_EVENT,LABELED_EVENT,UNLABELED_EVENT]){ nodes { __typename } }
          } }
        }`, { owner, name, number: issue.issue.number, since: issueInputSince });
        const current = data?.repository?.issue;
        if (!Array.isArray(current?.timelineItems?.nodes) || current.timelineItems.nodes.length || current.lastEditedAt !== null &&
            !(Date.parse(current.lastEditedAt) < issueInputTime) ||
            issue.comments.some(c => c.id !== exempt && !(Date.parse(String(c.updated_at)) < issueInputTime)))
            throw Error('Issue inputs changed since implementation');
        if (!await verifyOwnedIssueStatus(store, execute, job, { ...lane.route, option: lane.option }, lane.revision))
            throw Error('The original issue owner or stopped card changed');
        const publication = await unpublishedCandidate(store, execute, job, candidate);
        if (publication.target !== selected.target) throw Error('The original release target changed');
        return { issue, publication };
    };
    const before = await observe();
    const git = originalGit(execute, job.worktree);
    await git(['merge-base', '--is-ancestor', selected.target, selected.commit]);
    const tips = { target: selected.target, published: '' };
    const verdict = await checkReleaseMarkers({ store, execute, job, ...candidate, observed: tips, live: async () => tips });
    if (verdict.kind !== 'allowed') throw Error('The original marked range must still be present');
    if (!authenticated) throw Error('This historical writer has no original evidence digest. Classification only, no adoption.');
    const after = await observe();
    samePublication(before.publication, after.publication, 'during marker review');
    if (!isDeepStrictEqual(before.issue, after.issue)) throw Error('Issue inputs changed during marker review');
    const checkout = await observeReviewCheckout(delivery, candidate);
    store.transaction(() => {
        ownership();
        const current = stable();
        if (current.job !== job) throw Error('Original job replaced');
        const { result, work, evidence } = current;
        const writer = sealWriterHandoff(store, job, work, result, 0, checkout, true);
        const required = writer.inputs.filter(input => input.required);
        if (required.some(input => !input.artifact || input.gap)) throw Error('Incomplete original review inputs');
        const checks = evidence.files.filter((_, index) => result.evidence[index].kind === 'checks');
        const evidenceDigests = new Map(evidence.files.map(file => [file.path, file.sha256]));
        if (!isDeepStrictEqual(required.map(input => input.artifact!.sha256), [...checks, ...evidence.comparisons].map(file => file.sha256)) ||
            writer.inputs.some(input => !input.required && input.artifact && input.artifact.sha256 !== evidenceDigests.get(input.locator)) ||
            markerReceipt(store, job.id, worker, result) !== evidence.receipt)
            throw Error('Original review evidence changed during handoff capture');
        const approach = result.approach!;
        recordJobApproach(job, { ...approach, review: 'full',
            validation: approach.validation === 'browser' || job.approach?.validation === 'browser' ? 'browser' : 'independent-checks',
            checks: [...new Set([...(job.approach?.checks ?? []), ...approach.checks])] }, 'developer');
        job.steps.push({ stage: 'implement', workerId: worker, result });
        job.technicalReviewWriter = { ...writer, markerRecovery: request.id };
        job.head = selected.commit;
        job.stage = 'review';
        job.status = 'queued';
        job.detail = 'Original release-marker checks passed. Independent technical review and QA required.';
        delete job.stop;
        request.status = 'completed';
        request.detail = job.detail;
        store.emit('implementation-marker-reconciled', job.detail, 'pm', key);
    });
}
