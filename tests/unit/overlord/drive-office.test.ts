import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { driveOffice, recoveryStatus } from '../../../server/overlord/drive-office';
import { fixture, now } from './fixture';

const at = now.toISOString(), key = 'f'.repeat(64);
const target = { id: 'inc-' + '3'.repeat(16), revision: 7, digests: ['4'.repeat(64)] };
const batch = { instance: 'service', commit: 'a'.repeat(40), targets: [target] };
const receipt = { key: 'b'.repeat(64), state: 'verified', reason: 'private case detail' };

test('a single loopback POST returns only counts to local status and never records credentials or evidence', async () => {
    const { dir } = fixture();
    const request = vi.fn<typeof fetch>().mockResolvedValue(Response.json({ cases: [receipt,
        { ...receipt, key: 'c'.repeat(64), state: 'waiting' }, { ...receipt, key: 'd'.repeat(64), state: 'held' }] }));
    expect(recoveryStatus(dir)).toEqual({ configured: false, owner: null, lastDrive: null });
    writeFileSync(join(dir, 'recovery.key'), key, { mode: 0o600 });
    const result = await driveOffice(dir, { port: 4318, request }, batch, at, () => true);
    expect(result).toEqual({ at, outcome: 'received', targets: 1, verified: 1, held: 1, waiting: 1 });
    expect(request).toHaveBeenCalledTimes(1);
    expect(request).toHaveBeenCalledWith('http://127.0.0.1:4318/api/overlord/recoveries', {
        redirect: 'error', method: 'POST', headers: { 'content-type': 'application/json', 'x-office-overlord': key },
        signal: expect.any(AbortSignal), body: JSON.stringify(batch),
    });
    const path = join(dir, 'last-drive.json');
    expect(statSync(path).mode & 0o777).toBe(0o600);
    expect(JSON.parse(readFileSync(path, 'utf8'))).toEqual(result);
    expect(recoveryStatus(dir)).toEqual({ configured: true, owner: 'Overlord', lastDrive: result });
    writeFileSync(path, JSON.stringify({ ...result, reason: receipt.reason }));
    expect(recoveryStatus(dir).lastDrive).toBeNull();
});

test('refuses oversized batches as a whole, missing credentials and changes at the last guard', async () => {
    const { dir } = fixture(), request = vi.fn<typeof fetch>();
    const send = (targets: typeof batch.targets, allowed = true) =>
        driveOffice(dir, { port: 4318, request }, { ...batch, targets }, at, () => allowed);
    expect((await send([])).outcome).toBe('idle');
    expect((await send(batch.targets)).outcome).toBe('not-configured');
    writeFileSync(join(dir, 'recovery.key'), key, { mode: 0o600 });
    expect((await send(batch.targets, false)).outcome).toBe('deferred');
    expect((await send(Array.from({ length: 17 }, () => target))).outcome).toBe('over-limit');
    expect((await send([{ ...target, digests: Array(101).fill(target.digests[0]) }])).outcome).toBe('over-limit');
    expect(request).not.toHaveBeenCalled();
});

test('a lost, redirected, oversized or invalid receipt stays unconfirmed without a resend', async () => {
    const { dir } = fixture(), request = vi.fn<typeof fetch>();
    writeFileSync(join(dir, 'recovery.key'), key, { mode: 0o600 });
    request.mockRejectedValueOnce(Error('private transport error'))
        .mockResolvedValueOnce(new Response(null, { status: 307 }))
        .mockResolvedValueOnce(new Response('x'.repeat(128 * 1024 + 1)))
        .mockResolvedValueOnce(Response.json({ cases: [{ ...receipt, state: 'dispatched' }] }))
        .mockResolvedValueOnce(Response.json({ cases: Array(101).fill(receipt) }));
    for (let n = 1; n <= 5; n++) {
        const saved = await driveOffice(dir, { request, port: 4318 }, batch, at, () => true);
        expect(saved).toEqual({ at, outcome: 'unconfirmed', targets: 1, verified: 0, held: 0, waiting: 0 });
        expect(recoveryStatus(dir).lastDrive).toEqual(saved);
        expect(request).toHaveBeenCalledTimes(n);
    }
});
