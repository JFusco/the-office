import { expect, test } from 'vitest';
import { listenerHealth } from '../../../server/office/listener-health';
import type { OfficeSnapshot } from '../../../src/shared';
const now = Date.parse('2026-11-04T20:00:00Z');
const snapshot = () => ({ project: { id: 'cec', name: 'CEC' }, paused: false, coordination: { enabled: true, listener: { lastCheckedAt: '2026-11-04T19:59:00Z', error: '' }, requests: [] } }) as unknown as OfficeSnapshot;
test('successful CEC assignment evidence retains its own timestamp and expires', () => {
    const s = snapshot();
    expect(listenerHealth(s, now)).toMatchObject({ status: 'connected', checkedAt: s.coordination!.listener.lastCheckedAt, checkedLabel: 'Last successful assignment check' });
    expect(listenerHealth(s, now + 150000)).toMatchObject({ status: 'unknown', statusLabel: 'Check overdue' });
});
test('paused or disabled projects are not described as overdue even with old failures', () => {
    const s = snapshot(); s.coordination!.listener.error = 'old failure'; s.paused = true;
    expect(listenerHealth(s, now)).toMatchObject({ status: 'unknown', statusLabel: 'Paused', detail: 'Assignment checks wait until this project resumes.' });
    s.paused = false; s.coordination!.enabled = false;
    expect(listenerHealth(s, now)).toMatchObject({ statusLabel: 'Not enabled', detail: 'Assignment checks wait until the listener is enabled.' });
});
test('pending scheduler checks are explicit and missing history never gets the report timestamp', () => {
    const s = snapshot(); s.coordination!.listener.lastCheckedAt = '';
    s.coordination!.requests = [{ action: 'poll', status: 'queued' }] as any;
    expect(listenerHealth(s, now)).toMatchObject({ statusLabel: 'Check queued', checkedAt: '' });
    s.coordination!.requests![0].status = 'working';
    expect(listenerHealth(s, now)?.statusLabel).toBe('Checking assignments');
    s.coordination!.listener.error = 'read failed';
    expect(listenerHealth(s, now)?.statusLabel).toBe('Check failed');
});
test('a GitHub quota deferral is a plain status line in front of the standing error, until it ends', () => {
    const s = snapshot(), until = '2026-11-04T20:30:00.000Z';
    Object.assign(s.coordination!.listener, { error: 'API rate limit exceeded (HTTP 403)', lastCheckedAt: '2026-11-04T19:40:00Z', deferredUntil: until });
    expect(listenerHealth(s, now)).toMatchObject({ status: 'unknown', statusLabel: 'Waiting for GitHub quota', detail: `GitHub quota low. Observation resumes at Nov 4, 2026 at 3:30:00 PM EST.`, checkedAt: '2026-11-04T19:40:00Z' });
    expect(listenerHealth(s, Date.parse(until))).toMatchObject({ status: 'warning', statusLabel: 'Check failed' });
    s.paused = true;
    expect(listenerHealth(s, now)?.statusLabel).toBe('Paused');
});
test('an idle GitHub poll scheduled 120 s out keeps its read fresh 60 s longer; other listeners keep 150 s', () => {
    const read = Date.parse('2026-11-04T20:00:00Z'), at = (ms: number) => read + ms;
    const github = (nextCheckAt: string, listener: object = {}) => ({ project: { id: 'brain', name: 'Brain', provider: 'github' }, paused: false,
        coordination: { enabled: true, listener: { lastCheckedAt: '2026-11-04T20:00:00Z', nextCheckAt, error: '', ...listener }, requests: [] } }) as unknown as OfficeSnapshot;
    const idle = github('2026-11-04T20:02:03Z');
    expect(listenerHealth(idle, at(200000))).toMatchObject({ status: 'connected', expiresAt: '2026-11-04T20:03:30.000Z' });
    expect(listenerHealth(idle, at(210000))).toMatchObject({ status: 'unknown', statusLabel: 'Check overdue', detail: expect.stringContaining('last 3½ minutes') });
    // A next check one minute out, a forced check, a deferral and a Jira listener all keep the 150 s window.
    for (const s of [github('2026-11-04T20:01:03Z'), github(''), github('2026-11-04T20:02:03Z', { deferredUntil: '2026-11-04T19:59:00Z' }),
        { ...idle, project: { id: 'cec', name: 'CEC', provider: 'azure' } } as unknown as OfficeSnapshot]) {
        expect(listenerHealth(s, at(149000))?.status).toBe('connected');
        expect(listenerHealth(s, at(150000))).toMatchObject({ status: 'unknown', statusLabel: 'Check overdue', detail: expect.stringContaining('last 2½ minutes') });
    }
});
