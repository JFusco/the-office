import type { AssignmentReview, Coordination, MergeNotice, TicketJob, OfficeSnapshot, Ticket } from '../../src/shared';
import { hasBackgroundAuthority } from './settings';

export const runtimeOnly = (state: Coordination) => state.backgroundActivatedAt === null && !!state.triage;

export function jobMayRun(state: Coordination, job: TicketJob) {
    return !runtimeOnly(state) || !!job.triageEffect || job.admission?.kind === 'manual' ||
        !!job.operatorReviewId && job.existingPR === true && job.admission?.kind === 'linked-pr' &&
        job.admission.jobId === job.id && job.admission.key === job.key && job.admission.reference === job.prUrl;
}

/** The tickets a runtime-only project may act on: those with a job it may run. Undefined with background authority, where every ticket qualifies. */
export function runnableTickets(state: Coordination): Set<string> | undefined {
    return runtimeOnly(state) ? new Set((state.jobs ?? []).filter(job => jobMayRun(state, job)).map(job => job.key)) : undefined;
}

export function jiraPilotAdmission(snapshot: OfficeSnapshot, ticket: Ticket) {
    if (!ticket.pilot || !ticket.runId) return;
    return snapshot.deliveryQueue?.find(request => request.action === 'start-pilot' && request.key === ticket.key &&
        request.pilotRunId === ticket.runId && request.status === 'completed' &&
        (request.operator === true || !!request.triage && request.triage.assignee === ticket.triageAssignee));
}

export function noticeMayRun(state: Coordination, notice: Pick<MergeNotice, 'kind' | 'deliveryId' | 'key' | 'prUrl' | 'mergeCommit'>, snapshot?: OfficeSnapshot) {
    if (hasBackgroundAuthority(state) || !runtimeOnly(state) || notice.kind === 'goal' || notice.kind === 'maintenance') return true;
    if (!notice.deliveryId) return false;
    if (snapshot?.project?.provider === 'azure') {
        const ticket = snapshot.tickets.find(row => row.key === notice.key);
        return !!ticket && jiraPilotAdmission(snapshot, ticket)?.id === notice.deliveryId &&
            snapshot.azure.prs.some(pr => pr.id === ticket.prId && pr.status === 'completed' &&
                pr.url === notice.prUrl && pr.mergeCommit === notice.mergeCommit);
    }
    return !!state.jobs?.some(job => job.id === notice.deliveryId && job.key === notice.key && jobMayRun(state, job));
}

export function operatorIntakeRecheck(review: AssignmentReview) {
    return !!review.operatorRecheckAt;
}

export function scheduledAuthority(state: Coordination, kind: string, id: string, snapshot?: OfficeSnapshot) {
    if (kind === 'intake') {
        const review = state.listener.reviews.find(row => row.id === id);
        if (!review) return false;
        if (!state.triage && !state.triageUnavailable) return true;
        return review.workRequested === 'manual' || operatorIntakeRecheck(review) ||
            !runtimeOnly(state) && review.workRequested !== 'automatic';
    }
    if (!runtimeOnly(state)) return true;
    if (kind === 'notice') {
        const notice = state.notices?.entries.find(row => row.id === id);
        return !!notice && noticeMayRun(state, notice, snapshot);
    }
    if (kind === 'checkpoint' || kind === 'continuation' || kind === 'followup' || kind === 'recovery') return false;
    if (kind === 'delivery') {
        const job = state.jobs?.find(row => row.id === id);
        if (job) return jobMayRun(state, job);
        if (!snapshot) return false;
        const request = snapshot.deliveryQueue?.find(row => row.id === id);
        if (request?.action === 'start-pilot') return !request.pilotRunId && (!!request.triage || request.operator === true);
        if (request) {
            const current = snapshot.tickets.find(row => row.key === request.key);
            if (request.action === 'continue-saved-implementation') {
                const approved = request.implementationContinuation;
                return !!current && approved?.acknowledgeUncertainHistory === true &&
                    approved.proof.key === current.key && approved.proof.runId === current.runId &&
                    !!jiraPilotAdmission(snapshot, current);
            }
            return !!current?.pilot && !!current.runId && current.runId === request.pilotRunId &&
                (request.operator === true || !!request.pilotAdmissionId && jiraPilotAdmission(snapshot, current)?.id === request.pilotAdmissionId);
        }
        const ticket = snapshot.tickets.find(row => 'ticket:' + row.key === id);
        return !!ticket && !!jiraPilotAdmission(snapshot, ticket);
    }
    return true;
}
