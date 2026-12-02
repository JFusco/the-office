import { pmQueueItems } from '../../../../src/work/pm-queue';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { currentOutbox } from '../../../conversations/current-outbox';

export function coverageRows(
    store: Pick<Store, 'db' | 'project' | 'state' | 'clock' | 'activeClaims'>,
    job: TicketJob,
    historical: boolean,
    retired: boolean
) {
    const project = store.project.id,
        pm = 'delivery:' + job.id,
        outbox = 'ticket-job:' + job.id;
    const teamQueue = (store.state.coordination?.jobs ?? []).map((job) => ({ project, projectName: store.project.name, job }));
    const snapshot = { ...store.state, teamQueue };
    const visible = pmQueueItems(snapshot).filter((row) => row.project === project && row.id === pm && row.key === job.key);
    const actions = (retired ? currentOutbox(store) : store.state.outbox).filter((row) => row.id === outbox);
    if (
        visible.length !== (retired ? 0 : 1) ||
        actions.length > 1 ||
        (historical && actions.length !== 1) ||
        actions.some((row) => row.ticket !== job.key || row.role !== 'pm' || row.status !== (retired ? 'resolved' : 'open'))
    )
        throw new Error('The original PM or outbox row cannot be independently verified.');
    return { pm, outbox };
}
