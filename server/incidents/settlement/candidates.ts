import { subjectKey, type Incident, type IncidentSubjectRecord } from '../../../src/contracts/incidents';
import type { SettlementCandidate, SettlementCandidates, SettlementMapping } from '../../../src/contracts/stale-state';
import type { Store } from '../../store/store';
import type { ObservedSubject } from '../candidates';
import type { IncidentLedger } from '../incident-ledger';
import type { OfficeObservation } from '../observe-projects';
import { retainedSubjectKeys, sourceHidden } from '../plan-sync';
import { repairSubject } from '../subject-digest';
import { prepareObservation, type PreparedObservation } from '../sync-incidents';
import { conversationMapping } from './conversation-mapping';
import { historyMapping } from './history-mapping';
import type { Mapping } from './mapping';
import { slackMapping, type SettlementLapsed } from './slack-mapping';

/**
 * What a settlement reads: the ledger, the complete inventory of project stores, a fresh
 * observation of all of them as the scheduler projects them, the process check and the time.
 * Supplied only where settlement is enabled; the live service supplies none (see gate.ts).
 */
export interface SettlementWorld {
    ledger: IncidentLedger;
    stores: ReadonlyMap<string, Store>;
    observe: (now: Date) => OfficeObservation;
    alive: (pid: number) => boolean;
    now: () => Date;
}

/** The one mapping for each subject kind it covers; every other kind is left alone. */
export function mappings(lapsed: SettlementLapsed): { byKind: ReadonlyMap<string, Mapping<never>>; named: ReadonlyMap<SettlementMapping, Mapping<never>> } {
    const all = [slackMapping(lapsed), conversationMapping, historyMapping] as unknown as Mapping<never>[];
    return { byKind: new Map(all.flatMap(mapping => mapping.kinds.map(kind => [kind, mapping] as const))), named: new Map(all.map(mapping => [mapping.mapping, mapping] as const)) };
}

/** A settlement is finalized in the ledger and has since lapsed. */
export const lapsedIn = (ledger: IncidentLedger): SettlementLapsed => actor => !!ledger.get(actor.incident)?.settlements?.some(settlement => settlement.event === actor.event && settlement.settlement === actor.settlement && !!settlement.lapsed);

/** A reading of one incident now: the fresh observation, why the incident as a whole cannot be settled, and each open subject's candidate. */
export interface SettlementReading { prepared: PreparedObservation | null; fault: string | null; candidates: SettlementCandidates }

/**
 * Observes every project afresh, as a sync would, and records nothing. The incident can be settled
 * only when every project was read, none of its sources was frozen, and the fresh observation would
 * change nothing about it: no new stop of the cause in any project, no new episode, nothing cleared
 * except, while finishing a settlement, the subjects its own receipts already settled (`settled`).
 */
export function readSettlement(world: SettlementWorld, incident: Incident, packet: string, settled: ReadonlySet<string> = new Set()): SettlementReading {
    const now = world.now(), open = incident.subjects.filter(subject => subject.status === 'open').sort((a, b) => subjectKey(a).localeCompare(subjectKey(b)));
    const reading = (prepared: PreparedObservation | null, fault: string | null, subjects: SettlementCandidate[]): SettlementReading =>
        ({ prepared, fault, candidates: { incident: incident.id, revision: incident.revision, packet, subjects } });
    const refuseAll = (fault: string) => reading(null, fault, open.filter(subject => !settled.has(subjectKey(subject))).map(subject => ({ ...repairSubject(subject), unsupported: fault })));
    let observation: OfficeObservation;
    try { observation = world.observe(now); } catch (error) { return refuseAll(`the projects could not be observed: ${error instanceof Error ? error.message : String(error)}`); }
    if (observation.unreadable.length) return refuseAll(`project ${observation.unreadable[0].projectId} could not be read`);
    const seen = new Set(observation.observations.map(entry => entry.projectId));
    const missing = [...world.stores.keys()].find(id => !seen.has(id));
    if (missing || seen.size !== world.stores.size) return refuseAll(`project ${missing ?? '?'} was not observed`);
    const prepared = prepareObservation(world.ledger, observation, now, undefined, () => {});
    // A harness cause can gain a subject in any project, even one the ledger has never linked to it.
    if (incident.cause.author === 'harness' && [...world.stores.keys()].some(id => sourceHidden(prepared.frozen, id, incident.cause.source)))
        return refuseAll('a source of this incident could not be read');
    if (retainedSubjectKeys([incident], prepared.frozen, settled).size) return refuseAll('a source of this incident could not be read');
    const drift = driftOf(prepared, incident, settled);
    if (drift) return { ...refuseAll(`the incident no longer stands as the ledger holds it (${drift}); observe it again`), prepared };
    const fresh = prepared.observed.get(incident.fingerprint)?.subjects;
    const { byKind } = mappings(lapsedIn(world.ledger));
    return reading(prepared, null, open.filter(subject => !settled.has(subjectKey(subject))).map(subject => subjectCandidate(subject, fresh?.get(subjectKey(subject)), world, byKind, now)));
}

