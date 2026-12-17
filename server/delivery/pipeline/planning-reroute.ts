import { isDeepStrictEqual } from 'node:util';
import type { SessionBridge } from '../../workers/session-bridge';
import type { StopReason } from '../../../src/contracts/work';
import type { Finding, TicketJob, WorkApproach } from '../../../src/shared';

export const REROUTE_FINDINGS = 'Resolve new findings before changing the route';
type Evidence = NonNullable<StopReason['planningReroute']>;

export function clearPlanningOwner(view: ReturnType<SessionBridge['forProject']> | undefined, projectId: string, key: string): boolean {
    return view?.fresh === true && view.complete === true && view.project === projectId && view.key === key &&
        view.ownership?.status === 'clear' && Array.isArray(view.ownership.matches) && view.ownership.matches.length === 0;
}

/** Only explicit, open advice can accompany a planning request. Fixed still needs verification. */
export function planningFindings(findings: Finding[], prework: boolean): Evidence {
    const counts = { advisory: 0, blocking: 0, unknown: 0, prework };
    for (const finding of findings) {
        if (finding.status === 'verified') continue;
        if (finding.status !== 'open' || typeof finding.advisory !== 'boolean') counts.unknown++;
        else if (finding.advisory) counts.advisory++;
        else counts.blocking++;
    }
    return counts;
}

export class PlanningRefusal extends Error {
    constructor(readonly evidence: Evidence) { super(REROUTE_FINDINGS); }
}

export function independentPlan(approach: WorkApproach | null | undefined) {
    return approach?.plan === 'reviewed' && approach.review === 'full' &&
        (approach.validation === 'independent-checks' || approach.validation === 'browser');
}

function rejectedDecision(job: TicketJob) {
    const decision = job.decisions?.at(-1);
    return job.stage === 'implement' && job.stop?.kind === 'unclassified' &&
        job.detail === `Error: ${REROUTE_FINDINGS}` && !job.head && !job.pr && !job.steps.length &&
        job.approach?.plan === 'reviewed' && decision?.stage === 'implement' && decision.role === 'developer' &&
        isDeepStrictEqual(decision.approach, job.approach);
}

/** After the developer has actually returned, the existing park and recovery guards own subsequent dispatches. */
export function firstPlanWriter(job: TicketJob) {
    return job.stage === 'implement' && job.steps[0]?.stage === 'plan' && job.steps[1]?.stage === 'plan-review' &&
        job.steps[2]?.stage !== 'implement';
}

/** Ownership and write guards also protect incomplete requests that cannot support a fault diagnosis. */
export function protectedPlanning(job: TicketJob) {
    if (job.stop?.planningHold) return true;
    if (job.head || job.pr || !['implement', 'review'].includes(job.stage)) return false;
    const initial = job.steps[0];
    if (initial?.stage === 'plan') {
        const latest = job.steps.at(-1);
        return job.steps.length <= 2 || job.steps[1]?.stage !== 'plan-review' || job.steps[2]?.stage !== 'implement' ||
            job.stage === 'implement' && latest?.stage === 'implement' && latest.result.outcome === 'reroute';
    }
    return !!job.stop?.planningReroute || rejectedDecision(job) ||
        initial?.stage === 'implement' && initial.result.outcome === 'reroute' && initial.result.approach?.plan === 'reviewed' &&
        (job.steps.length === 1 && job.status === 'blocked' ||
            job.status === 'cancelled' && job.steps.length === 2 && job.steps[1].stage === 'external-delivery-readback');
}

/** A diagnosis, never a replay grant. The old veto kept the approach but discarded the findings.
 * Only a regression retaining an advisory-only rejection can prove a harness error. */
export function planningRejection(job: TicketJob): 'worker' | 'harness' | 'unknown' | undefined {
    if (job.status !== 'blocked' || job.stop?.planningHold || !rejectedDecision(job)) return;
    const counts = job.stop?.planningReroute;
    if (!counts || counts.prework !== true || !independentPlan(job.approach) ||
        ![counts.advisory, counts.blocking, counts.unknown].every(n => Number.isSafeInteger(n) && n >= 0) ||
        counts.unknown) return 'unknown';
    if (counts.blocking) return 'worker';
    return counts.advisory ? 'harness' : 'unknown';
}
