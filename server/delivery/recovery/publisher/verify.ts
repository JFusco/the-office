import { publisherParkedCard, verifyPublisherPark } from './park-revision';
import type { HarnessRequest, StageResult, TicketJob } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/delivery-inputs';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { currentAssignment } from '../../../workers/assignment-context';
import type { QuotaWait } from '../../../workers/quota/routing';
import { basePreflightLane, settledBasePreflightWrite } from '../../attempts/base-preflight-board';
import type { LaneOperation } from '../../board/lane-effect';
import { resolveLane } from '../../board/move-lane';
import { projectCards, statusField } from '../../board/project-graphql';
import { assessDeliveryAuthority, requireDeliveryAuthority } from '../../harness/delivery-authority';
import { verifyOwnedIssueStatus } from '../../intake/open-job-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { remoteRefs } from '../../publication/marker-publication';
import { originalGit } from '../../publication/original-git';
import { stalePublisher } from '../../readiness/publisher-target';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { statusRevision } from '../../stopped-card/status-revision';
import { readGitHubValidationIssue } from '../validation/validation-provider-context';
import { WikiOwnershipWait } from '../wiki-base/ownership';
import { assertWikiOwners, settledWikiEffects } from '../wiki-base/verify';
import { publisherCheckout } from './checkout';

const admittedRequest = (store: Store, job: TicketJob) =>
    store.state.coordination?.requests?.find(r => r.id === job.baseRefreshResume?.requestId);

function laneWrite(store: Store, job: TicketJob, claim: string | undefined, item: string) {
    return claim && settledBasePreflightWrite(store, job, claim, item) || undefined;
}

export async function livePublisher(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest,
    phase: 'stopped' | 'returned' | 'dispatch' | 'result') {
    const { store, execute, sessionBridge } = delivery;
    const { selection: { target, testMerge, episode }, laneClaim, writerClaim } = request.publisherBase!;
    const pr = await delivery.verifyPR(job, true);
    const stale = await stalePublisher(delivery, job, pr);
    if (!stale || stale.merge !== testMerge || stale.tip !== target || pr.user?.type !== 'User' ||
        !Number.isSafeInteger(pr.user.id) || job.stoppedCard?.id !== episode || job.stoppedCard.humanMoved)
        throw Error('Original publisher, test parents or stopped card changed');
    const { issue, comments } = await readGitHubValidationIssue(delivery, job.key);
    const { route, option, revision } = draftLaneReceipt(store, job, phase !== 'stopped');
    const move = phase === 'stopped' ? undefined : laneWrite(store, job, laneClaim ?? writerClaim, route.item);
    assertFieldSettled(store, route, '');
    if (move || phase === 'dispatch' || phase === 'result') {
        const field = await statusField(store, execute);
        const progress = resolveLane(field, 'In progress');
        if (field.projectId !== route.project || field.fieldId !== route.field ||
            (move ? move.project !== route.project || move.field !== route.field || move.option !== progress.id : option !== progress.id) ||
            !await verifyOwnedIssueStatus(store, execute, job, { ...route, option: progress.id }, move?.revision ?? revision))
            throw Error('The original issue left its verified base-update lane');
    } else if (!await verifyOwnedIssueStatus(store, execute, job, { ...route, option }, revision)) {
        throw Error('The issue owner or stopped lane changed');
    }
    if (phase === 'stopped') {
        const cards = await projectCards(store, execute, route.project, [{ kind: 'PullRequest', number: pr.number }]);
        if (await verifyPublisherPark(delivery, job, route, cards.map(card => card.id))) {
            const field = await statusField(store, execute);
            if (field.projectId !== route.project || field.fieldId !== route.field || resolveLane(field, 'Block').id !== route.block)
                throw Error('The original PR park project, Status field or Block option changed');
        }
    }
    const refs = await remoteRefs(execute, { ...job, worktree: store.project.repo }, store.project.target);
    if (refs.candidate !== request.head || refs.target !== target) throw Error('Remote publisher refs changed');
    await sessionBridge?.refresh();
    assertWikiOwners(delivery, job, phase === 'stopped' ? request.id : job.id);
    const identity = digest([request.id, request.publisherBase!.selection, store.project.repository, job.branch, job.worktree,
        refs, stale, pr.base.sha, pr.user.id, pr.title, pr.body, issue, comments, deliveryInputSha256(store, job.key)]);
    return { pr, identity };
}

