import type { Coordination, MergeNotice, TicketJob, OfficeSnapshot } from '../../src/shared';
import { hasBackgroundAuthority } from './settings';

export const runtimeOnly = (state: Coordination) => state.backgroundActivatedAt === null && !!state.triage;

export function jobMayRun(state: Coordination, job: TicketJob) {
    return !runtimeOnly(state) || !!job.triageEffect || job.admission?.kind === 'manual';
}

export function noticeMayRun(state: Coordination, notice: Pick<MergeNotice, 'kind' | 'id' | 'deliveryId' | 'key'>) {
    return hasBackgroundAuthority(state) || !runtimeOnly(state) || notice.kind === 'goal' || notice.kind === 'maintenance' ||
        !!notice.deliveryId && !!state.jobs?.some(job => job.id === notice.deliveryId && job.key === notice.key && jobMayRun(state, job));
}

export function scheduledAuthority(state: Coordination, kind: string, id: string, snapshot?: OfficeSnapshot) {
    if (kind === 'intake') {
        const review = state.listener.reviews.find(row => row.id === id);
        return !state.triage || review?.workRequested !== 'automatic';
    }
    if (!runtimeOnly(state)) return true;
    if (kind === 'notice') {
        const notice = state.notices?.entries.find(row => row.id === id);
        return !!notice && noticeMayRun(state, notice);
    }
    if (kind === 'checkpoint' || kind === 'continuation' || kind === 'followup' || kind === 'recovery') return false;
    if (kind === 'delivery') {
        const job = state.jobs?.find(row => row.id === id);
        if (job) return jobMayRun(state, job);
        if (!snapshot) return false;
        const request = snapshot.deliveryQueue?.find(row => row.id === id);
        if (request) return !!request.triage || request.operator === true;
        const ticket = snapshot.tickets.find(row => 'ticket:' + row.key === id);
        return !!ticket?.triageAssignee || !!ticket && !!snapshot.deliveryQueue?.some(row => row.key === ticket.key && row.operator && row.status === 'completed');
    }
    return true;
}
