import { subjectKey, type EvidencePacket, type Incident, type IncidentEvent, type IncidentSettlement } from '../../src/contracts/incidents';
import type { SettlementProposal, SubjectSettlement } from '../../src/contracts/stale-state';
import { canonical } from './canonical-json';
import { replayed, type Recorded } from './record-event';
import { lapsedIn, mappings, readSettlement, type SettlementWorld } from './settlement/candidates';
import type { MappingContext } from './settlement/mapping';
import { SettlementPartial, SettlementRefused } from './settlement/outcome';
import { settlementReceipts } from './settlement/receipts';
import { settlementActor, settlementRequest } from './settlement/request';
import { repairSubject } from './subject-digest';
import { nextState } from './transitions';

/** The records a subject's settlement writes, as `project/kind/id`, the way receipts name them. */
function recordKeys(projectId: string, entry: SubjectSettlement): string[] {
    if (entry.mapping === 'supersede-slack-delivery') return entry.records.supersessions.map(row => `${projectId}/slack-delivery/${row.original.id}`);
    if (entry.mapping === 'reconcile-conversation') return [`${entry.records.original.project}/message/${entry.records.original.id}`];
    return [`${projectId}/${entry.records.target.kind}/${entry.records.target.id}`];
}
const message = (error: unknown) => error instanceof Error ? error.message : String(error);

/**
 * Settles the alert sources of a stale incident as the repair runner proposed them, and records
 * that the incident is `housekept` (Overseer phase 8). Nothing is sent, deleted, retried or resumed,
 * and no defect is claimed repaired.
 *
 * 1. The same event sent again returns what was saved, also after it lapsed; the same ID with other
 *    content is refused.
 * 2. Every project's receipts are read, whatever the proposal names. A receipt of this event for
 *    another request or record refuses it. Another event of this incident that committed records
 *    but was never recorded in the ledger refuses a fresh one: that settlement is finished by its
 *    own proposal first.
 * 3. A first send must be made at the incident's revision, while it is eligible for research, from a
 *    state that may be housekept, on the evidence packet as it stands and its verified release, and
 *    must cover exactly the open subjects, each as it stands. A fresh observation of every project
 *    must change nothing about the incident, and every subject's records must be exactly what the
 *    Office would settle now (see settlement/candidates.ts). All of it is checked before any write.
 * 4. Inside one transaction of each writing project, in project order, its whole admission is read
 *    again (a fresh observation, its state, every source's part, the mapping's guards), then its
 *    records are written through the source's own entry point and read back. A refusal before the
 *    first commit leaves every store and the ledger as they were; one after it is a partial
 *    settlement.
 * 5. After every commit, every mapping is read back and the projects are observed again: each
 *    covered source must have cleared and no new stop of the cause may need coverage. Only then is
 *    one `stale-state-settled` event recorded with the `housekept` projection, at the revision
 *    current then.
 *
 * Project stores come first: the receipt on a record is what proves it was settled. The same
 * proposal sent again after a partial settlement skips what its receipts show was written, reads
 * those proofs back, and checks every remaining target before writing any of it. Drift that
 * observation explains by clearing the committed subjects is accepted; anything else is reported
 * as partial and nothing more is written.
 */
