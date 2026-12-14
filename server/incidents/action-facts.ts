import { isDeepStrictEqual } from 'node:util';
import type { Incident, IncidentSubjectRecord } from '../../src/contracts/incidents';
import { workKey, type WorkRef } from '../../src/contracts/work';
import type { Store } from '../store/store';
import type { ActionFact } from './action-fact';
import { spentHours } from './action-hours';
import { planningAction, type PlanningOwner } from './action-planning';
import { maintenanceAction } from './action-maintenance';
import { DISPLAY_PROBE, DISPLAY_PROJECT, displayIncident, isDisplayRecovery, knownDisplay, type DisplayReading } from './display-check';
import { fingerprint } from './fingerprint';
import { OFFICE_REPOSITORY } from './office-repository';
import { stoppedRecord } from './sources/stopped-record';
import { FAILURE_WINDOW_MS } from './sources/worker-failures';
import { repairSubject } from './subject-digest';

type Source = Pick<Store, 'state' | 'project' | 'db'>;
export type ActionStores = ReadonlyMap<string, Source>;
type Finding = Pick<ActionFact, 'basis' | 'harper'>;
const unknown: Finding = { basis: 'unknown', harper: false };
const readback: Finding = { basis: 'readback', harper: false };

/** A positive diagnosis candidate needs the actual incompatible request, stopped before dispatch.
 * Re-reading an old incident, or a worker that has since accepted the schema, cannot refresh it. */
function currentContract(incident: Incident, s: IncidentSubjectRecord, { state }: Source, now: Date) {
    const { cause } = incident;
    if (s.expected !== null || s.unsettledEffect !== false || s.carried || s.clearedAt !== null || s.stop !== null || s.head !== '' || s.lastWorker !== '' ||
        state.paused !== false || state.draining || !s.stage || !['codex', 'claude'].includes(cause.provider) ||
        s.sources.length !== 1 || cause.source !== 'worker-failure' || cause.author !== 'harness' || cause.kind !== 'request-contract' ||
        cause.text !== s.id || cause.stage !== s.stage || fingerprint(cause, s) !== incident.fingerprint) return false;
    const rows = state.workerContracts?.filter(row => row.id === s.id && !row.compatible) ?? [];
    const row = rows[0], age = now.getTime() - Date.parse(s.episode);
    return rows.length === 1 && row.compatible === undefined && row.category === 'invalid-schema' && row.dispatched === false && row.provider === cause.provider &&
        row.at === s.episode && row.stage === s.stage && /^[a-f0-9]{64}$/.test(s.id) && /^[a-f0-9]{64}$/.test(row.schemaSha256) &&
        row.evidence === 'schema:' + row.schemaSha256 && age >= 0 && age < FAILURE_WINDOW_MS;
}

/** Consult only the work-key indexes. Historical claims have no general work-key index.
 * Classifying a retained interruption as history makes no assertion about an ended claim. */
function stoppedAction(store: Source, s: IncidentSubjectRecord, work: WorkRef, owner?: PlanningOwner): Finding {
    const { db, state } = store;
    const record = stoppedRecord(state, work, s.stage);
    if (record?.standing !== 'stopped' || record.episode !== s.episode || record.head !== s.head ||
        record.lastWorker !== s.lastWorker || (record.stage && record.stage !== s.stage) ||
        record.stop?.kind !== s.stop?.kind || record.stop?.at !== s.stop?.at ||
        work.kind === 'delivery' && !isDeepStrictEqual(record.stop, s.stop)) return unknown;
    const pending = db.prepare("SELECT 1 FROM effects WHERE work_key=? AND status IN ('uncertain','dispatching') LIMIT 1");
    if (record.effects.some(ref => pending.get(workKey(ref)))) return readback;
    const active = db.prepare("SELECT 1 FROM work_claims WHERE work_key=? AND status IN ('running','stopping')");
    if (record.effects.some(ref => active.get(workKey(ref)))) return unknown;
    if (work.kind === 'delivery') return record.uncertainWrite ? readback : planningAction(store, work.id, owner);
    if (work.kind === 'reconciliation') {
        const matches = state.coordination?.requests?.filter(row => row.id === work.id) ?? [];
        const request = matches[0];
        if (matches.length !== 1 || request.status !== 'interrupted' || !['poll', 'refresh'].includes(request.action) ||
            request.key !== '' || request.head !== '' || request.stop || request.observation || request.repairResume) return unknown;
        const oldest = db.prepare('SELECT at FROM admissions ORDER BY seq LIMIT 1').get() as { at: string } | undefined;
        return oldest && Date.parse(request.requestedAt) < Date.parse(oldest.at) ? { basis: 'history', harper: false } : unknown;
    }
    if (work.kind === 'conversation') {
        const matches = state.messages.filter(row => row.id === work.id);
        return matches.length === 1 && s.stage === 'conversation:' + matches[0].to ? { basis: 'investigate', harper: false } : unknown;
    }
    return maintenanceAction(state, s);
}

