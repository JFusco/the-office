import { workKey } from '../../src/contracts/work';
import { writerOutbox } from '../conversations/writer-outbox';
import { LANES } from '../incidents/observe-projects';
import { stoppedRecord } from '../incidents/sources/stopped-record';
import { deliveryTeamQueue } from './delivery-team-queue';
import type { Offices } from './offices';

/** Read explicitly on demand, never on the event stream. These sets overlap. A write without
 * a matching work reference remains visible, with no guess as to which job it belongs to. */
export function officeDiagnostics(offices: Pick<Offices, 'get' | 'projection' | 'sessions'>, project: string) {
    const entry = offices.get(project), { store } = entry;
    const delivery = offices.projection(entry);
    const outbox = writerOutbox(store, store.state, deliveryTeamQueue(store, delivery, offices.sessions));
    const work = LANES.flatMap(lane => (lane === 'delivery' ? delivery : offices.projection(entry, lane))
        .filter(item => item.eligibility.state !== 'terminal')
        .map(({ work, stage, eligibility }) => {
            const record = stoppedRecord(store.state, work, stage);
            const stopKind = record?.standing === 'stopped' ? record.kind : '';
            return { lane, work, stage, state: eligibility.state, actor: eligibility.owner,
                cause: stopKind || eligibility.cause || null, episode: record?.episode || null, head: record?.head || null,
                nextCheckAt: eligibility.nextCheckAt, evidence: eligibility.reason,
                nextAction: eligibility.state === 'runnable' ? 'Await scheduler claim' : eligibility.state === 'running' ? 'Observe stage result'
                    : eligibility.state === 'waiting' ? 'Recheck the wait condition' : 'Review the stop' };
        }));
    const keys = new Set(work.map(item => workKey(item.work)));
    const writes = store.db.prepare("SELECT id, work_key, status FROM effects WHERE status IN ('dispatching', 'uncertain') ORDER BY id")
        .all() as { id: string; work_key: string; status: string }[];
    const reads = ['refresh', 'poll'].map(action => {
        const request = store.state.coordination?.requests?.filter(item => item.action === action && !['queued', 'working'].includes(item.status)).at(-1);
        const saved = request?.observation;
        const observation = saved && saved.request === request?.id ? saved : null;
        return { action, request: request?.id ?? null, status: request?.status ?? null, outcome: observation?.outcome ?? 'unknown', observation };
    });
    return {
        project, reads, work, active: store.activeClaims().map(({ work, stage, status, id }) => ({ work, stage, status, claim: id })),
        queued: work.filter(item => item.state === 'runnable').map(item => item.work),
        waits: work.filter(item => item.state === 'waiting' || item.state === 'blocked').map(item => item.work),
        outbox: outbox.filter(item => item.status !== 'resolved').map(({ id, status, ticket, role, nextAction }) => ({ id, status, ticket, role, nextAction })),
        unresolvedWrites: writes.map(({ id, work_key, status }) => ({ id, workKey: work_key, status, matchesActiveWorkKey: keys.has(work_key) })),
    };
}
