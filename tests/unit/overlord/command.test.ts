import { expect, test, vi } from 'vitest';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { observerCommand } from '../../../server/overlord/command';
import { fixture, now } from './fixture';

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
