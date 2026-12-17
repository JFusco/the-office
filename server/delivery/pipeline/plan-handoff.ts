import type { OfficeProject, StageResult, TicketJob } from '../../../src/shared';
import { competingPlanWork } from '../../incidents/action-planning';
import { checkPlanCompetition } from './plan-competition';
import { deliveryInputSha256 } from '../../github/github-context';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { digest } from '../../store/readback-evidence';
import { currentAssignment } from '../../workers/assignment-context';
import { unsettledFor } from '../attempts/draft-retry';
import { assertDeliveryMayMutate } from '../harness/guards';
import { harnessDelivers } from '../harness/scope';
import { assertUnpublishedEffects, unpublishedCandidate } from '../publication/unpublished-candidate';
import type { StageContext } from './accept-stage-result';
import type { GitHubDelivery } from './github-delivery';
import { clearPlanningOwner, independentPlan, planningFindings, PlanningRefusal } from './planning-reroute';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { matchingOwner } from '../intake/admitted-assignees';
import { planningCheckFailed, planningHoldError } from './stop-reason';
import { originalRefusalResult } from './refusal-worker';
import { assertReviewCheckoutStatus, checkoutIdentity } from './technical-review/checkout';

type Step = TicketJob['steps'][number];

/** These exclusions apply equally to the initial invitation and the live planning boundary. */
function planningCandidate(project: OfficeProject, job: TicketJob) {
    return harnessDelivers({ project }, job) && !job.head && !job.pr && !job.existingPR && !job.technicalReviewWriter &&
        !job.featureBinding && !job.repairCycle && !job.repairReason && !job.refusalPickup && !job.prerequisites?.length &&
        !job.parked && !job.releaseMarkerReturns && !job.dependabotWriterBinding;
}

export function canProposePlan(project: OfficeProject, job: TicketJob) {
    return job.stage === 'implement' && job.steps?.length === 0 && !job.writerRestarts?.length && planningCandidate(project, job);
}

export function unchangedPlanResult(job: TicketJob, result: StageResult) {
    return result.commit === job.candidateBase && result.branch === job.branch && result.worktree === job.worktree &&
        !result.receipts.length && result.paidRuns === 0 && result.prId === 0 && !result.blocker.trim() &&
        !result.prerequisites?.length && !result.resolution && !result.previewUrl && !result.qaRunDir &&
        !result.evidence.some(e => e.kind === 'pr' || e.kind === 'deployment') && !!result.summary.trim();
}

export function assertPlanOwner(delivery: GitHubDelivery, job: TicketJob) {
    assertDeliveryMayMutate(delivery.store, delivery.jobs, job, '');
    requireClearOwner(delivery, job);
}

function requireClearOwner(delivery: GitHubDelivery, job: TicketJob) {
    const { store, sessionBridge } = delivery;
    const inventory = sessionBridge?.forProject(store, job.key, job.id);
    if (!clearPlanningOwner(inventory, store.project.id, job.key))
        throw new Error('A fresh, clear ownership check is required before continuing the implementation plan');
}

export function assertPlanIssue(delivery: GitHubDelivery, job: TicketJob, issue: StageContext['issue']) {
    const { store } = delivery, number = Number(job.key.slice(3));
    if (!Number.isSafeInteger(number) || number < 1 || job.key !== `GH-${number}` || issue?.number !== number ||
        issue.html_url !== `https://github.com/${store.project.repository}/issues/${number}` ||
        issue.pull_request || issue.state !== 'open' || !matchingOwner(job, issue.assignees))
        throw new Error('Planning requires the exact open issue and its admitted owner');
}

function issueInputs(issue: StageContext['issue']) {
    return digest([issue.number, issue.html_url, issue.title, issue.body, issue.updated_at,
        issueAssignees(issue.assignees)?.map(login => login.toLowerCase()).sort()]);
}

