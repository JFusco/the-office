import type { HistoryRetirementIntent } from '../../../src/contracts/history-retirement';
import type { HistoryRecords, SettlementActor } from '../../../src/contracts/stale-state';
import { projectOutbox } from '../../conversations/outbox';
import { investigationFollowUps } from '../../it/investigations/follow-ups';
import { checkHistoryRetirement, historicalRecordDigest, retireHistoryForIncident } from '../../operations/retire-history';
import type { Store } from '../../store/store';
import type { Mapping } from './mapping';
import { sameActor } from './request';

type Kind = HistoryRecords['target']['kind'];
const STOPPED = ['blocked', 'interrupted'];
const recordsOf = (store: Store, kind: Kind, id: string) => kind === 'maintenance'
    ? store.state.maintenance?.runs.filter(run => run.id === id) ?? []
    : store.state.it?.investigations?.filter(entry => entry.id === id) ?? [];

/** The intent retire-history validates, worded as the Overseer's settlement for the incident, never as Joe's. Its reason stays within 20 to 1,000 characters. */
export function overseerIntent(target: HistoryRecords['target'], incident: string, reason: string): HistoryRetirementIntent {
    const text = `Retired as incomplete history by the Overseer for incident ${incident}: ${reason}`;
    return { acceptIncompleteHistory: true, reason: text.length > 1000 ? `${text.slice(0, 999)}…` : text, targets: [target] };
}

/**
 * `retire-incomplete-history`, for a `maintenance` or `investigation` subject: only the subject's
 * own record, only when retire-history accepts it exactly as it stands (an exhausted inactive Brain
 * maintenance run, a blocked worker diagnosis with a blocked Office fix, or a blocked transient read
 * with its closed claim and saved evidence), its workers positively ended, no claim, no hold, no
 * unsettled write and no retirement of it queued by Joe. A run's checkpoint that repeats the run's
 * own stop goes with it; an independent one that the retirement would hide refuses. The original
 * status, failures, counters, checkpoints and artifacts stay; nothing is completed or retried.
 */
export const historyMapping: Mapping<HistoryRecords> = {
    mapping: 'retire-incomplete-history',
    kinds: ['maintenance', 'investigation'],
    find({ store, subject, alive }) {
        const kind = subject.kind as Kind, rows = recordsOf(store, kind, subject.id);
        if (rows.length !== 1) return { unsupported: `the ${kind} record is not one record in this project` };
        if (rows[0].retirement) return { unsupported: 'the record already carries a historical disposition' };
        const target = { kind, id: subject.id, sha256: historicalRecordDigest(rows[0]) };
        try { checkHistoryRetirement(store, overseerIntent(target, 'inc-0000000000000000', 'eligibility check only'), alive); }
        catch (error) { return { unsupported: `retire-history does not accept it: ${error instanceof Error ? error.message : String(error)}` }; }
        if (kind === 'maintenance') {
            const run = store.state.maintenance!.runs.find(entry => entry.id === subject.id)!;
            const independent = (store.state.coordination?.checkpoints ?? []).find(checkpoint => checkpoint.runId === run.id && STOPPED.includes(checkpoint.status) && checkpoint.detail !== run.error);
            if (independent) return { unsupported: `checkpoint ${independent.id} stopped for its own reason and retiring the run would hide it` };
        }
        return { records: { disposition: 'incomplete-history', target } };
    },
    applied({ store }, records, actor) {
        return sameActor(recordsOf(store, records.target.kind, records.target.id)[0]?.retirement?.actor, actor);
    },
    apply({ store, alive }, records, actor, reason) {
        retireHistoryForIncident(store, overseerIntent(records.target, actor.incident, reason), actor, alive);
    },
    settled({ store, now }, records, actor) {
        const rows = recordsOf(store, records.target.kind, records.target.id), record = rows[0];
        if (rows.length !== 1 || historicalRecordDigest(record) !== records.target.sha256 || record.retirement?.kind !== 'incomplete-history'
            || record.retirement.recordSha256 !== records.target.sha256 || !sameActor(record.retirement.actor, actor)) return false;
        return records.target.kind === 'investigation'
            ? !investigationFollowUps(store).some(followUp => followUp.id === records.target.id)
            : !projectOutbox(store.state, now).some(item => item.status === 'open' && item.id === `maintenance:${records.target.id}`);
    },
};
