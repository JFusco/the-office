import type { TicketJob } from '../../src/shared';
import { harnessDelivers } from '../delivery/harness/scope';
import { clearPlanningOwner, independentPlan, planningRejection } from '../delivery/pipeline/planning-reroute';
import { holdReason } from '../office/project-holds';
import type { Store } from '../store/store';
import type { SessionBridge } from '../workers/session-bridge';
import type { ActionFact } from './action-fact';

export type PlanningOwner = (project: string, key: string) => 'owned' | 'clear' | 'unknown';

/** Consult the ticket itself. A healthy project inventory alone says nothing about this job. */
export function planningOwner(stores: ReadonlyMap<string, Store>, sessions?: Pick<SessionBridge, 'forProject'>): PlanningOwner {
    return (project, key) => {
        const store = stores.get(project);
        const seen = store && sessions?.forProject(store, key);
        if (!seen?.fresh || !seen.complete || seen.project !== project || seen.key !== key) return 'unknown';
        if (seen.ownership.status === 'owned') return 'owned';
        return clearPlanningOwner(seen, project, key) ? 'clear' : 'unknown';
    };
}

export function competingPlanWork({ state }: Pick<Store, 'state'>, job: TicketJob) {
    const jobs = state.coordination?.jobs ?? [], id = job.id;
    return jobs.some(j => j !== job && !['completed', 'cancelled'].includes(j.status) &&
        (j.key === job.key || job.branch && j.branch === job.branch || job.worktree && j.worktree === job.worktree)) ||
        state.coordination?.listener?.reviews?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status)) ||
        state.it?.investigations?.some(i => ['queued', 'working'].includes(i.status) &&
            (i.source.requestId === id || i.source.ticket === job.key)) ||
        state.workLog?.some(w => (w.requestId === id || w.ticket === job.key) && ['running', 'stopping'].includes(w.status)) ||
        state.coordination?.requests?.some(r => r.key === job.key && ['queued', 'working'].includes(r.status));
}

// This only selects a read. The original sealed proposal and all live checks are mandatory.
export function inspectRejectedPlan(store: Pick<Store, 'state'>, job: TicketJob) {
    const cause = planningRejection(job);
    return (cause === 'harness' || cause === 'unknown' && !job.stop?.planningReroute) &&
        independentPlan(job.approach) && !job.stoppedCard && !job.retry && !job.parked &&
        !!job.branch && !!job.worktree && !!job.candidateBase &&
        store.state.workLog?.some(w => w.requestId === job.id && w.stage === 'github-implement' && w.executionStatus === 'completed');
}

/** The exact stop and both work keys have already been checked. Never infer fault from the error message. */
export function planningAction(store: Pick<Store, 'project' | 'state'>, id: string, owner?: PlanningOwner): Pick<ActionFact, 'basis' | 'harper'> {
    const { project, state } = store;
    const jobs = state.coordination?.jobs ?? [];
    const job = jobs.find(j => j.id === id);
    const skip = { basis: 'unknown' as const, harper: false };
    if (project.provider !== 'github' || state.paused || state.draining || !job || !harnessDelivers(store, job) ||
        !/^GH-[1-9]\d*$/.test(job.key) || jobs.filter(j => j.id === id).length !== 1 || holdReason(project, job.key) ||
        job.retry?.nextAt || job.prerequisites?.length || job.mergeApprovalRequired) return skip;
    const cause = planningRejection(job);
    if (!cause) return skip;
    const status = owner?.(project.id, job.key);
    if (status === 'owned') return { basis: 'planningOwned', harper: false };
    if (status !== 'clear') return { basis: 'planningUnclear', harper: false };
    if (competingPlanWork(store, job)) return skip;
    if (inspectRejectedPlan(store, job)) return { basis: 'planningRestart', harper: false };
    if (cause === 'unknown') return { basis: 'planningEvidence', harper: false };
    return { basis: cause === 'worker' ? 'planningWorker' : 'planningHarness', harper: true };
}