/** Reuse the original board placement. A planning handoff cannot move a card back into progress. */
async function verifyPlanLane(delivery: GitHubDelivery, job: TicketJob, issue: StageContext['issue']) {
    const { project } = delivery.store;
    if (!project.githubProject) return;
    const board = await delivery.engine.github.board();
    const matches = board?.items.filter(item => item.repository === project.repository && item.number === issue.number);
    const card = matches?.[0], status = card?.pickupBoard, original = job.boardUpdates?.at(-1);
    if (!board || board.error || board.url !== project.githubProject.url || matches?.length !== 1 ||
        !card || card.url !== issue.html_url || !/^in progress$/i.test(card.status) || !status?.revision ||
        !original || original.stage !== 'implement' || original.status !== 'verified' || !/^in progress$/i.test(original.target) ||
        original.item !== card.id || original.item !== status.item || original.project !== status.project ||
        original.field !== status.field || original.option !== status.option)
        throw new Error('The approved implementation card left its verified In progress lane');
}

/** Recheck the Office-created checkout, current owner and exact inputs at every claim boundary. */
export async function planBinding(delivery: GitHubDelivery, job: TicketJob, issue: StageContext['issue'], proposal: StageResult, dispatch = false) {
    const binding = await readPlanBinding(delivery, job, issue, proposal, dispatch, !!job.steps[0]?.rejectedPlan);
    assertPlanOwner(delivery, job);
    return binding;
}

/** A recovery can only read this proof. It never borrows the scheduler's delivery authority. */
export function rejectedPlanBinding(delivery: GitHubDelivery, job: TicketJob, issue: StageContext['issue'], proposal: StageResult) {
    return readPlanBinding(delivery, job, issue, proposal, true, true);
}

