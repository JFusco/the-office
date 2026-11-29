import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import type { SettlementCandidates, SettlementProposal } from '../../../../src/contracts/stale-state';
import type { MaintenanceRun, SlackDelivery, TeamMessage, WorkTime } from '../../../../src/shared';
import { Conversations } from '../../../../server/conversations/conversations';
import { IncidentLedger } from '../../../../server/incidents/incident-ledger';
import { observeProjects } from '../../../../server/incidents/observe-projects';
import { incidentsRoute, type IncidentsRouteContext } from '../../../../server/incidents/routes';
import type { SettlementGate } from '../../../../server/incidents/settlement/gate';
import { syncIncidents } from '../../../../server/incidents/sync-incidents';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { projectById } from '../../../../server/office/projects';
import type { ReleaseIdentity } from '../../../../server/office/release-identity';
import { coordination } from '../../../../server/scheduling/coordination';
import { Engine } from '../../../../server/scheduling/engine';
import { scheduledWork } from '../../../../server/scheduling/scheduled-work';
import { Store } from '../../../../server/store/store';

export const OPEN_GATE: SettlementGate = () => ({ open: true, reason: 'synthetic fixture' });
export const RELEASE: Extract<ReleaseIdentity, { status: 'verified' }> = { status: 'verified', commit: 'c'.repeat(40), hash: 'f'.repeat(64), manifestDigest: 'e'.repeat(64), operation: 'op-fixture', activatedAt: '2026-11-19T00:00:00.000Z' };
export const BASIS = { inputIdentity: 'd'.repeat(64), reservations: ['r-triage', 'r-blind'] as [string, string], release: { commit: RELEASE.commit, manifestDigest: RELEASE.manifestDigest } };
export const REASON = 'The alert source was already made moot by a later verified record; nothing else stops this work.';
export const START = new Date('2026-11-20T12:00:00.000Z');
const HOUR = 3_600_000;

/**
 * Isolated synthetic Offices for settlement tests: in-memory project stores on one fixed clock, the
 * scheduler's real projections, the real collectors and sync, an in-memory control ledger, a
 * synthetic verified release and the incident routes with an injected gate. No live data root,
 * configuration, credential or provider is reached.
 */
