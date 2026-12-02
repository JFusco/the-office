import { activeImplementRefusal, refusalDetail } from '../../src/work/implement-refusal';
import { parkedProviderWait } from '../../src/work/work-summary';
import type { HumanAction, OfficeSnapshot } from '../../src/shared';
import type { Store } from '../store/store';
import { currentOutbox } from './current-outbox';

/** Team-monitored waits belong to the served outbox. They do not create reply targets. */
export function writerOutbox(store: Store, state: OfficeSnapshot, teamQueue: NonNullable<OfficeSnapshot['teamQueue']>): HumanAction[] {
    const items = teamQueue.filter(row => row.project === store.project.id);
    const views = new Map(items.map(({ job, writerRecovery }) => [job.id + ':' + job.stage, writerRecovery]));
    const outbox = currentOutbox(store, state, job => views.get(job.id + ':' + job.stage));
    const candidates = items.filter(({ job }) => job.status !== 'cancelled');
    // Keep the existing action when a historical job makes the order for this ticket unknown.
    const undated = new Set(candidates.filter(({ job }) => !job.requestedAt).map(({ job }) => job.key));
    const latest = new Map(candidates.filter(({ job }) => !undated.has(job.key))
        .sort((a, b) => a.job.requestedAt.localeCompare(b.job.requestedAt))
        .map(({ job }) => [job.key, job.id]));
    for (const { job, writerRecovery } of items) {
        if (latest.get(job.key) !== job.id) continue;
        const refusal = parkedProviderWait(job) && activeImplementRefusal(job);
        if (!refusal && !writerRecovery?.queuedWait) continue;
        const id = `ticket-job:${job.id}`;
        const note: HumanAction = {
            id, ticket: job.key, role: 'pm', url: job.prUrl,
            title: refusal ? `${job.key} is waiting on a prerequisite` : `${job.key} is waiting for an eligible writer`,
            detail: refusal ? refusalDetail(refusal) : writerRecovery!.detail,
            nextAction: refusal ? job.parked!.instruction : writerRecovery!.next,
            status: 'watching', createdAt: job.requestedAt, updatedAt: job.updatedAt || job.requestedAt,
        };
        const existing = outbox.findIndex(item => item.id === id);
        if (existing >= 0) outbox[existing] = note;
        else outbox.unshift(note);
    }
    return outbox;
}
