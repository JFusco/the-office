import { expect, test } from 'vitest';
import { casesRoute } from '../../../../server/overlord/cases/route';
import { paused } from '../../../../server/overlord/cases/pause';
import { claimed } from './fixture';

test('only the current case revision can pause or resume its own project, retaining active work', async () => {
    const { store, entry } = claimed();
    const url = 'http://localhost/api/overlord/cases';
    const stores = new Map([[store.project.id, store]]);
    const get = () => casesRoute(new Request(url), stores);
    const post = (body: object) => {
        const payload = JSON.stringify(body);
        return casesRoute(new Request(url, { method: 'POST', body: payload, headers: { 'Content-Length': String(payload.length) } }), stores);
    };
    const [current] = (await (await get()).json()).cases;
    const input = { project: store.project.id, id: entry.id, revision: current.revision, paused: true };
    expect(current.state).toBe('active');
    expect((await post({ ...input, receipt: 'fiction' })).status).toBe(400);
    expect((await post({ ...input, project: 'elsewhere' })).status).toBe(409);
    expect((await post({ ...input, revision: 'd'.repeat(64) })).status).toBe(409);
    expect(paused(store, entry.id)).toBe(false);
    const [held] = (await (await post(input)).json()).cases;
    expect(held).toMatchObject({ state: 'paused', nextAt: null });
    expect(held.events.at(-1).actor).toBe('Operator');
    expect(paused(store, entry.id)).toBe(true);
    expect(store.activeClaims()[0].id).toBe(entry.claim);
    expect((await post({ ...input, paused: false })).status).toBe(409);
    expect((await post({ ...input, paused: false, revision: held.revision })).status).toBe(200);
    expect(paused(store, entry.id)).toBe(false);
    expect((await post(input)).status).toBe(409);
});
