import { activeImplementRefusal, refusalDetail } from '../../src/work/implement-refusal';
import { compareDeliveryJobs } from '../../src/contracts/ticket-progress';
import { mergeApprovalActionable, parkedProviderWait } from '../../src/work/work-summary';
import type { HumanAction, OfficeSnapshot } from '../../src/shared';
import { majorReservation } from '../delivery/intake/dependency-bots/major-reservation';
import type { Store } from '../store/store';
import { currentOutbox } from './current-outbox';
import { matchingAdoptionDelivery } from './reservation-outbox';

/** Overlay scheduler evidence on the served tray only. Keep historical rows and saved timestamps intact. */
export function writerOutbox(store: Store, state: OfficeSnapshot, teamQueue: NonNullable<OfficeSnapshot['teamQueue']>): HumanAction[] {
    const items = teamQueue.filter(row => row.project === store.project.id);
    const views = new Map(items.map(({ job, writerRecovery }) => [job.id + ':' + job.stage, writerRecovery]));
    const waits = new Set(items.filter(({ job, writerRecovery, progress }) => !mergeApprovalActionable(job) &&
        (writerRecovery?.queuedWait || progress && progress.state !== 'blocked')).map(({ job }) => 'ticket-job:' + job.id));
    const outbox = currentOutbox(store, state, job => views.get(job.id + ':' + job.stage),
        { keepAdoptionSeparate: id => waits.has(id) });
    const candidates = items.filter(({ job }) => job.status !== 'cancelled');
    // With no reliable ordering, preserve the saved actions instead of replacing them with a wait.
    const undated = new Set(candidates.filter(({ job }) => !job.requestedAt).map(({ job }) => job.key));
    const latest = new Map(candidates.sort((a, b) => compareDeliveryJobs(a.job, b.job))
        .map(({ job }) => [job.key, job.id]));
    for (const { job, writerRecovery, progress } of candidates) {
        if (undated.has(job.key) && candidates.some(row => row.job.key === job.key && row.job.id !== job.id)) continue;
        const id = 'ticket-job:' + job.id;
        const existing = outbox.find(item => item.id === id);
        const superseded = latest.get(job.key) !== job.id;
        if (superseded) {
            const approval = outbox.find(item => item.id === 'merge-approval:' + job.id);
            if (approval) approval.status = 'resolved';
        }
        if (superseded || mergeApprovalActionable(job)) {
            if (existing) existing.status = 'resolved';
            continue;
        }
        const refusal = parkedProviderWait(job) && activeImplementRefusal(job);
        const writerWait = writerRecovery?.queuedWait;
        // A decision can come from the scheduler even without a saved stop or conversation.
        if (!refusal && !writerWait && (!progress || !progress.decision && !existing && !job.stop && !job.retry?.binding &&
            !job.parked && !progress.request && !state.messages.some(m => m.actionId === id))) continue;
        const stopped = progress?.state === 'blocked';
        const preserve = stopped && existing?.status === 'open';
        const reservationDetail = existing?.status !== 'resolved' ? existing?.reservationDetail : undefined;
        const detail = job.status === 'completed' && stopped ? progress.cause || '' :
            refusal ? refusalDetail(refusal) : writerWait ? writerRecovery.detail :
            preserve ? existing.detail : progress?.state === 'waiting' || progress?.state === 'queued' ? '' : job.detail;
        const next = refusal ? job.parked!.instruction : writerWait ? writerRecovery.next :
            progress?.next || (preserve && existing.nextAction);
        const note: HumanAction = {
            id, ticket: existing?.ticket ?? job.key, role: 'pm', url: job.prUrl,
            title: refusal ? job.key + ' is waiting on a prerequisite' : writerWait ? job.key + ' is waiting for an eligible writer' :
                preserve ? existing.title : job.key + ' · ' + progress!.phase,
            detail: preserve ? detail : [detail, reservationDetail].filter(Boolean).join('\n'),
            ...(reservationDetail && { reservationDetail }),
            ...(preserve && existing.adoptionDecision && { adoptionDecision: true }),
            ...(next && { nextAction: next }), ...(progress && { delivery: progress }),
            status: progress?.state === 'passed' ? 'resolved' : stopped && (preserve || progress.decision) ? 'open' : 'watching',
            createdAt: existing?.createdAt || job.requestedAt,
            updatedAt: reservationDetail ? existing!.updatedAt : job.updatedAt || existing?.updatedAt || job.requestedAt,
        };
        if (existing) outbox[outbox.indexOf(existing)] = note;
        else outbox.unshift(note);
    }
    // A wait can replace the stop after reservationOutbox ran. Fold its observation into the same
    // live job here, leaving an independent decision and any ambiguous reservation on their own.
    const covered = new Set<string>();
    const jobs = candidates.map(({ job }) => job);
    for (const record of state.coordination?.adoptions || []) {
        const job = matchingAdoptionDelivery(record, jobs);
        if (!job) continue;
        const reservation = majorReservation(state, record);
        if (record.majorBranch && (!reservation || reservation.conflict || reservation.job?.id !== job.id)) continue;
        const target = outbox.find(a => a.id === 'ticket-job:' + job.id && a.status !== 'resolved');
        if (!target) continue;
        // The reservation projection can combine the decision before this pass, even when the
        // earlier question was only visible in the served tray. Keep its original conversation.
        const id = 'dependabot:' + record.pr;
        if (record.majorBranch && target.adoptionDecision && !outbox.some(item => item.id === id)) {
            const question = state.messages.find(message => message.actionId === id && message.from === 'human');
            if (question) outbox.push({
                id, ticket: question.ticket, role: 'pm', url: record.url, status: 'resolved',
                title: `Earlier question about PR #${record.pr}`, detail: record.detail,
                createdAt: question.createdAt, updatedAt: question.createdAt,
            });
        }
        for (const item of outbox) {
            if (item.status === 'resolved' || item.ticket && item.ticket !== job.key) continue;
            const adoption = item.id === 'dependabot:' + record.pr;
            const observation = item.id === 'major-reservation:' + record.pr && item.status === 'watching';
            if (!adoption && !observation) continue;
            if (adoption && item.status === 'open' && item.adoptionDecision && target.status !== 'open') continue;
            const reservationDetail = observation ? [item.title + '.', item.detail, item.nextAction].filter(Boolean).join(' ') :
                item.reservationDetail;
            const stopDetail = item.reservationDetail ? item.detail.slice(0, -(item.reservationDetail.length + 1)) : item.detail;
            if (reservationDetail && !target.reservationDetail) {
                target.reservationDetail = reservationDetail;
                target.detail = [target.detail, reservationDetail].filter(Boolean).join('\n');
                target.updatedAt = item.updatedAt;
            }
            if (adoption && item.status === 'open' && target.status !== 'open') {
                if (reservationDetail) {
                    item.detail = stopDetail;
                    delete item.reservationDetail;
                }
                continue;
            }
            if (adoption) {
                target.detail = [target.detail, stopDetail].filter(Boolean).join('\n');
                if (item.status === 'open') target.adoptionDecision = true;
                if (state.messages.some(message => message.actionId === item.id)) {
                    item.status = 'resolved';
                    continue;
                }
            }
            covered.add(item.id);
        }
    }
    return outbox.filter(item => !covered.has(item.id));
}
