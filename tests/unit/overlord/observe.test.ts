import { expect, test, vi } from 'vitest';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { existsSync, writeFileSync } from 'node:fs';
import { acquireDeployLock } from '../../../server/release/deploy-lock';
import { checkpoint, project } from '../../../server/overlord/checkpoint';
import { Store } from '../../../server/store/store';
import { observe } from '../../../server/overlord/observe';
import { fixture, now } from './fixture';

test('an intervening pause, release change or deployment lock prevents the recovery POST', async () => {
    const { dir, source, active, info } = fixture();
    Object.assign(info, { repairResumes: { enabled: true } });
    writeFileSync(join(dir, 'recovery.key'), 'a'.repeat(64), { mode: 0o600 });
    const drive = { port: 4318, request: vi.fn<typeof fetch>() };
    const release = vi.fn(source.release).mockReturnValueOnce(active).mockReturnValueOnce(active)
        .mockReturnValue({ ...active, operation: 'another-release' });
    expect(await observe(dir, { ...source, release }, now, drive)).toMatchObject({ lastDrive: { outcome: 'deferred' } });
    const locked = vi.fn(source.locked).mockReturnValueOnce(false).mockReturnValueOnce(false).mockReturnValue(true);
    expect(await observe(dir, { ...source, locked }, now, drive)).toMatchObject({ lastDrive: { outcome: 'deferred' } });
    const owners = async () => {
        writeFileSync(join(dir, 'PAUSE'), '');
        return new Map<string, string>();
    };
    expect(await observe(dir, { ...source, owners }, now, drive)).toMatchObject({ status: 'paused' });
    expect(drive.request).not.toHaveBeenCalled();
});

test('a pending operation discovered after ownership reads defers even an unchanged drive', async () => {
    const { dir, source, info } = fixture();
    Object.assign(info, { repairResumes: { enabled: true } });
    writeFileSync(join(dir, 'recovery.key'), 'a'.repeat(64), { mode: 0o600 });
    const drive = { port: 4318, request: vi.fn<typeof fetch>() };
    await observe(dir, source, now);
    const owners = async () => {
        const store = new Store(join(dir, 'checkpoint.sqlite'), project, dir);
        try { store.claimWork({ projectId: project.id, kind: 'reconciliation', id: 'one-repair' }, 'old', 'repair', 'operations'); }
        finally { store.db.close(); }
        return new Map<string, string>();
    };
    expect(await observe(dir, { ...source, owners }, now, drive)).toMatchObject({ changed: false, lastDrive: { outcome: 'deferred' } });
    expect(await observe(dir, source, now, drive)).toMatchObject({ status: 'reconcile' });
    expect(drive.request).not.toHaveBeenCalled();
});

test('an unrelated release, restart and unchanged wake do not write a new checkpoint or claim', async () => {
    const { dir, active, info, source, item } = fixture();
    expect(await observe(dir, source, now)).toMatchObject({ changed: true, model: null });
    const first = checkpoint(dir);
    info.release.commit = active.commit = 'f'.repeat(40);
    info.serviceInstanceId = 'restarted';
    expect(await observe(dir, source, new Date(+now + 300000))).toMatchObject({ changed: false });
    expect(checkpoint(dir)).toEqual(first);
    item.subjects[0].head = 'changed';
    expect(await observe(dir, source, new Date(+now + 600000))).toMatchObject({ changed: true });
});

test('overlap, a locked controller and an independent pause all prevent a read', async () => {
    const { dir, source } = fixture();
    const lock = acquireDeployLock(dir, 'other');
    source.read = vi.fn(source.read);
    try { await expect(observe(dir, source, now)).rejects.toThrow(); } finally { lock.release(); }
    await observe(dir, { ...source, locked: () => true }, now);
    expect(checkpoint(dir).last?.observation.selected).toBeNull();
    writeFileSync(join(dir, 'PAUSE'), '');
    expect((await observe(dir, source, now)).status).toBe('paused');
    expect(source.read).not.toHaveBeenCalled();
});

test('an observation reclaims the private lock of an exited process', async () => {
    const { dir, source, item } = fixture();
    const child = spawnSync(process.execPath, ['-e', ''], { timeout: 5000 });
    expect(child.status).toBe(0);
    const lock = join(dir, 'deploy.lock');
    writeFileSync(lock, JSON.stringify({ pid: child.pid, operation: 'observe', at: now.toISOString() }));
    expect(await observe(dir, source, now)).toMatchObject({ status: 'checked', observation: { selected: item.id } });
    expect(existsSync(lock)).toBe(false);
    expect(existsSync(lock + '.reclaim')).toBe(false);
});

test('one outage has one escalation, bounded backoff and a fresh read after recovery', async () => {
    const { dir, source } = fixture();
    const bad = { ...source, read: vi.fn().mockRejectedValue(Error('never log this')) };
    const at = (minutes: number) => new Date(+now + minutes * 60_000);
    const outageEscalatedAt = now.toISOString();
    expect(await observe(dir, bad, now)).toMatchObject({ escalate: true, outageEscalatedAt });
    expect(await observe(dir, bad, at(5))).toMatchObject({ escalate: false, failures: 2, outageEscalatedAt });
    expect((await observe(dir, bad, at(10))).status).toBe('backoff');
    expect(await observe(dir, { ...bad, locked: () => true }, at(15))).toMatchObject({
        escalate: false, outageEscalatedAt, observation: { reason: 'deployment in progress or stopped' },
    });
    expect(bad.read).toHaveBeenCalledTimes(2);
    expect(await observe(dir, bad, at(35))).toMatchObject({ escalate: false, failures: 4, outageEscalatedAt });
    expect(checkpoint(dir).last?.outageEscalatedAt).toBe(outageEscalatedAt);
    expect(await observe(dir, source, at(75))).toMatchObject({ changed: true, failures: 0, escalate: false });
    expect(checkpoint(dir).last).not.toHaveProperty('outageEscalatedAt');
    expect(await observe(dir, bad, at(80))).toMatchObject({
        escalate: true, outageEscalatedAt: at(80).toISOString(),
    });
});
