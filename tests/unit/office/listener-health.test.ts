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