async function readPlanBinding(delivery: GitHubDelivery, job: TicketJob, issue: StageContext['issue'], proposal: StageResult,
    dispatch: boolean, recovered: boolean) {
    const { store, sessionBridge } = delivery;
    assertPlanIssue(delivery, job, issue);
    const source = issueInputs(issue);
    const candidate = { head: job.candidateBase || '', branch: job.branch, worktree: job.worktree, checkoutSha256: checkoutIdentity(job.worktree) };
    // Publication checks normally throw a release-marker refusal. This route owns no marker or rewrite authority.
    try {
        const remote = await unpublishedCandidate(store, delivery.execute, job, candidate);
        if (recovered && remote.target !== candidate.head) throw new Error('Target moved');
    }
    catch { throw new Error('Planning requires a clean, unpublished candidate with no unsettled effects'); }
    if (recovered) await checkPlanCompetition(delivery, job, issue.number);
    await sessionBridge?.refresh();
    if (dispatch || recovered) await verifyPlanLane(delivery, job, issue);
    const current = await delivery.api(`issues/${issue.number}`);
    assertPlanIssue(delivery, job, current);
    if (issueInputs(current) !== source) throw new Error('The implementation planning issue changed');
    await assertReviewCheckoutStatus(delivery, candidate);
    requireClearOwner(delivery, job);
    if (recovered && (competingPlanWork(store, job) ||
        store.state.coordination?.pickup?.enabled === false || job.stoppedCard || job.mergeApprovalRequired))
        throw new Error('Recovered proposal lost its delivery eligibility');
    if (!planningCandidate(store.project, job) ||
        job.writerRestarts?.some(run => job.stage !== 'implement' || job.steps[1]?.stage !== 'plan-review' ||
            run.stage !== 'implement' || run.accepted !== candidate.head) ||
        !independentPlan(job.approach) || !unchangedPlanResult(job, proposal) || proposal.commit !== candidate.head ||
        proposal.branch !== candidate.branch || proposal.worktree !== candidate.worktree)
        throw new Error('Planning requires an untouched, unpublished implementation with full review and independent checks');
    // A write can become pending or visible during any of the provider, session and checkout reads.
    try { assertUnpublishedEffects(store, job); }
    catch { throw new Error('Planning requires an unpublished candidate with no unsettled effects'); }
    if (recovered && unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('Recovered planning requires read-back of unsettled effects on the delivery or issue');
    return digest({ ...(recovered && { recovered }), candidate, proposal, approach: job.approach, inputs: deliveryInputSha256(store, job.key), issue: source });
}

/** Existing delivery claims and the runtime's sealed assignment and completion, never prompt assertions. */
export function planWorker(delivery: GitHubDelivery, job: TicketJob, result: StageResult, previous: Set<string>, stage: 'github-implement' | 'plan-review') {
    const { store } = delivery, claim = currentAssignment()?.claim;
    const workers = (store.state.workLog ?? []).filter(w => !previous.has(w.id) && w.requestId === job.id && w.claimId === claim?.id);
    const [worker] = workers;
    if (!claim || claim.work.kind !== 'delivery' || workers.length !== 1 || !worker.sessionId || worker.ticket !== job.key ||
        worker.stage !== stage || worker.role !== (stage === 'plan-review' ? 'lead' : 'developer') || worker.lane !== 'delivery' ||
        worker.status !== (result.outcome === 'failed' ? 'failed' : result.outcome === 'blocked' ? 'blocked' : 'completed') || store.state.workLog?.filter(w => w.sessionId === worker.sessionId || w.id === worker.id).length !== 1 ||
        !originalRefusalResult(store, job, worker.id, result)) throw new Error('Planning needs one fresh, verified worker result from this claim');
    return worker.id;
}

/** Recognize the request even when pre-work or worker proof will fail. This never authorizes a handoff. */
export function planningRequest(delivery: GitHubDelivery, context: StageContext) {
    const { job, result } = context;
    return job.stage === 'implement' && result.outcome === 'reroute' && result.approach?.plan === 'reviewed' &&
        harnessDelivers(delivery.store, job) && !job.steps.length && !job.featureBinding && !job.repairCycle && !job.repairReason &&
        !job.pr && !job.head && !context.markerCorrection && context.role === 'developer';
}

/** The initial writer can propose a plan before doing work. No other finding veto changes. */
export function proposedPlan(delivery: GitHubDelivery, context: StageContext, proof: Partial<Step>) {
    if (!planningRequest(delivery, context)) return;
    const { job, result } = context;
    let workerId: string;
    try { workerId = planWorker(delivery, job, result, context.beforeWorkers, 'github-implement'); }
    catch (error) { throw planningHoldError(error); }
    const evidence = planningFindings(result.findings, false);
    const original = { ...proof, workerId, nativeResultSha256: digest(result) };
    if (result.receipts.length) {
        assertDeliveryMayMutate(delivery.store, delivery.jobs, job, '');
        job.steps.push({ ...original, stage: 'implement', result });
        const uncertain = result.receipts.some(r => r.uncertain || !r.verified);
        throw planningCheckFailed(new Error(uncertain ? 'Planning reported an uncertain effect. Reconcile it before continuing.'
            : 'A planning request must precede every write'), evidence);
    }
    if (result.paidRuns !== 0) throw planningCheckFailed(new Error('A planning request must precede paid runs'), evidence);
    return { original, evidence };
}

export async function acceptPlanRequest(delivery: GitHubDelivery, context: StageContext, request: NonNullable<ReturnType<typeof proposedPlan>>) {
    const { job, result, issue } = context;
    let planningSha256: string;
    try {
        planningSha256 = await planBinding(delivery, job, issue, result);
        if (job.stage !== 'implement' || job.steps.length || context.candidateBaseAtStart !== job.candidateBase ||
            context.refusalCheckout !== checkoutIdentity(job.worktree) || context.inputSha256 !== deliveryInputSha256(delivery.store, job.key) ||
            request.original.nativeResultSha256 !== digest(result))
            throw new Error('The implementation planning inputs changed during the worker run');
    } catch (error) { throw planningCheckFailed(error, request.evidence); }
    const evidence = { ...request.evidence, prework: true };
    if (evidence.blocking || evidence.unknown) throw new PlanningRefusal(evidence);
    job.steps.push({ ...request.original, stage: 'plan', result, planningSha256 });
    job.stage = 'review';
    job.status = 'queued';
    job.detail = 'The Lead will independently review the proposed plan before implementation.';
}
