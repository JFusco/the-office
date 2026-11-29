import { readFileSync } from 'node:fs';
import { afterEach, expect, test } from 'vitest';
import { incidentsRoute } from '../../../../server/incidents/routes';
import { settlementWorld, slackScenario, type SettlementWorld } from './settlement-world';

const worlds: SettlementWorld[] = [];
afterEach(() => worlds.splice(0).forEach(world => world.close()));
function eligible() {
    const w = settlementWorld(); worlds.push(w);
    slackScenario(w.stores.get('brain')!);
    w.sync(); w.advanceHours(25); w.sync();
    return { w, id: w.incidentOf('slack-delivery', 'ask').id };
}

test('the live context has no gate: GET and POST answer 403 before the body, release, projects or ledger are read', async () => {
    const { w, id } = eligible(), proposal = await w.propose(id), before = w.saved();
    const reads: string[] = [];
    const live = { ...w.context(null), release: () => { reads.push('release'); return w.context().release!(); }, offices: { incidents: new Proxy(w.ledger, { get(target, key) { reads.push(`ledger.${String(key)}`); return Reflect.get(target, key); } }) } };
    for (const method of ['GET', 'POST'] as const) {
        const text = JSON.stringify({ ...proposal, settlementGate: true, open: true });
        const request = new Request(`http://127.0.0.1/api/incidents/${id}/settlement`, method === 'GET' ? { method } : { method, body: text, headers: { 'content-length': String(Buffer.byteLength(text)) } });
        const response = await incidentsRoute(request, new URL(request.url), live as never);
        expect(response!.status, method).toBe(403);
        expect(await response!.json(), method).toMatchObject({ gate: { open: false, reason: expect.stringContaining('disabled') } });
        expect(request.bodyUsed, method).toBe(false);
    }
    expect(reads).toEqual([]);
    expect(w.saved()).toBe(before);
});

test('a correctly sized stale-state-settled event on the generic events route is refused with 400 and writes nothing', async () => {
    const { w, id } = eligible(), proposal = await w.propose(id), before = w.saved();
    const answer = await w.call('POST', `/api/incidents/${id}/events`, { kind: 'stale-state-settled', ...proposal });
    expect(answer.status).toBe(400);
    expect(w.saved()).toBe(before);
});

test('on the synthetic open seam GET reads candidates and POST enforces the Content-Length rule and the strict proposal', async () => {
    const { w, id } = eligible();
    const reading = await w.read(id);
    expect(reading).toMatchObject({ incident: id, subjects: [{ subject: 'brain/slack-delivery/ask', mapping: 'supersede-slack-delivery' }] });
    const before = w.saved();
    expect((await w.settle(id, { ...(await w.propose(id)), extra: 1 })).status).toBe(400);
    expect((await w.settle(id, '{')).status).toBe(400);
    const missing = await incidentsRoute(new Request(`http://127.0.0.1/api/incidents/${id}/settlement`, { method: 'POST', body: '{}' }), new URL(`http://127.0.0.1/api/incidents/${id}/settlement`), w.context());
    expect([411, 413]).toContain(missing!.status);
    expect((await w.call('GET', '/api/incidents/inc-0000000000000000/settlement')).status).toBe(404);
    expect(w.saved()).toBe(before);
});

test('no live wiring supplies a settlement gate, a settlement world or calls the housekeeping lapse', () => {
    for (const file of ['server/index.ts', 'server/office/service-ticks.ts', 'server/scheduling/offices.ts', 'server/office/http/context.ts'])
        expect(readFileSync(file, 'utf8'), file).not.toMatch(/settlementGate|settlementWorld|observeWithHousekeeping|invalidateHousekeeping/);
});