export function settlementWorld(ids: string[] = ['brain']) {
    let now = START;
    const clock = { now: () => now, monotonic: () => 0 }, root = mkdtempSync(resolve(tmpdir(), 'office-settlement-'));
    const stores = new Map(ids.map(id => {
        const store = new Store(':memory:', structuredClone(projectById(id)), resolve(root, id), clock);
        store.state.coordination ??= coordination();
        store.state.it ??= { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], recoveries: {}, services: [] };
        return [id, store] as const;
    }));
    const entries = [...stores.values()].map(store => { const engine = new Engine(store); return { store, engine, conversations: new Conversations(store, engine, resolve(root, 'artifacts')) }; });
    const db = new DatabaseSync(':memory:'), ledger = new IncidentLedger(db);
    const observe = (at: Date) => observeProjects(entries, (entry, lane) => scheduledWork(entry, stores, at, lane), at);
    const sync = () => syncIncidents(ledger, observe(now), now, undefined, () => {});
    const context = (gate: SettlementGate | null = OPEN_GATE): IncidentsRouteContext => ({
        offices: { incidents: ledger }, release: () => RELEASE, loadedRevision: { hash: RELEASE.hash, manifest: [] }, now: () => now,
        ...(gate ? { settlementGate: gate, settlementWorld: { stores, observe, alive: () => false } } : {}),
    });
    const call = async (method: 'GET' | 'POST', path: string, body?: unknown, over: IncidentsRouteContext = context()) => {
        const text = body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body);
        const response = await incidentsRoute(new Request(`http://127.0.0.1${path}`, { method, body: text, headers: text === undefined ? {} : { 'content-length': String(Buffer.byteLength(text)) } }), new URL(`http://127.0.0.1${path}`), over);
        return { status: response!.status, body: await response!.json() as any };
    };
    const read = async (id: string, over?: IncidentsRouteContext) => (await call('GET', `/api/incidents/${id}/settlement`, undefined, over)).body.candidates as SettlementCandidates;
    /** The proposal a runner would make from the Office's reading, unless a test edits it. */
    const propose = async (id: string, edit: (proposal: SettlementProposal) => void = () => {}, eventId = `inc-settlement:${randomUUID()}`): Promise<SettlementProposal> => {
        const reading = await read(id);
        const proposal: SettlementProposal = {
            eventId, expectedRevision: reading.revision, packet: reading.packet, reason: REASON, basis: structuredClone(BASIS),
            settlements: reading.subjects.map(entry => { if ('unsupported' in entry) throw new Error(`fixture subject unsupported: ${entry.unsupported}`); return entry; }),
        };
        edit(proposal);
        return proposal;
    };
    const settle = (id: string, proposal: unknown, over?: IncidentsRouteContext) => call('POST', `/api/incidents/${id}/settlement`, proposal, over);
    /** Everything a refusal must leave as it was: the ledger and every project's state and persisted rows. */
    const saved = () => JSON.stringify([ledger.list(), ledger.list().map(incident => ledger.events(incident.id)), [...stores.values()].map(store => [store.state,
        (store.db.prepare("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name").all() as { name: string }[]).map(({ name }) => [name, store.db.prepare(`SELECT * FROM "${name}"`).all()])])]);
    const incidentOf = (kind: string, id: string) => ledger.list().find(incident => incident.subjects.some(subject => subject.kind === kind && subject.id === id))!;
    const settlementEvents = () => ledger.list().flatMap(incident => ledger.events(incident.id)).filter(event => event.kind === 'stale-state-settled');
    return {
        stores, ledger, observe, sync, context, call, read, propose, settle, saved, incidentOf, settlementEvents,
        now: () => now, advance: (ms: number) => { now = new Date(now.getTime() + ms); }, advanceHours: (hours: number) => { now = new Date(now.getTime() + hours * HOUR); },
        close: () => { db.close(); for (const store of stores.values()) store.close(); rmSync(root, { recursive: true, force: true }); },
    };
}
export type SettlementWorld = ReturnType<typeof settlementWorld>;

const ts = (iso: string) => (Date.parse(iso) / 1000).toFixed(6);
/** A message to Morgan, a fixture default every scenario edits. */
export const humanMessage = (over: Partial<TeamMessage>): TeamMessage => ({ id: 'm', requestId: over.id ?? 'm', from: 'human', to: 'pm', ticket: '', actionId: '', body: 'Fixture request', status: 'answered', createdAt: '2026-11-20T09:00:00.000Z', sessionId: '', recheck: false, error: '', recipients: [], receipts: [], ...over } as TeamMessage);

/**
 * A missed closeout: Morgan's answer to a human request reached Slack uncertainly, and a later
 * human request explicitly bound to that delivery (`slackReplacement`) was confirmed, but nothing
 * superseded the original. No notice or failed conversation covers the delivery, so it is a
 * standalone Slack subject.
 */
