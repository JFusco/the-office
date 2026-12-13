import { expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { observerCommand } from '../../../server/overlord/command';
import { fixture, now } from './fixture';

test('drive is opt-in and submits one current batch per wake, while check and status stay passive', async () => {
    const { dir: data, active, info, item } = fixture(), dir = join(data, 'overlord');
    mkdirSync(dir, { mode: 0o700 });
    const key = '1'.repeat(64);
    writeFileSync(join(dir, 'recovery.key'), key + '\n', { mode: 0o600 });
    writeFileSync(join(data, 'active-release.json'), JSON.stringify(active));
    const payloads: unknown[] = [];
    const request = vi.fn<typeof fetch>(async (url, init) => {
        const path = new URL(String(url)).pathname;
        if (path === '/api/health') return Response.json({ ...info, repairResumes: { enabled: true } });
        if (path === '/api/incidents') return Response.json({ incidents: [item] });
        if (path === '/api/overlord/recoveries' && init?.method === 'POST' && existsSync(join(dir, 'deploy.lock'))) {
            payloads.push(JSON.parse(String(init.body)));
            return Response.json({ cases: [{ key: 'e'.repeat(64), state: 'held', reason: 'Private reason' }] });
        }
        throw Error('Unexpected request');
    });
    const io = { node: '/tools/node', entry: '/version/main.ts', loader: '/tools/tsx.mjs', now: () => now,
        request, github: vi.fn(async () => '[[]]') };
    const run = (verb: string) => observerCommand([verb, data, '/tools/gh', '4318'], io);
    expect(await run('plist')).toContain('<string>check</string>');
    expect(await run('drive-plist')).toContain('<string>drive</string>');
    expect(await run('check')).toMatchObject({ mode: 'observe', changed: true });
    expect(payloads).toEqual([]);
    for (const revision of [1, 2]) {
        item.revision = item.actionFacts![0].revision = revision;
        expect(await run('drive')).toMatchObject({ mode: 'drive', changed: false, lastDrive: { outcome: 'received', held: 1 } });
        expect(payloads.at(-1)).toEqual({ instance: info.serviceInstanceId, commit: active.commit,
            targets: [{ id: item.id, revision, digests: [item.actionFacts![0].digest] }] });
    }
    expect(payloads).toHaveLength(2);
    request.mockClear();
    const status = await observerCommand(['status', data], io);
    expect(status).toMatchObject({ recovery: { configured: true, owner: 'Overlord', lastDrive: { targets: 1, held: 1 } } });
    expect(JSON.stringify(status)).not.toContain(key);
    expect(JSON.stringify(status)).not.toContain('Private reason');
    expect(request).not.toHaveBeenCalled();
    io.github.mockImplementationOnce(async () => {
        writeFileSync(join(dir, 'owners.json'), JSON.stringify({ [item.id]: 'Claude' }));
        return '[[]]';
    });
    expect(await run('drive')).toMatchObject({ lastDrive: { outcome: 'deferred' } });
    expect(payloads).toHaveLength(2);
});

test('operator commands manage observation only and the runner only reads', async () => {
    const { dir, active, source, item } = fixture();
    const io = { node: '/tools/node', entry: '/version/main.ts', loader: '/tools/tsx.mjs', now: () => now,
        request: vi.fn<typeof fetch>(async url => Response.json(await source.read(new URL(String(url)).pathname.replace('/api/incidents', '/api/incidents?open=1')))),
        github: vi.fn(async () => '[[]]') };
    const command = (verb: string) => observerCommand([verb, dir], io);
    const read = () => observerCommand(['check', dir, '/tools/gh', '4318'], io);
    expect(await command('status')).toMatchObject({ paused: false, last: null });
    await command('pause');
    expect(await read()).toMatchObject({ status: 'paused' });
    expect(io.request).not.toHaveBeenCalled();
    writeFileSync(join(dir, 'active-release.json'), JSON.stringify(active));
    await command('resume');
    expect(await read()).toMatchObject({ observation: { selected: item.id } });
    expect(io.github).toHaveBeenCalledWith('/tools/gh', expect.arrayContaining(['GET']));
    expect(await command('status')).toMatchObject({ last: { observation: { selected: item.id } } });
    await expect(command('publish')).rejects.toThrow();
});

test('status shows the saved escalation and clears it when health becomes reachable', async () => {
    const { dir, active, info } = fixture();
    let time = now;
    const request = vi.fn<typeof fetch>().mockRejectedValue(Error('offline'));
    const io = { node: '/tools/node', entry: '/version/main.ts', loader: '/tools/tsx.mjs',
        now: () => time, request, github: vi.fn(async () => '[[]]') };
    const status = () => observerCommand(['status', dir], io);
    const check = () => observerCommand(['check', dir, '/tools/gh', '4318'], io);

    expect(await check()).toMatchObject({ escalate: true });
    expect(await status()).toMatchObject({ last: { outageEscalatedAt: now.toISOString() } });
    expect(await check()).toMatchObject({ status: 'backoff' });
    expect(await status()).toMatchObject({ last: { outageEscalatedAt: now.toISOString() } });
    expect(request).toHaveBeenCalledTimes(1);

    time = new Date(+now + 300_000);
    request.mockResolvedValueOnce(Response.json({}));
    expect(await check()).toMatchObject({ escalate: false });
    expect(await status()).toMatchObject({ last: { outageEscalatedAt: now.toISOString() } });

    writeFileSync(join(dir, 'active-release.json'), JSON.stringify(active));
    time = new Date(+now + 900_000);
    request.mockResolvedValueOnce(Response.json(info));
    expect(await check()).toMatchObject({ escalate: false, observation: { reason: 'incident ledger unavailable' } });
    const recovered = await status();
    expect(recovered).toMatchObject({ last: { observation: { reason: 'incident ledger unavailable' } } });
    expect(recovered).not.toHaveProperty('last.outageEscalatedAt');
});
