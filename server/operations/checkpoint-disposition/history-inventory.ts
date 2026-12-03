import { canonicalDigest } from '../../github/identity/route-entry';
import { admissionsSince } from '../../store/admission-journal';
import { workLedgerAttribution } from '../../store/work-ledger-continuity';
import type { Store } from '../../store/store';
import { checkpointDigest, instant } from './receipt';

export const retainedSources = ['checkpoint', 'maintenance', 'continuations', 'requests', 'delivery', 'messages',
    'workers', 'claims', 'timings', 'effects', 'events', 'admissions'] as const;
type Source = typeof retainedSources[number];
type Entry = { id: string | number; at?: string; data: unknown };

/** Reads the concrete Store sources named by a historical coverage archive. */
export function historyInventory(store: Store, from: string, through: string) {
    const { state } = store, coordination = state.coordination!;
    const entries = <T extends { id: string }>(rows: T[] | undefined, at?: (row: T) => string, data: (row: T) => unknown = row => row): Entry[] =>
        (rows ?? []).map(row => ({ id: row.id, at: at?.(row), data: data(row) }));
    const table = (name: 'work_claims' | 'queue_timings' | 'effects' | 'events', id: 'id' | 'claim_id', at: string): Entry[] =>
        (store.db.prepare(`SELECT * FROM ${name} ORDER BY ${id}`).all() as { body: string; id?: string | number; claim_id?: string; work_key?: string }[])
            .map(({ body, ...row }) => {
                const data = JSON.parse(body);
                if (!instant.safeParse(data?.[at]).success || row[id] === undefined)
                    throw Error(`Retained ${name} history is unreadable`);
                const source = name === 'work_claims' ? 'claims' : name === 'effects' ? 'effects' : undefined;
                if (source) return { id: row[id], at: data[at], data: { id: row.id, work_key: row.work_key, body: workLedgerAttribution(source, data) } };
                return { id: row[id], at: data[at], data: { ...row, body: data } };
            });
    const sources: Record<Source, Entry[]> = {
        checkpoint: entries(coordination.checkpoints, row => row.requestedAt, checkpointDigest),
        maintenance: entries(state.maintenance?.runs, row => row.requestedAt),
        continuations: entries(coordination.continuations),
        requests: entries(coordination.requests, row => row.requestedAt),
        delivery: entries(state.deliveryQueue, row => row.requestedAt),
        messages: entries(state.messages, row => row.createdAt),
        workers: entries(state.workLog, row => row.startedAt),
        claims: table('work_claims', 'id', 'claimedAt'),
        timings: table('queue_timings', 'claim_id', 'claimedAt'),
        effects: table('effects', 'id', 'createdAt'),
        events: table('events', 'id', 'at'),
        admissions: admissionsSince(store.db, 0).map(row => ({ id: row.seq, at: row.at, data: row })),
    };
    return Object.fromEntries(retainedSources.map(source => {
        if (sources[source].some(row => row.at !== undefined && !instant.safeParse(row.at).success))
            throw Error(`Retained ${source} history has an unreadable timestamp`);
        const scoped = sources[source].filter(row => row.at === undefined || row.at >= from && row.at <= through)
            .sort((a, b) => String(a.id) < String(b.id) ? -1 : String(a.id) > String(b.id) ? 1 : 0);
        return [source, { rows: scoped.length, sha256: canonicalDigest(scoped) }];
    }));
}