export function slackScenario(store: Store, suffix = '', over: { bound?: boolean } = {}) {
    const ask = humanMessage({ id: `ask${suffix}`, ticket: 'GH-350', body: 'Post the completion update to Joe', createdAt: '2026-11-20T09:00:00.000Z' });
    const original: SlackDelivery = { id: `delivery${suffix}`, requestId: ask.id, status: 'uncertain', error: 'Slack delivery could not be confirmed', targetId: 'U123', workspaceId: 'T123', targetType: 'person', targetName: 'Joe', text: 'Completion update', channelId: '', messageTs: '', permalink: '', sessionId: '', createdAt: '2026-11-20T10:00:00.000Z', updatedAt: '2026-11-20T10:01:00.000Z' };
    const request = humanMessage({ id: `replace${suffix}`, ticket: 'GH-350', body: 'Send the completion update again', createdAt: '2026-11-20T10:30:00.000Z', ...(over.bound === false ? {} : { slackReplacement: { originalDeliveryId: original.id, reason: 'Joe asked for a fresh, verified completion update.' } }) });
    const sent = ts('2026-11-20T10:31:00.000Z');
    const replacement: SlackDelivery = { ...original, id: `replacement${suffix}`, requestId: request.id, status: 'confirmed', error: '', createdAt: '2026-11-20T10:30:30.000Z', updatedAt: '2026-11-20T10:31:00.000Z', channelId: 'D123', messageTs: sent, permalink: `https://fixture.slack.com/archives/D123/p${sent.replace('.', '')}` };
    store.state.messages.push(ask, request);
    (store.state.slackDeliveries ??= []).push(original, replacement);
    return { ask, original, request, replacement };
}

/** Another confirmed replacement whose human request names the scenario's original, sent at `at`: it qualifies on its own. */
export function boundReplacement(store: Store, s: ReturnType<typeof slackScenario>, suffix: string, at: string) {
    const request = humanMessage({ ...s.request, id: `replace-${suffix}`, createdAt: at, slackReplacement: { originalDeliveryId: s.original.id, reason: 'Send it once more, verified.' } });
    const sent = ts(new Date(Date.parse(at) + 30_000).toISOString());
    const replacement: SlackDelivery = { ...s.replacement, id: `replacement-${suffix}`, requestId: request.id, createdAt: new Date(Date.parse(at) + 10_000).toISOString(), messageTs: sent, permalink: `https://fixture.slack.com/archives/D123/p${sent.replace('.', '')}` };
    store.state.messages.push(request);
    store.state.slackDeliveries!.push(replacement);
    return { request, replacement };
}

/** A failed human conversation in `source`, asked again and answered in `target`. */
export function conversationScenario(source: Store, target: Store) {
    const original = humanMessage({ id: 'old', status: 'failed', body: 'Discuss CEC goals', error: 'Old schema failure', createdAt: '2026-11-20T10:00:00.000Z' });
    const retry = humanMessage({ id: 'retry', body: 'Retry: Discuss CEC goals', createdAt: '2026-11-20T11:00:00.000Z' });
    const reply = humanMessage({ id: 'reply', requestId: 'retry', from: 'pm', to: 'human' as never, body: 'Goals discussed', createdAt: '2026-11-20T11:05:00.000Z' });
    source.state.messages.push(original);
    target.state.messages.push(retry, reply);
    return { original, retry, reply };
}

/** An exhausted, inactive Brain maintenance run whose checkpoint repeats its own stop. */
export function maintenanceScenario(store: Store) {
    const run: MaintenanceRun = { id: 'old-run', requestedAt: '2026-11-07T20:00:00Z', startedAt: '2026-11-07T20:00:01Z', endedAt: '2026-11-07T20:01:00Z', status: 'blocked', weekly: false, stage: 'brain-maintenance', error: 'Original output missing', steps: [], checkpointId: 'old-checkpoint', readbackRetry: { attempts: 3, exhausted: true, nextAt: '', history: [{ at: 'original', detail: 'Failed evidence read' }] } };
    store.state.maintenance = { runs: [run], ledger: 'Incomplete original work', lastDaily: '', lastWeekly: '' };
    store.state.coordination!.checkpoints = [{ id: 'old-checkpoint', runId: run.id, status: 'blocked', detail: run.error, date: '2026-11-07' }] as never;
    (store.state.workLog ??= []).push({ id: 'reader', requestId: run.id, stage: 'brain-maintenance', role: 'pm', status: 'failed', processId: 2147483600, ticket: '', startedAt: '2026-11-07T20:00:01Z', endedAt: '2026-11-07T20:01:00Z', failure: { category: 'other', dispatched: true, detail: 'Original output missing' } } as unknown as WorkTime);
    return { run, checkpoint: store.state.coordination!.checkpoints[0] };
}