function writer(delivery: GitHubDelivery, job: TicketJob, result?: StageResult) {
    const { store } = delivery;
    const resume = job.baseRefreshResume, claim = currentAssignment()?.claim;
    const request = admittedRequest(store, job);
    const base = request?.publisherBase;
    if (!base || !resume || !base.decision || base.decision !== resume.publisherDecision || !base.selection.approved ||
        base.selection.job !== job.id || base.selection.pr !== job.pr || base.selection.episode !== job.stoppedCard?.id ||
        request.status !== 'completed' || request.action !== 'reconcile-base-update' || request.head !== job.head ||
        request.key !== job.key || resume.publishedHead !== job.head || resume.localHead !== job.head || resume.wikiBase ||
        job.repairReason !== 'conflicts' || job.stage !== 'update-base' || job.status !== 'working' ||
        !claim || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.stage !== job.stage ||
        base.accepted || (result ? base.writerClaim !== claim.id || job.steps.at(-1)?.result !== result : !!base.writerClaim) ||
        conflictRefreshesUsed(job) !== MAX_BASE_UPDATES + (result ? 1 : 0))
        throw Error('Publisher recovery no longer owns this single writer');
    requireDeliveryAuthority(store, job);
    settledWikiEffects(store, job, [request.id, claim.id, request.head, 'GH-' + job.pr]);
    return { request, base, claim, token: digest([request, resume, job.head, job.branch, job.worktree, job.stoppedCard, claim, result]) };
}

export function publisherLane(delivery: GitHubDelivery, job: TicketJob): LaneOperation {
    const { store, execute } = delivery;
    const { base, claim } = writer(delivery, job);
    const laneClaim = base.laneClaim ?? claim.id;
    const { route, option } = draftLaneReceipt(store, job, true);
    const settled = laneWrite(store, job, laneClaim, route.item);
    const parked = publisherParkedCard(job, route, laneClaim);
    const settledPR = parked?.continued ? parked.item : undefined;
    const assertRevision = async (effectId = '') => {
        const move = laneWrite(store, job, laneClaim, route.item);
        if (!move) {
            await assertDraftLane(store, job, execute, true, effectId);
            return option;
        }
        assertFieldSettled(store, route, effectId);
        const live = await statusRevision(store, execute, route.item, route.field);
        if (move.project !== route.project || move.field !== route.field || live.option !== move.option || live.revision !== move.revision)
            throw Error('The original issue left its verified base-update lane');
        return move.option;
    };
    return {
        ...basePreflightLane(laneClaim),
        settledCard: settled?.item ?? settledPR,
        settledCards: settled && settledPR ? [settled.item, settledPR] : undefined,
        async readCardStatus(card, cards, field, read) {
            const issues = cards.filter(entry => entry.kind === 'Issue');
            if (issues.length !== 1 || issues[0].id !== route.item || field.projectId !== route.project || field.fieldId !== route.field)
                throw Error('The original publisher issue card, project or Status field changed');
            const progress = resolveLane(field, 'In progress').id;
            if (settled && settled.option !== progress)
                throw Error('The original issue left its verified base-update lane');
            const current = await assertRevision();
            const pr = await verifyPublisherPark(delivery, job, route, cards.filter(c => c.kind === 'PullRequest').map(c => c.id), laneClaim);
            if (settledPR && pr?.option !== progress)
                throw Error('The original PR card left its verified base-update lane');
            return card.kind === 'Issue' ? current : pr?.option ?? read();
        },
        beforeCardWrite: async (item, effectId) => {
            await assertRevision(effectId);
            if (item !== route.item) await verifyPublisherPark(delivery, job, route, [item], laneClaim, effectId);
        },
    };
}

export async function publisherDispatch(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery;
    const original = writer(delivery, job);
    const { request, base, claim } = original;
    let { token } = original;
    const check = async (phase: 'returned' | 'dispatch') => {
        const live = await livePublisher(delivery, job, request, phase);
        if (live.identity !== base.decision || (await publisherCheckout(delivery.store.project, job, delivery.execute)).absent ||
            writer(delivery, job).token !== token) throw Error('Publisher approval changed before dispatch');
        assertWikiOwners(delivery, job, job.id);
    };
    await check('returned');
    if (!base.laneClaim) {
        // Keep the original board operation across a verified wait before any model starts.
        base.laneClaim = claim.id;
        store.save();
        token = writer(delivery, job).token;
    }
    return async () => {
        await check('dispatch');
        delivery.store.transaction(() => {
            if (writer(delivery, job).base !== base) throw Error('Publisher approval replaced');
            base.writerClaim = claim.id;
            delivery.store.save();
        });
    };
}