function finding(incident: Incident, s: IncidentSubjectRecord, store: Source, now: Date, owner?: PlanningOwner): Finding {
    const { project, state } = store;
    if (s.projectId !== project.id || state.project && state.project.id !== project.id || !s.sources.includes(incident.cause.source)) return unknown;
    const { kind, projectId, id } = s;
    if (kind === 'outbox' && incident.cause.source === 'outbox' && s.stage === 'time' && id.startsWith('time:')) {
        const ledger = state.coordination?.time;
        return s.unsettledEffect && project.provider === 'github' && ledger && spentHours(ledger, projectId, id.slice(5))
            ? { basis: 'hours', harper: false } : readback;
    }
    if (s.unsettledEffect || s.expected === 'uncertain-effect') return readback;
    if (kind === 'worker-contract') return currentContract(incident, s, store, now) ? { basis: 'current', harper: false } : unknown;
    if (incident.cause.provider !== project.provider) return unknown;
    if (kind === 'improvement' && incident.cause.source === 'improvement') {
        const proposals = state.knowledge?.improvements?.filter(row => row.id === id) ?? [];
        const proposal = proposals[0];
        if (proposals.length !== 1 || !proposal.digest || proposal.digest !== s.episode || proposal.status !== s.stage || proposal.status === 'closed' ||
            !(proposal.destination === 'office-harness' || project.repository === OFFICE_REPOSITORY && proposal.destination === project.id)) return unknown;
        const pending = store.db.prepare("SELECT 1 FROM effects WHERE work_key=? AND status IN ('uncertain','dispatching') LIMIT 1");
        if (pending.get(workKey({ projectId, kind: 'issue', id }))) return readback;
        return { basis: 'proposal', harper: true };
    }
    if (incident.cause.source === 'stopped-work' && kind === 'delivery' && s.stage === 'implement' &&
        incident.cause.stage === s.stage && incident.cause.author === 'harness' && incident.cause.kind === 'unclassified')
        return stoppedAction(store, s, { kind, projectId, id }, owner);
    if (incident.cause.source === 'stopped-work' &&
        (kind === 'reconciliation' || kind === 'conversation' || kind === 'maintenance' || kind === 'checkpoint'))
        return stoppedAction(store, s, { kind, projectId, id });
    return unknown;
}

/** Only the binding and a fixed vocabulary leave the service. An unavailable owner never authorizes diagnosis. */
export function actionFacts(incident: Incident, stores: ActionStores, now = new Date(), display?: DisplayReading | null, owner?: PlanningOwner): ActionFact[] {
    const reserved = isDisplayRecovery(incident);
    return incident.subjects.filter(s => s.status === 'open').map(s => {
        const binding = { projectId: s.projectId, revision: incident.revision, ...repairSubject(s) };
        try {
            const store = stores.get(s.projectId);
            if (s.projectId === DISPLAY_PROJECT || reserved) {
                const current = !store && knownDisplay(display) && display.result === 'failed' &&
                    displayIncident(incident, display.release.commit, display.probe ?? DISPLAY_PROBE);
                return { ...binding, basis: current ? 'current' as const : 'unknown' as const, harper: false };
            }
            return { ...binding, ...(store ? finding(incident, s, store, now, owner) : unknown) };
        } catch { return { ...binding, ...unknown }; }
    });
}
