import { afterEach, expect, test } from 'vitest';
import { commandRoute } from '../../../../server/office/http/commands';
import { migrateSnapshot } from '../../../../server/store/migrations';
import { timeLedger } from '../../../../server/time/time-accounting';
import { projectStore } from '../../incidents/incident-fixture';
import type { Store } from '../../../../server/store/store';

const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(s => s.close()));
async function send(store: Store, action: string, time?: unknown) {
    const project = store.project.id;
    const url = new URL('http://localhost/api/commands?project=' + project);
    const request = new Request(url, { method: 'POST', body: JSON.stringify({ action, time }) });
    return (await commandRoute(request, url, { project, store, coordinator: { state: store.state.coordination } } as never))!.status;
}

test.each(['brain', 'cec'])('old clients cannot enable publishing or queue reconciliation for %s', async project => {
    const store = projectStore(project); stores.push(store);
    const ledger = timeLedger(store);
    expect(ledger).toMatchObject({ enabled: true, githubField: false, jiraEnabled: false });
    const before = structuredClone(ledger);
    for (const stale of [{ githubField: true }, { githubField: false, jira: true }])
        expect(await send(store, 'configure-time', { enabled: false, ...stale })).toBe(400);
    expect(await send(store, 'reconcile-time')).toBe(410);
    expect(ledger).toEqual(before);
    expect(store.state.coordination!.requests ?? []).toEqual([]);
    expect(await send(store, 'configure-time', { enabled: true })).toBe(202);
});

test('upgrade retires old requests once and leaves evidence, local accounting and cost settings intact', async () => {
    const store = projectStore('brain'); stores.push(store);
    const ledger = timeLedger(store);
    expect(await send(store, 'configure-time', { enabled: true, cost: { githubField: true } })).toBe(202);
    expect(ledger.cost?.githubField).toBe(true);
    Object.assign(ledger, { githubField: true, jiraEnabled: true, publications: [{ id: 'historical', status: 'uncertain' }] });
    const prior = structuredClone(ledger);
    const state = store.state.coordination!;
    state.requests = [{ id: 'old', action: 'reconcile-time', key: 'GH-1', lane: 'operations', status: 'blocked', detail: 'Prior evidence', requestedAt: '', head: '' }];
    migrateSnapshot(store.state, store.project);
    migrateSnapshot(store.state, store.project);
    expect(state.requests[0]).toMatchObject({ status: 'completed', detail: expect.stringContaining('blocked. Prior evidence') });
    expect(ledger).toEqual({ ...prior, githubField: false, jiraEnabled: false });
});
