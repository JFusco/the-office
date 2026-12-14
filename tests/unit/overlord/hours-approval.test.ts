import { chmodSync, linkSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { hoursApproval, hoursReports } from '../../../server/overlord/hours-approval';
import { fixture, now } from './fixture';

test('authorization is a private, expiring grant on exactly one release and proven publication', () => {
    const { dir, active } = fixture();
    const path = join(dir, 'hours-approval.json');
    const approval = { version: 1, commit: active.commit, projectId: 'library', entryId: 'GH-123:2026-12-01',
        publicationId: 'retry', fingerprint: 'f'.repeat(64), issuedAt: now.toISOString(),
        expiresAt: new Date(+now + 900_000).toISOString() };
    const put = (changes = {}) => writeFileSync(path, JSON.stringify({ ...approval, ...changes }), { mode: 0o600 });
    const read = (at = now) => hoursApproval(dir, active.commit, at);
    expect(read()).toBeUndefined();
    put();
    expect(read()?.value).toEqual(approval);
    expect(hoursApproval(dir, 'f'.repeat(40), now)).toBeUndefined();
    expect(read(new Date(+now - 1))).toBeUndefined();
    expect(read(new Date(+now + 900_000))).toBeUndefined();
    for (const changes of [{ projectId: '*' }, { fingerprint: '' }, { payload: { hours: 10 } },
        { expiresAt: new Date(+now + 900_001).toISOString() }]) {
        put(changes);
        expect(read()).toBeUndefined();
    }
    put();
    chmodSync(path, 0o644);
    expect(read()).toBeUndefined();
    chmodSync(path, 0o600);
    linkSync(path, path + '.alias');
    expect(read()).toBeUndefined();
    unlinkSync(path);
    symlinkSync(path + '.alias', path);
    expect(read()).toBeUndefined();
});

test('bounded drive reports can cover an entire recovery request', () => {
    const report = { projectId: 'library', entryId: 'GH-123:2026-12-01', state: 'field-changed' };
    expect(hoursReports.parse(Array(100).fill(report))).toHaveLength(100);
    expect(hoursReports.safeParse(Array(101).fill(report)).success).toBe(false);
});