/**
 * What a fresh observation would change about the incident beyond clearing subjects a settlement's
 * own receipts already settled, or null. A change without an event (a subject's stage, sources or
 * explanation, a research reason) is a change too.
 */
function driftOf(prepared: PreparedObservation, incident: Incident, settled: ReadonlySet<string>): string | null {
    const event = prepared.change.events.find(event => event.incident === incident.id
        && !(event.kind === 'subject-cleared' && settled.has(String(event.body.subject)))
        && !(event.kind === 'research-withdrawn' && settled.size));
    if (event) return `${event.kind}${event.body.subject ? ` ${String(event.body.subject)}` : ''}`;
    const next = prepared.change.incidents.find(candidate => candidate.id === incident.id);
    if (!next) return null;
    if (!settled.size) return 'its saved standing would change';
    const after = new Map(next.subjects.map(subject => [subjectKey(subject), JSON.stringify(subject)]));
    const moved = incident.subjects.find(subject => subject.status === 'open' && !settled.has(subjectKey(subject)) && after.get(subjectKey(subject)) !== JSON.stringify(subject));
    return moved ? `${subjectKey(moved)} would stand differently` : null;
}

/**
 * What the Office would settle for one open subject now, or why not. Refused before any mapping is
 * asked: a subject the fresh observation does not report, a kind no mapping covers, an unconfigured,
 * paused or draining project, a subject whose sources' own parts are not all known, and any explained
 * wait or unsettled write that a source reports now, except the uncertain delivery of a standalone
 * Slack subject, which is exactly what its mapping settles. The mapping then reads the records and
 * their current guards.
 */
export function subjectCandidate(subject: IncidentSubjectRecord, fresh: ObservedSubject | undefined, world: Pick<SettlementWorld, 'stores' | 'alive'>, byKind: ReadonlyMap<string, Mapping<never>>, now: Date): SettlementCandidate {
    const { subject: key, digest } = repairSubject(subject);
    const refuse = (unsupported: string): SettlementCandidate => ({ subject: key, digest, unsupported });
    if (subject.status !== 'open') return refuse('the subject is not open');
    if (!fresh) return refuse('a fresh observation does not report the subject');
    const mapping = byKind.get(subject.kind);
    if (!mapping) return refuse(`no stale-state settlement covers a ${subject.kind} subject`);
    const store = world.stores.get(subject.projectId);
    if (!store) return refuse(`project ${subject.projectId} is not configured in this Office`);
    if (store.state.paused || store.state.draining) return refuse(`project ${subject.projectId} is ${store.state.draining ? 'draining' : 'paused'}`);
    if (subject.carried) return refuse('an earlier aggregate is carried, so what each source said is unknown');
    const parts = Object.entries(fresh.contributions);
    if (!parts.length || fresh.sources.some(source => !fresh.contributions[source])) return refuse("not every source's own part is known");
    const slack = mapping.mapping === 'supersede-slack-delivery';
    if (slack && (fresh.sources.length !== 1 || fresh.sources[0] !== 'slack-delivery')) return refuse('the Slack delivery is part of another stop, which this settlement does not cover');
    for (const [source, part] of parts) {
        if (part!.expected && !(slack && part!.expected === 'uncertain-effect')) return refuse(`${source} reports a ${part!.expected} wait`);
        if (part!.unsettledEffect && !slack) return refuse(`${source} reports an unsettled write`);
    }
    const found = mapping.find({ subject, store, stores: world.stores, now, alive: world.alive });
    return 'unsupported' in found ? refuse(found.unsupported) : { subject: key, digest, mapping: mapping.mapping, records: found.records } as SettlementCandidate;
}
