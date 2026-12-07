import { isDeepStrictEqual } from 'node:util';
import { dashboardWorkers } from './worker-evidence';
import { digest } from '../../../store/readback-evidence';
import { topLevelHold } from '../../../office/project-holds';
import { projectPolicy } from '../../../office/project-policy';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { resolveDeliveryWork } from '../../harness/delivery-subject';
import { dashboardEffects } from '../../harness/subject-effects';
import { boundDashboard } from '../../intake/dependency-bots/dashboard-identity';
import { currentAssignment } from '../../../workers/assignment-context';
import type { HarnessRequest } from '../../../../src/shared';
import type { Store } from '../../../store/store';

export const retirementAction = 'retire-provider-dashboard';

/** Revalidate the entire local authority and original job on both sides of every asynchronous observation. */
export function dashboardSubject(store: Store, key: string, id: string, fenced: () => boolean, request?: HarnessRequest) {
    const state = store.state.coordination, project = store.project, policy = projectPolicy(project);
    const hold = Object.hasOwn(policy.holds, key) && policy.holds[key], binding = boundDashboard(project.repository, key);
    if (fenced() || !state?.enabled || store.state.paused || store.state.draining || !policy.handsOff || !hold || topLevelHold(key) !== undefined || !binding)
        throw new Error('An active project-only dashboard hold, open deployment fence and enabled project are required');
    const matches = state.jobs?.filter(row => row.key === key && row.status !== 'cancelled'), job = matches?.[0];
    if (matches?.length !== 1 || !job || job.id !== id || job.status !== 'blocked' || job.stage !== 'implement' || !job.admittedAssignees?.length ||
        job.admission?.kind !== 'pickup' || job.admission.projectId !== project.id || job.admission.jobId !== id || job.admission.key !== key ||
        job.automaticStatus !== 'Backlog' || !job.worktree || !job.branch || !job.candidateBase || job.head || job.pr || job.prUrl || job.existingPR ||
        job.featureBinding || job.mergeIntentId || job.mergeAttempt || job.repairCycle || job.prerequisites?.length ||
        job.steps.length !== 1 || job.steps[0].stage !== 'implement') throw new Error('The original stopped, unpublished automatic Backlog pickup is required');
    const result = job.steps[0].result;
    if (result.outcome !== 'blocked' || result.prId || result.commit !== job.candidateBase || result.branch !== job.branch ||
        result.worktree !== job.worktree || hasUncertainEffects('implement', result)) throw new Error('The original worker result is unverified or contains another candidate');
    if (state.requests?.some(row => row !== request && row.key === key && ['queued', 'working'].includes(row.status)) ||
        state.listener.reviews.some(row => row.key === key && ['queued', 'working'].includes(row.status)) ||
        store.state.tickets.some(row => row.key === key && row.pilot) ||
        state.jobs?.some(row => row.id !== id && !['cancelled', 'completed'].includes(row.status) && (row.worktree === job.worktree || row.branch === job.branch)))
        throw new Error('Another Office request or job owns this subject');
    if (state.jobs?.some(row => row !== job && row.boardUpdates?.some(update => update.status !== 'verified' &&
        job.boardUpdates?.some(original => original.item === update.item && original.field === update.field && original.project === update.project))))
        throw new Error('Another unsettled board write owns this original field');
    const workers = dashboardWorkers(store, job);
    const claims = store.activeClaims(), current = currentAssignment()?.claim;
    if (request && (!current || current.work.kind !== 'reconciliation' || current.work.projectId !== project.id || current.work.id !== request.id ||
        request.status !== 'working' || request.lane !== 'delivery' || !state.requests?.includes(request) ||
        !claims.some(claim => claim.id === current.id && claim.status === 'running' && claim.lane === 'delivery' && claim.stage === request.action && isDeepStrictEqual(claim, current)))) throw new Error('The original active reconciliation claim is required');
    if (claims.some(claim => {
        if (request && claim.id === current?.id) return false;
        const subject = resolveDeliveryWork(store, claim.work);
        return subject.kind === 'unresolved' || subject.kind === 'job' && subject.job.key === key || [id, key].includes(claim.work.id);
    })) throw new Error('Another active claim must settle first');
    const { pending, effects } = dashboardEffects(store, job);
    const stop = job.stoppedCard?.id || job.parked?.at;
    if (!stop) throw new Error('Original stop or parking identity required');
    // Store startup materializes these optional historical arrays, even on an untouched blocked job.
    const { prerequisites = [], timing = [], ...original } = job;
    return { job, binding, hold, stop, pending, local: digest({ job: { ...original, prerequisites, timing }, workers, effects }) };
}
