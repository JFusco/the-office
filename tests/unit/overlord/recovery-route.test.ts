import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import type { RecoveryActions } from '../../../server/overlord/advance-recovery';
import { caseHistory } from '../../../server/overlord/recovery-journal';
import { recoveryRoute } from '../../../server/overlord/recovery-route';
import { stopped } from './recovery-fixture';

const url = new URL('http://127.0.0.1/api/overlord/recoveries');
const token = 'c'.repeat(64);

function request(instance: string, commit: string, target: ReturnType<typeof stopped>['target'], key = token, method = 'POST') {
    const headers = new Headers({ 'x-office-overlord': key });
    if (method !== 'POST') return new Request(url, { method, headers });
    const body = JSON.stringify({ instance, commit, targets: [target] });
    headers.set('content-length', String(Buffer.byteLength(body)));
    return new Request(url, { method, headers, body });
}

test('server requires the private opt-in, same service, resume switch, fresh ownership and exact receipt', async () => {
    const { dir, store, blocked, incident, target, commit } = stopped();
    const root = join(dir, 'overlord');
    mkdirSync(root, { mode: 0o700 });
    const reader = vi.fn<RecoveryActions['reader']>((s, id, commit) => {
        const result = { state: 'verified' as const, reason: 'matched', proof: 'f'.repeat(64) };
        s.transaction(() => commit(result));
        return result;
    });
    let enabled = false, fresh = false, fenced = false;
    const incidents = [incident];
    const offices = { stores: () => new Map([['alpha', store]]), entries: new Map([['alpha', { store }]]),
        serviceInstanceId: 'one', fenced: () => fenced, resumes: { read: () => ({ enabled }) },
        sessions: { forProject: () => ({ fresh, complete: true }) }, incidents: { current: () => incidents },
        projection: () => blocked };
    const call = async (instance = 'one', key = token, method = 'POST') => {
        return (await recoveryRoute(request(instance, commit, target, key, method), url, { offices } as never, { data: dir, release: () => commit,
            handlers: { reader, source: vi.fn(), native: vi.fn() } }))!;
    };
    expect((await call()).status).toBe(403);
    writeFileSync(join(root, 'recovery.key'), token, { mode: 0o600 });
    expect((await call('one', '0'.repeat(64))).status).toBe(403);
    expect((await call()).status).toBe(409);
    enabled = true;
    expect((await call('other')).status).toBe(409);
    expect(await (await call()).json()).toEqual({ cases: [] });
    fresh = true;
    fenced = true;
    expect((await call()).status).toBe(409);
    fenced = false;
    target.revision++;
    expect(await (await call()).json()).toEqual({ cases: [] });
    target.revision--;
    expect(reader).not.toHaveBeenCalled();
    const cleared = { ...incident, id: 'inc-' + 'c'.repeat(16), subjects: incident.subjects.map(
        subject => ({ ...subject, status: 'cleared' as const })) };
    incidents.unshift(cleared);
    const recovered = await call();
    expect(recovered.status).toBe(200);
    expect(await recovered.json()).toMatchObject({ cases: [{ state: 'verified' }] });
    expect((await call('one', 'wrong', 'GET')).status).toBe(403);
    expect(await (await call('one', token, 'GET')).json()).toMatchObject({ cases: [{ state: 'verified', owner: 'Overlord' }] });
    await call();
    expect(reader).toHaveBeenCalledTimes(1);
    writeFileSync(join(root, 'PAUSE'), '');
    expect((await call()).status).toBe(409);
});

test.each(['conversation', 'native'] as const)('a POST leaves an unsupported %s with its owner', async shape => {
    const { dir, store, blocked, incident, target, commit } = stopped(shape);
    const id = store.project.id, root = join(dir, 'overlord');
    mkdirSync(root, { mode: 0o700 });
    writeFileSync(join(root, 'recovery.key'), token, { mode: 0o600 });
    const offices = { stores: () => new Map([[id, store]]), entries: new Map([[id, { store }]]),
        serviceInstanceId: 'one', fenced: () => false, resumes: { read: () => ({ enabled: true }) },
        sessions: { forProject: () => ({ fresh: true, complete: true }) }, incidents: { current: () => [incident] },
        projection: () => blocked };
    const handlers = { reader: vi.fn(), source: vi.fn(), native: vi.fn() };
    const emit = vi.spyOn(store, 'emit');
    const response = (await recoveryRoute(request('one', commit, target), url, { offices } as never,
        { data: dir, release: () => commit, handlers }))!;
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ cases: [] });
    expect(caseHistory(store)).toEqual([]);
    expect(emit.mock.calls.map(([type]) => type)).not.toContain('overlord-recovery');
    expect(handlers.reader).not.toHaveBeenCalled();
    expect(handlers.native).not.toHaveBeenCalled();
});
