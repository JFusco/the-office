import { activeImplementRefusal, refusalDetail } from '../../src/work/implement-refusal';
import { parkedProviderWait } from '../../src/work/work-summary';
import type { HumanAction, OfficeSnapshot } from '../../src/shared';
import { majorReservation } from '../delivery/intake/dependency-bots/major-reservation';
import type { Store } from '../store/store';
import { currentOutbox } from './current-outbox';

/** Overlay scheduler evidence on the served tray only. Keep historical rows and saved timestamps intact. */
export function writerOutbox(store: Store, state: OfficeSnapshot, teamQueue: NonNullable<OfficeSnapshot['teamQueue']>): HumanAction[] {
    const items = teamQueue.filter(row => row.project === store.project.id);
    const views = new Map(items.map(({ job, writerRecovery }) => [job.id + ':' + job.stage, writerRecovery]));
    const outbox = currentOutbox(store, state, job => views.get(job.id + ':' + job.stage));
    const candidates = items.filter(({ job }) => job.status !== 'cancelled');
    // With no reliable ordering, preserve the saved actions instead of replacing them with a wait.
    const undated = new Set(candidates.filter(({ job }) => !job.requestedAt).map(({ job }) => job.key));
    const latest = new Map(candidates.sort((a, b) => (a.job.requestedAt || '').localeCompare(b.job.requestedAt || ''))
        .map(({ job }) => [job.key, job.id]));
    for (const { job, writerRecovery, progress } of candidates) {
        if (undated.has(job.key) && candidates.some(row => row.job.key === job.key && row.job.id !== job.id)) continue;
        const id = 'ticket-job:' + job.id;
        const existing = outbox.find(item => item.id === id);
        if (latest.get(job.key) !== job.id || job.mergeApprovalRequired) {
            if (existing) existing.status = 'resolved';
            continue;
        }
        const refusal = parkedProviderWait(job) && activeImplementRefusal(job);
        const writerWait = writerRecovery?.queuedWait;
        // Only surface ordinary work if it already has a stop or an associated conversation.
        if (!refusal && !writerWait && (!progress || !existing && !job.stop && !job.retry?.binding &&
            !job.parked && !progress.request && !state.messages.some(m => m.actionId === id))) continue;
        const stopped = progress?.state === 'blocked';
        const preserve = stopped && existing?.status === 'open';
        const detail = refusal ? refusalDetail(refusal) : writerWait ? writerRecovery.detail :
            preserve ? existing.detail : job.detail;
        const next = refusal ? job.parked!.instruction : writerWait ? writerRecovery.next :
            progress?.next || (preserve && existing.nextAction);
        const note: HumanAction = {
            id, ticket: job.key, role: 'pm', url: job.prUrl,
            title: refusal ? job.key + ' is waiting on a prerequisite' : writerWait ? job.key + ' is waiting for an eligible writer' :
                preserve ? existing.title : job.key + ' · ' + progress!.phase,
            detail, ...(next && { nextAction: next }), ...(progress && { delivery: progress }),
            status: progress?.state === 'passed' ? 'resolved' : stopped && (preserve || progress.decision) ? 'open' : 'watching',
            createdAt: existing?.createdAt || job.requestedAt, updatedAt: job.updatedAt || existing?.updatedAt || job.requestedAt,
        };
        if (existing) outbox[outbox.indexOf(existing)] = note;
        else outbox.unshift(note);
    }
    // A wait can replace the stop after reservationOutbox ran. Fold its observation into the same
    // live job here, leaving an independent decision and any ambiguous reservation on their own.
    const covered = new Set<string>();
    for (const record of state.coordination?.adoptions || []) {
        const matches = candidates.filter(({ job }) => job.pr === record.pr && job.existingPR && job.prUrl === record.url && job.key === 'GH-' + record.issue);
        if (matches.length !== 1) continue;
        const { job } = matches[0];
        const reservation = majorReservation(state, record);
        if (record.majorBranch && (!reservation || reservation.conflict || reservation.job?.id !== job.id)) continue;
        const target = outbox.find(a => a.id === 'ticket-job:' + job.id && a.status !== 'resolved');
        if (!target) continue;
        for (const item of outbox) {
            if (item.status === 'resolved' || item.ticket !== job.key) continue;
            if (item.id === 'major-reservation:' + record.pr && item.status === 'watching')
                target.detail = [target.detail, item.title + '.', item.detail, item.nextAction].filter(Boolean).join(' ');
            else if (item.id === 'dependabot:' + record.pr)
                target.detail = [target.detail, item.detail].filter(Boolean).join(' ');
            else continue;
            covered.add(item.id);
        }
    }
    return outbox.filter(item => !covered.has(item.id));
}