export function retainPublisherOwnershipWait(store: Store, job: TicketJob, error: unknown) {
    if (!(error instanceof WikiOwnershipWait) || !job.baseRefreshResume?.publisherDecision || job.stage !== 'update-base' ||
        job.status !== 'working' || job.stoppedCard?.phase !== 'released') return false;
    const base = admittedRequest(store, job)?.publisherBase;
    if (base?.decision !== job.baseRefreshResume.publisherDecision || base.selection.episode !== job.stoppedCard.id ||
        base.writerClaim || base.accepted || !assessDeliveryAuthority(store, job).authorized) return false;
    job.status = 'queued';
    job.detail = error.message;
    return true;
}

/** Return the claim release only for a typed wait with no evidence of a started worker. */
export function publisherQuotaRetry(store: Store, job: TicketJob, wait: QuotaWait) {
    if (!job.baseRefreshResume?.publisherDecision) return;
    const base = admittedRequest(store, job)?.publisherBase;
    if (!base?.writerClaim) return;
    const claim = currentAssignment()?.claim;
    if (base.decision !== job.baseRefreshResume.publisherDecision || base.accepted || base.writerClaim !== claim?.id ||
        wait.dispatched !== false || store.state.workLog?.some(work => work.claimId === claim.id &&
            (work.processId !== undefined || work.executionStatus || work.status !== 'failed' ||
                work.failure?.category !== 'provider-limit' || work.failure.dispatched !== false))) return false;
    return () => {
        base.laneClaim ??= claim.id;
        delete base.writerClaim;
    };
}

/** Only the direct two-parent merge of this published head and the approved live target can advance. */
export async function publisherResult(delivery: GitHubDelivery, job: TicketJob, result: StageResult, target?: string) {
    const { request, base, token } = writer(delivery, job, result);
    const git = originalGit(delivery.execute, job.worktree);
    const parents = await git(['rev-list', '--parents', '-1', result.commit]);
    if (target !== base.selection.target || parents.trim() !== [result.commit, request.head, target].join(' ') ||
        result.commit === request.head || result.outcome !== 'passed' || result.prId !== job.pr ||
        !result.evidence.some(e => e.kind === 'checks' && e.commit === result.commit) ||
        (await livePublisher(delivery, job, request, 'result')).identity !== base.decision)
        throw Error('The writer did not verify the approved publisher merge');
    if ((await publisherCheckout(delivery.store.project, { ...job, head: result.commit }, delivery.execute, request.head)).absent)
        throw Error('The approved publisher checkout is missing');
    return () => {
        const current = writer(delivery, job, result);
        if (current.token !== token || current.base !== base) throw Error('Publisher recovery changed during acceptance');
        assertWikiOwners(delivery, job, job.id);
        base.accepted = result.commit;
    };
}

/** A later approach revision cannot drop review or QA for the newly integrated head. */
export function publisherChecks(store: Store, job: TicketJob) {
    const request = store.state.coordination?.requests?.find(r => r.publisherBase?.selection.job === job.id && r.publisherBase.accepted === job.head);
    if (!request) {
        if (store.state.coordination?.requests?.some(r => r.publisherBase?.selection.job === job.id && r.publisherBase.decision &&
            (!r.publisherBase.accepted || !job.steps.some(s => s.stage === 'draft' && s.result.commit === r.publisherBase?.accepted && s.result.outcome === 'passed'))))
            throw Error('Publisher recovery requires its exact accepted writer before publication');
        return;
    }
    const update = job.steps.map(s => s.stage === 'update-base' && s.result.commit === job.head && s.result.outcome === 'passed').lastIndexOf(true);
    const later = job.steps.slice(update + 1);
    const review = later.map(s => s.stage).lastIndexOf('review');
    const qa = later.map(s => s.stage).lastIndexOf('validate');
    if (update < 0 || review < 0 || qa <= review || later[review].result.approach?.review !== 'full' ||
        [review, qa].some(i => later[i].result.commit !== job.head || later[i].result.outcome !== 'passed'))
        throw Error('Fresh full review and independent QA required before publisher update');
    return request.publisherBase!.selection.target;
}

export async function publisherPush(store: Store, job: TicketJob, execute: GitHubDelivery['execute']) {
    const target = publisherChecks(store, job);
    if (!target) return;
    const request = store.state.coordination?.requests?.find(r => r.publisherBase?.selection.job === job.id && r.publisherBase.accepted === job.head);
    const refs = await remoteRefs(execute, job, store.project.target);
    if (!request || refs.target !== target || refs.candidate !== request.head)
        throw Error('The approved publisher head or target moved before push');
    if ((await publisherCheckout(store.project, job, execute, request.head)).absent)
        throw Error('The approved publisher checkout is missing');
}