/** A blocked harness diagnosis of a worker's surviving subprocesses, with a blocked Office fix: visible to the collector and accepted by retire-history. */
export function diagnosisScenario(store: Store) {
    const worker = { id: 'sender', requestId: 'notice-x', stage: 'slack-send', role: 'pm', status: 'failed', processId: 2147483601, ticket: '', startedAt: '2026-11-08T02:00:00Z', endedAt: '2026-11-08T02:01:00Z', failure: { category: 'uncertain-effect', code: 'surviving-subprocesses', dispatched: true, detail: 'Surviving subprocesses' } } as WorkTime;
    (store.state.workLog ??= []).push(worker);
    syncInvestigations(store);
    const entry = store.state.it!.investigations!.find(candidate => candidate.source.kind === 'worker' && candidate.source.id === worker.id)!;
    entry.status = 'blocked'; entry.attempts = 3;
    entry.report = { summary: 'Original helper not fully captured', cause: 'harness', evidence: [], recommendation: 'Preserve evidence', blocker: 'Missing snapshots', officeFix: { status: 'blocked', reason: 'Original process identity snapshots missing', owner: 'Maintainer' } } as never;
    return { worker, entry };
}

/**
 * A blocked transient read of a native reader whose output was never saved, with its exact closed
 * claim, its resume request and its saved assignment, capabilities and error (as in
 * tests/unit/operations/read-history-retirement.test.ts). `visible` adds the harness diagnosis the
 * IT collector reports; without it the record is queued and no incident sees it.
 */
export function transientReadScenario(store: Store, visible = true) {
    const request = { id: 'original-resume', key: 'CEC-900', action: 'resume-ticket', status: 'blocked', requestedAt: '2026-11-14T12:00:00Z' } as never as { id: string; key: string };
    store.state.deliveryQueue = [request as never];
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: request.id }, 'operator', 'resume-ticket')!;
    store.finishClaim(claim.id, 'completed');
    const work = { id: 'old-read', requestId: '', claimId: claim.id, ticket: request.key, role: 'pm', stage: 'reconcile', provider: 'codex', sessionId: 'original-native', status: 'failed', processId: 2147483600, endedAt: '2026-11-14T12:01:00Z', failure: { category: 'transient-read', dispatched: true, detail: 'Original read output unavailable' } } as unknown as WorkTime;
    store.state.workLog = [work];
    const entry = { id: `investigation:${store.project.id}:worker:old-read:transient-read`, status: visible ? 'blocked' : 'queued', attempts: 1, createdAt: 'before', updatedAt: 'before', nextAt: '', lastError: '',
        source: { kind: 'worker', id: work.id, requestId: '', ticket: request.key, failureKind: 'transient-read', workerIds: [work.id] },
        ...(visible ? { report: { summary: 'The read output was never saved', cause: 'harness', evidence: [], recommendation: 'Keep it as history', blocker: 'Output missing', officeFix: { status: 'blocked', reason: 'Nothing to recover', owner: 'Maintainer' } } } : {}) };
    store.state.it!.investigations = [entry as never];
    const dir = resolve(store.dataRoot, 'sessions', work.id);
    mkdirSync(dir, { recursive: true });
    const write = (name: string, value: unknown) => writeFileSync(resolve(dir, name), JSON.stringify(value));
    write('assignment.json', { id: work.id, claimId: claim.id, work: claim.work, lane: 'delivery', role: 'pm', stage: 'reconcile', profile: 'reader', scope: { repository: store.project.repository, artifacts: dir } });
    write('capabilities.json', { name: 'reader', readOnly: true, cutover: 'verified' });
    write('error.json', { provider: 'codex', session: 'original-native', error: 'Missing original command output' });
    return { entry, work };
}
