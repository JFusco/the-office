import { afterEach, beforeEach, expect, test } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { actionFacts } from '../../../server/incidents/action-facts';
import { groupCandidates } from '../../../server/incidents/candidates';
import { IncidentLedger } from '../../../server/incidents/incident-ledger';
import { planSync } from '../../../server/incidents/plan-sync';
import { incidentsRoute } from '../../../server/incidents/routes';
import { improvements } from '../../../server/incidents/sources/improvements';
import { stoppedWork } from '../../../server/incidents/sources/stopped-work';
import { workerFailures } from '../../../server/incidents/sources/worker-failures';
import { repairSubject } from '../../../server/incidents/subject-digest';
import type { Store } from '../../../server/store/store';
import { AT, item, later, observe, projectStore } from './incident-fixture';

let store: Store;
beforeEach(() => { store = projectStore(); store.state.paused = false; });
afterEach(() => store.close());
const stores = () => new Map([[store.project.id, store]]);

function failedContract() {
    store.state.workerContracts = [{
        id: 'a'.repeat(64), category: 'invalid-schema', provider: 'codex', cliVersion: null, model: null,
        stage: 'review', schemaSha256: 'b'.repeat(64), dispatched: false, at: AT.toISOString(), evidence: 'schema:' + 'b'.repeat(64),
    }];
    return planSync([], groupCandidates(workerFailures(observe(store))), AT);
}

test('only a recent incompatible pre-dispatch worker schema supports diagnosis', () => {
    const [incident] = failedContract().incidents;
    const facts = (now = AT) => actionFacts(incident, stores(), now)[0].basis;
    expect(facts()).toBe('current');
    expect(facts(later(-1))).toBe('unknown');
    expect(facts(later(1440))).toBe('unknown');
    const original = store.state.workerContracts![0];
    for (const patch of [{ compatible: { at: AT.toISOString(), worker: 'other' } }, { at: later(-1).toISOString() },
        { dispatched: true }, { stage: 'new' }, { evidence: 'unknown' }, { schemaSha256: '' }]) {
        store.state.workerContracts = [{ ...original, ...patch }];
        expect(facts()).toBe('unknown');
    }
    store.state.workerContracts = [original, original];
    expect(facts()).toBe('unknown');
    store.state.workerContracts = [original];
    store.state.paused = true;
    expect(facts()).toBe('unknown');
    store.state.paused = false;
    incident.subjects[0].expected = 'hold';
    expect(facts()).toBe('unknown');
    expect(actionFacts(incident, new Map(), AT)[0].basis).toBe('unknown');
});

test.each(['refresh', 'poll'])('pre-admission interrupted %s remains history without attesting to its outcome', action => {
    const request = { id: 'old', action, key: '', head: '', lane: 'operations' as const,
        requestedAt: later(-100).toISOString(), status: 'interrupted' as const, detail: 'private detail' };
    store.state.coordination!.requests = [request];
    const signals = stoppedWork(observe(store, [item('reconciliation', 'old', action, 'blocked', request.detail)]));
    const [incident] = planSync([], groupCandidates(signals), AT).incidents;
    const facts = () => actionFacts(incident, stores(), AT);
    expect(facts()[0].basis).toBe('unknown');
    store.db.prepare('INSERT INTO admissions(kind,ref,at) VALUES(?,?,?)').run('request', 'next', AT.toISOString());
    expect(facts()).toEqual([{ ...repairSubject(incident.subjects[0]), projectId: store.project.id, revision: incident.revision, basis: 'history', harper: false }]);
    request.key = 'different';
    expect(facts()[0].basis).toBe('unknown');
    request.key = '';
    const work = store.project.id + ':reconciliation:old';
    store.db.prepare("INSERT INTO work_claims VALUES ('claim',?,'running','{}')").run(work);
    expect(facts()[0].basis).toBe('unknown');
    store.db.prepare("INSERT INTO effects VALUES ('write',?,'uncertain','{}')").run(work);
    expect(facts()[0].basis).toBe('readback');
    expect(request.status).toBe('interrupted');
});

test('a matching improvement is Harper evidence only for its saved digest and project', () => {
    const proposal = { id: 'idea', destination: 'office-harness', status: 'needs-input' as const, digest: 'one', cause: 'private',
        problemKey: 'issue', change: '', regression: '', acceptance: [], incidents: [], evidence: [], origin: 'harper' as const,
        effectIds: [], detail: '', createdAt: AT.toISOString() };
    store.state.knowledge = { enabled: true, pending: [], consumed: [], lessons: [], retrospectives: [], improvements: [proposal] };
    const [incident] = planSync([], groupCandidates(improvements(observe(store))), AT).incidents;
    const fact = () => actionFacts(incident, stores(), AT)[0];
    expect(fact()).toMatchObject({ basis: 'proposal', harper: true });
    proposal.digest = 'two';
    expect(fact()).toMatchObject({ basis: 'unknown', harper: false });
    proposal.digest = 'one';
    store.db.prepare("INSERT INTO effects VALUES ('pending',?,'dispatching','{}')").run(store.project.id + ':issue:idea');
    expect(fact().basis).toBe('readback');
});

test('only the open list adds facts, never saving them or serving project records', async () => {
    const db = new DatabaseSync(':memory:');
    try {
        const incidents = new IncidentLedger(db);
        incidents.record(failedContract());
        const before = incidents.list();
        const read = async (query: string) => {
            const url = new URL('http://localhost/api/incidents' + query);
            const response = await incidentsRoute(new Request(url), url, { offices: { incidents, stores }, now: () => AT });
            return (await response!.json() as { incidents: { actionFacts?: unknown[] }[] }).incidents[0];
        };
        expect((await read('')).actionFacts).toBeUndefined();
        expect((await read('?open=1&research=1')).actionFacts).toEqual(actionFacts(before[0], stores(), AT));
        expect(incidents.list()).toEqual(before);
        store.state.workerContracts = undefined;
        expect((await read('?open=1')).actionFacts).toMatchObject([{ basis: 'unknown' }]);
    } finally { db.close(); }
});
