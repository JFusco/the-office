import { subjectKey, type Incident, type IncidentEvent, type IncidentSettlement } from '../../src/contracts/incidents';
import type { Store } from '../store/store';
import { eventId } from './event-id';
import type { IncidentChange, IncidentLedger } from './incident-ledger';
import type { OfficeObservation } from './observe-projects';
import { frozenKey } from './plan-sync';
import type { SettlementGate } from './settlement/gate';
import { sameActor } from './settlement/request';
import { repairSubject } from './subject-digest';
import { prepareObservation, type PreparedObservation } from './sync-incidents';
import { nextState } from './transitions';

/** A still-active Overseer conversation resolution whose bound reply, on a readable project, is no longer an answer with certain receipts. */
function brokenReply(settlement: IncidentSettlement, incident: string, stores: ReadonlyMap<string, Store>, frozen: ReadonlySet<string>): string | null {
    for (const entry of settlement.subjects) {
        if (entry.mapping !== 'reconcile-conversation') continue;
        const { original, reply } = entry.records, source = stores.get(original.project), target = stores.get(reply.project);
        const message = source?.state.messages.find(candidate => candidate.id === original.id);
        if (!message?.resolvedBy || !sameActor(message.resolvedBy.actor, { incident, event: settlement.event, settlement: settlement.settlement })) continue;
        if (!target || frozen.has(frozenKey(reply.project, '*'))) continue;
        const saved = target.state.messages.find(candidate => candidate.id === reply.id);
        // A reply that is gone is unavailable evidence, not proof the answer failed.
        if (saved && (saved.status !== 'answered' || saved.receipts.some(receipt => receipt.uncertain || !receipt.verified))) return `${entry.subject}: the reply its resolution rests on is no longer a certain answer`;
    }
    return null;
}

/**
 * Why the incident's standing settlement no longer holds, or null while it does. It settled
 * particular stops: another stop of the cause, a covered subject that stopped again or stands
 * differently, a fresh readable sighting of a covered alert, or the positively failed reply of a
 * conversation resolution it still holds, is evidence the source is not settled. A covered
 * subject that cleared, or a valid resolution recorded since, is what the settlement was for; a
 * source that could not be read proves nothing.
 */
export function housekeepingLapse(incident: Incident, prepared: Pick<PreparedObservation, 'sighted' | 'frozen'>, stores: ReadonlyMap<string, Store>): string | null {
    const settlement = incident.settlements?.at(-1);
    if (!settlement || settlement.lapsed) return null;
    const covered = new Map(settlement.subjects.map(subject => [subject.subject, subject.digest]));
    for (const subject of incident.subjects) {
        if (subject.status !== 'open') continue;
        const key = subjectKey(subject);
        if (!covered.has(key)) return `${key} stopped after the settlement and was not part of it`;
        if (covered.get(key) !== repairSubject(subject).digest) return `${key} stopped again or stands differently than when it was settled`;
        if (prepared.sighted.has(key)) return `${key} is still reported: its source is not settled`;
    }
    return brokenReply(settlement, incident.id, stores, prepared.frozen);
}

/**
 * Returns every housekept incident whose settlement no longer holds to `observed`, once, with the
 * reason on record and the settlement kept, marked as lapsed. Writes only the ledger: the settled
 * records keep their receipts. `prepared` is the observation pass just recorded.
 */
export function invalidateHousekeeping(ledger: IncidentLedger, prepared: Pick<PreparedObservation, 'sighted' | 'frozen'>, stores: ReadonlyMap<string, Store>, now: Date): string[] {
    const lapsed: string[] = [], at = now.toISOString();
    for (const incident of ledger.inState('housekept')) {
        const reason = housekeepingLapse(incident, prepared, stores), settlement = incident.settlements?.at(-1);
        if (!reason || !settlement) continue;
        const state = nextState(incident.state, 'housekeeping-lapsed'), revision = incident.revision + 1;
        const event: IncidentEvent = { id: eventId(incident.id, 'housekeeping-lapsed', settlement.event), incident: incident.id, at, kind: 'housekeeping-lapsed', body: { settlement: settlement.event, reason, from: incident.state, to: state, revision } };
        ledger.record({ events: [event], incidents: [{ ...incident, state, revision, settlements: [...incident.settlements!.slice(0, -1), { ...settlement, lapsed: { event: event.id, reason, at } }] }] });
        lapsed.push(incident.id);
    }
    return lapsed;
}

/**
 * One observation pass as a sync records it, and then, only while the settlement gate is open, the
 * lapse of housekept incidents from that same pass's sightings, also when the pass changed nothing.
 * The live service does not call this: it keeps its ordinary observation (service-ticks.ts), and
 * the shipped gate is closed.
 */
export function observeWithHousekeeping(ledger: IncidentLedger, observation: OfficeObservation, stores: ReadonlyMap<string, Store>, gate: SettlementGate, now: Date): { change: IncidentChange; lapsed: string[] } {
    const prepared = prepareObservation(ledger, observation, now, undefined, () => {});
    ledger.record(prepared.change);
    return { change: prepared.change, lapsed: gate().open ? invalidateHousekeeping(ledger, prepared, stores, now) : [] };
}