export function settleStaleState(world: SettlementWorld, incidentId: string, proposal: SettlementProposal, packetOf: (incident: Incident) => EvidencePacket): Recorded {
    const { ledger, stores } = world, request = settlementRequest(proposal), write = { kind: 'stale-state-settled' as const, ...request };
    const again = replayed(ledger, incidentId, proposal.eventId, proposal.expectedRevision, write);
    if (again) return again;
    const incident = ledger.get(incidentId);
    if (!incident) throw new SettlementRefused(`No such incident: ${incidentId}`);
    const actor = settlementActor(incidentId, proposal), now = world.now(), { named } = mappings(lapsedIn(ledger));
    const held = new Map(incident.subjects.map(subject => [subjectKey(subject), subject]));
    const plan = proposal.settlements.map(entry => {
        const subject = held.get(entry.subject), store = subject && stores.get(subject.projectId);
        if (!subject || !store) throw new SettlementRefused(`${entry.subject} is not a subject of incident ${incidentId} in a configured project`);
        const context: MappingContext = { subject, store, stores, now, alive: world.alive }, mapping = named.get(entry.mapping)!;
        return { entry, subject, context, mapping, applied: mapping.applied(context, entry.records as never, actor) };
    });

    // 2. Receipts, wherever they were written.
    const receipts = settlementReceipts(stores), proposed = new Set(plan.flatMap(step => recordKeys(step.subject.projectId, step.entry)));
    for (const receipt of receipts.filter(receipt => receipt.actor.event === proposal.eventId))
        if (receipt.actor.incident !== incidentId || receipt.actor.settlement !== actor.settlement || !proposed.has(`${receipt.projectId}/${receipt.kind}/${receipt.id}`))
            throw new SettlementRefused(`Event ${proposal.eventId} already settled another request or other records; it cannot be reused`);
    const unfinished = receipts.filter(receipt => receipt.actor.incident === incidentId && receipt.actor.event !== proposal.eventId && !ledger.event(receipt.actor.event));
    if (unfinished.length)
        throw new SettlementRefused(`Settlement ${unfinished[0].actor.event} of incident ${incidentId} is unfinished (committed: ${unfinished.slice(0, 10).map(receipt => `${receipt.projectId}/${receipt.kind}/${receipt.id}`).join(', ')}); finish it with its own proposal first`);

    const committed = plan.filter(step => step.applied), finishing = committed.length > 0;
    const partial = (reason: string, refused = plan.filter(step => !step.applied).map(step => ({ subject: step.entry.subject, reason }))) =>
        new SettlementPartial(`Settlement ${proposal.eventId} is partial: ${reason}`, { event: proposal.eventId, committed: committed.map(step => ({ subject: step.entry.subject, mapping: step.entry.mapping })), refused });
    const refuse = (reason: string) => finishing ? partial(reason) : new SettlementRefused(reason);

    // 3. Admission, everything read before anything is written.
    const packet = packetOf(incident);
    if (packet.release.status !== 'verified' || packet.release.commit !== proposal.basis.release.commit || packet.release.manifestDigest !== proposal.basis.release.manifestDigest)
        throw refuse('the running release is not the verified release the proposal was formed on');
    try { nextState(incident.state, 'stale-state-settled'); } catch (error) { throw refuse(message(error)); }
    const open = incident.subjects.filter(subject => subject.status === 'open').map(repairSubject), digests = new Map(proposal.settlements.map(entry => [entry.subject, entry.digest]));
    if (!finishing) {
        if (incident.revision !== proposal.expectedRevision) throw refuse(`Incident ${incidentId} is at revision ${incident.revision}, not ${proposal.expectedRevision}; read it again`);
        if (!incident.research.eligible) throw refuse(`Incident ${incidentId} is not eligible for research`);
        if (proposal.packet !== packet.digest) throw refuse(`Packet ${proposal.packet.slice(0, 12)} is not the evidence of incident ${incidentId} as it stands; read the evidence again`);
        if (packet.subjects.included.filter(subject => subject.status === 'open').length !== packet.subjects.open) throw refuse('the evidence packet does not include every open subject');
        if (open.length !== digests.size || open.some(subject => digests.get(subject.subject) !== subject.digest))
            throw refuse(`A settlement covers exactly the open subjects of incident ${incidentId}, each as it stands`);
    } else {
        const uncovered = open.find(subject => digests.get(subject.subject) !== subject.digest);
        if (uncovered) throw refuse(`${uncovered.subject} is open and not covered as it stands`);
    }
    const reading = readSettlement(world, incident, packet.digest, new Set(committed.map(step => step.entry.subject)));
    if (reading.fault) throw refuse(reading.fault);
    const broken = committed.find(step => !step.mapping.settled(step.context, step.entry.records as never, actor));
    if (broken) throw partial(`${broken.entry.subject}: its committed settlement no longer reads back as settled`);
    const candidate = new Map(reading.candidates.subjects.map(entry => [entry.subject, entry]));
    for (const step of plan.filter(step => !step.applied)) {
        const found = candidate.get(step.entry.subject);
        if (!found || 'unsupported' in found) throw refuse(`${step.entry.subject} cannot be settled: ${found && 'unsupported' in found ? found.unsupported : 'it is not open'}`);
        if (found.digest !== step.entry.digest || found.mapping !== step.entry.mapping || canonical(found.records) !== canonical(step.entry.records))
            throw refuse(`${step.entry.subject}: the proposed records are not the ones the Office would settle now; read the settlement again`);
    }

    // 4. One transaction per writing project, in project order: its whole admission read again, written, read back.
    const reason = `Overseer stale-state settlement for incident ${incidentId}: ${request.reason}`.slice(0, 1000);
    const projects = [...new Set(plan.filter(step => !step.applied).map(step => step.subject.projectId))].sort();
    for (const projectId of projects) {
        const steps = plan.filter(step => !step.applied && step.subject.projectId === projectId), store = stores.get(projectId)!;
        try {
            store.transaction(() => {
                // An earlier project's commit cannot carry this one: a pause, a drain, a new wait, write or claim, or any
                // other change of this project since the preflight refuses it here, before its first write. The incident is
                // read again too: an observation recorded since then (a listener of an earlier commit can record one) may
                // hold a stop of the cause the proposal does not cover, and the fresh observation would agree with it.
                // Every open subject must still stand as proposed, a committed one included: until observation clears it,
                // it keeps the proposed digest, and a new episode under its key is a stop its receipt does not cover.
                const committed = new Set(plan.filter(step => step.applied).map(step => step.entry.subject)), standing = ledger.get(incidentId)!;
                const stray = standing.subjects.filter(subject => subject.status === 'open').map(repairSubject).find(subject => digests.get(subject.subject) !== subject.digest);
                if (stray) throw new Error(`${stray.subject} is open and not covered as it stands`);
                const admitted = readSettlement(world, standing, packet.digest, committed);
                if (admitted.fault) throw new Error(admitted.fault);
                const fresh = new Map(admitted.candidates.subjects.map(entry => [entry.subject, entry]));
                const rows = new Set((store.state.outbox ?? []).map(item => item.id));
                for (const step of steps) {
                    const found = fresh.get(step.entry.subject);
                    if (!found || 'unsupported' in found) throw new Error(`${step.entry.subject} can no longer be settled: ${found && 'unsupported' in found ? found.unsupported : 'it is not open'}`);
                    if (found.digest !== step.entry.digest || found.mapping !== step.entry.mapping || canonical(found.records) !== canonical(step.entry.records)) throw new Error(`${step.entry.subject} changed before its write`);
                    step.mapping.apply(step.context, step.entry.records as never, actor, reason);
                    if (!step.mapping.settled(step.context, step.entry.records as never, actor)) throw new Error(`${step.entry.subject} does not read back as settled`);
                }
                const kept = new Set((store.state.outbox ?? []).map(item => item.id));
                const removed = [...rows].find(id => !kept.has(id));
                if (removed) throw new Error(`outbox item ${removed} would be removed instead of resolved`);
            });
        } catch (error) {
            if (!finishing && !plan.some(step => step.applied)) throw new SettlementRefused(`${projectId}: ${message(error)}; nothing was written`);
            throw new SettlementPartial(`Settlement ${proposal.eventId} is partial: ${projectId}: ${message(error)}`, {
                event: proposal.eventId, committed: plan.filter(step => step.applied).map(step => ({ subject: step.entry.subject, mapping: step.entry.mapping })),
                refused: plan.filter(step => !step.applied).map(step => ({ subject: step.entry.subject, reason: message(error) })),
            });
        }
        for (const step of steps) step.applied = true;
    }

    // 5. Everything read back, the projects observed again, then the ledger.
    const done = plan.map(step => ({ subject: step.entry.subject, mapping: step.entry.mapping }));
    const finished = (reason: string) => new SettlementPartial(`Settlement ${proposal.eventId} is partial: ${reason}`, { event: proposal.eventId, committed: done, refused: [] });
    const unread = plan.find(step => !step.mapping.settled(step.context, step.entry.records as never, actor));
    if (unread) throw finished(`${unread.entry.subject} does not read back as settled`);
    let after;
    try { after = readSettlement(world, incident, packet.digest, new Set(done.map(step => step.subject))); }
    catch (error) { throw finished(`the projects could not be observed again: ${message(error)}`); }
    if (!after.prepared || after.fault) throw finished(after.fault ?? 'the final observation was unavailable');
    const standing = after.prepared.observed.get(incident.fingerprint)?.subjects;
    const still = [...standing?.keys() ?? []];
    if (still.length) throw finished(`${still[0]} still stops work for this cause`);
    const current = ledger.get(incidentId)!;
    let state;
    try { state = nextState(current.state, 'stale-state-settled'); } catch (error) { throw finished(message(error)); }
    const at = now.toISOString();
    const saved: IncidentSettlement = { event: proposal.eventId, expectedRevision: proposal.expectedRevision, packet: proposal.packet, basis: proposal.basis, reason: request.reason, reasonDigest: request.reasonDigest, settlement: actor.settlement, subjects: proposal.settlements, settledAt: at };
    const next: Incident = { ...current, state, revision: current.revision + 1, settlements: [...current.settlements ?? [], saved] };
    const event: IncidentEvent = { id: proposal.eventId, incident: incidentId, at, kind: 'stale-state-settled', body: { request: { ...write, expectedRevision: proposal.expectedRevision }, settlement: actor.settlement, subjects: done, finished: finishing, from: current.state, to: state, revision: next.revision } };
    try { ledger.record({ events: [event], incidents: [next] }); }
    catch (error) {
        const saved = replayed(ledger, incidentId, proposal.eventId, proposal.expectedRevision, write);
        if (saved) return saved;
        throw finished(`the ledger refused the event: ${message(error)}`);
    }
    return { event, revision: next.revision, incident: next, replayed: false };
}
