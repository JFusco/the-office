import { copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { vi } from 'vitest';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import { Conversations } from '../../../../server/conversations/conversations';
import { commandRoute } from '../../../../server/office/http/commands';
import { historyInventory, retainedSources } from '../../../../server/operations/checkpoint-disposition/history-inventory';
import { eventJournalMarker } from '../../../../server/operations/checkpoint-disposition/event-continuity';
import { timingJournalMarker } from '../../../../server/operations/checkpoint-disposition/timing-continuity';
import { checkpointActionId, checkpointDigest, dispositionAction } from '../../../../server/operations/checkpoint-disposition/receipt';
import { officeCapacity } from '../../../../server/office/projects';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { Engine } from '../../../../server/scheduling/engine';
import { scheduledWork, type OfficeEntry } from '../../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../../server/scheduling/scheduler';
import { admissionJournalMarker } from '../../../../server/store/admission-journal';
import { workLedgerMarker } from '../../../../server/store/work-ledger-continuity';
import { Store } from '../../../../server/store/store';
import type { DailyCheckpoint, ExecutionLane, OfficeProject } from '../../../../src/shared';

export const episode = {
    requestedAt: '2026-12-02T22:00:00.000Z', startedAt: '2026-12-02T22:36:39.000Z', endedAt: '2026-12-02T22:36:40.000Z',
};

export function dispositionFixture(id = 'fixture', beforeClosing?: (store: Store) => void) {
    const root = mkdtempSync(join(tmpdir(), 'office-disposition-'));
    const db = join(root, 'office.sqlite');
    const project: OfficeProject = { id, name: 'Fixture', provider: 'github', repository: 'fixture/delivery', repo: root, target: 'main' };
    let now = new Date(episode.requestedAt);
    const clock = { now: () => now, monotonic: () => 0 };
    const execute = vi.fn(async () => { throw Error('Unexpected provider command'); });
    let store = new Store(db, project, root, clock);
    const entry = () => {
        const engine = new Engine(store, undefined, undefined, undefined, undefined, execute);
        return { store, engine, coordinator: new Coordinator(store, engine, execute), conversations: new Conversations(store, engine, root) } satisfies OfficeEntry;
    };
    const initial = entry();
    const before = store.emit('fixture-before', 'Earlier retained evidence.');
    const row: DailyCheckpoint = {
        id: 'original', date: '2026-12-02', dueAt: episode.requestedAt, ...episode, status: 'blocked', runId: '',
        detail: 'Error: Project handover policies have not been saved; the previous automations must remain in place.',
    };
    initial.coordinator!.state.checkpoints.push(row);
    now = new Date(episode.endedAt);
    beforeClosing?.(store);
    const after = store.emit('checkpoint-finished', row.detail, 'pm');
    now = new Date('2026-12-03T21:00:00.000Z');
    const checkpoint = () => store.state.coordination!.checkpoints[0];
    const action = () => store.state.outbox.find(item => item.id === checkpointActionId(row.id))!;
    const requests = () => store.state.coordination!.requests ?? [];
    const body = { action: dispositionAction, project: project.id, checkpointId: row.id, checkpointSha256: checkpointDigest(row),
        actionId: checkpointActionId(row.id), caseId: 'fixture-case' };
    const binding = { project: project.id, repository: project.repository, checkpointSha256: body.checkpointSha256, actionId: body.actionId,
        alertSha256: canonicalDigest(action()) };
    const version = { ...binding, verifiedAt: now.toISOString(), expiresAt: '2026-12-04T21:00:00.000Z' };
    const anchor = (id: number) => ({ id, sha256: canonicalDigest(JSON.parse((store.db.prepare('SELECT body FROM events WHERE id=?').get(id) as { body: string }).body)) });
    const approval = { ...version, version: 'approval-1', evidenceRef: 'fixture-operator-approval', decision: 'approved', allowRepeat: false };
    const custody = { ...version, version: 'custody-1', evidenceRef: 'fixture-custody-readback', owner: 'Morgan', hold: 'allows-disposition' };
    const database = (store.db.prepare('PRAGMA database_list').all() as { name: string; file: string }[])
        .find(row => row.name === 'main')!.file;
    const provenanceScope = { ...episode, database, project: project.id, repository: project.repository,
        checkpointSha256: body.checkpointSha256, release: '4abdef268d0185bcfaa8774fc1e7c2a053730abc' };
    const archive = (id: string, document: object) => {
        store.db.prepare('INSERT OR REPLACE INTO checkpoint_disposition_evidence VALUES(?,?)').run(id, JSON.stringify(document));
        return { id, sha256: canonicalDigest(document) };
    };
    const boundaries = { before: anchor(before.id), after: anchor(after.id) };
    const provenance = archive('guard-witness', {
        ...provenanceScope, kind: 'checkpoint-guard-trace', checkpointId: row.id, invocationId: 'fixture-invocation',
        frames: ['checkpoint-pump', 'GitHubMaintenance.request', 'maintenancePolicies'],
        outcome: 'threw-before-maintenance-admission', error: row.detail, finish: boundaries.after,
    });
    const captured = historyInventory(store, episode.requestedAt, after.at);
    const marker = admissionJournalMarker(store.db)!;
    const events = eventJournalMarker(store)!;
    const timings = timingJournalMarker(store)!;
    const ledgers = { effects: workLedgerMarker(store.db, 'effects')!, claims: workLedgerMarker(store.db, 'claims')! };
    const coverage = Object.fromEntries(retainedSources.map(source => [source, archive(`${source}-witness`, {
        ...provenanceScope, ...boundaries, kind: 'checkpoint-source-export', source, origin: `archive-${source}`,
        openedAt: before.at, from: episode.requestedAt, through: after.at, rows: captured[source].rows,
        rowsSha256: captured[source].sha256, continuity: { kind: 'native' },
        ...(source === 'admissions' && { admissionsJournal: { generation: marker.generation, throughSequence: marker.sequence } }),
        ...(source === 'events' && { eventJournal: { generation: events.generation, throughSequence: after.id } }),
        ...(source === 'timings' && { timingJournal: { generation: timings.generation, throughRows: timings.appendCount } }),
        ...((source === 'effects' || source === 'claims') && {
            workLedger: { generation: ledgers[source].generation, throughRows: ledgers[source].appendCount },
        }),
    })]));
    const evidence = { ...binding, ...provenanceScope, ...boundaries, provenance, coverage };
    const authorize = () => store.db.prepare('INSERT OR REPLACE INTO checkpoint_disposition_cases VALUES(?,?,?,?)')
        .run(body.caseId, JSON.stringify(approval), JSON.stringify(custody), JSON.stringify(evidence));
    authorize();
    const post = (query = `project=${project.id}`, input: unknown = body) => {
        const url = new URL(`http://localhost/api/commands?${query}`);
        return commandRoute(new Request(url, { method: 'POST', body: JSON.stringify(input) }), url, entry() as never);
    };
    const items = (lane: ExecutionLane = 'operations') => scheduledWork(entry(), new Map([[project.id, store]]), clock.now(), lane);
    return {
        get store() { return store; }, project, checkpoint, action, requests, body, approval, custody, evidence, execute,
        authorize, archive, post, entry, items, clock, db, root,
        advance: () => { now = new Date(now.getTime() + 1000); },
        reopen: (configured = project) => { store.save(); store.close(); store = new Store(db, configured, root, clock); store.recover(); },
        reopenFrom: (snapshot: string) => {
            store.close();
            copyFileSync(snapshot, db);
            store = new Store(db, project, root, clock);
            store.recover();
        },
        pump: (selection = items()) => new Scheduler(officeCapacity(), clock, 'operations').pump([{ store, items: selection }]),
        close: () => { store.close(); rmSync(root, { recursive: true, force: true }); },
    };
}
