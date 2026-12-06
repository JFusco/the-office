import { expect, test } from 'vitest';
import { pilotReleasedAt, RELEASE_RECEIPT } from '../../../../server/jira-azure/taken-back/released';
import { decision } from '../parking/fixtures';

const update = (at: string, receipt: object) => ({ stage: 'mailbox' as const, target: 'To Do', at, result: decision('', { outcome: 'passed', receipts: [{ id: 'move', action: 'jira-transition', target: 'CEC-900', verified: true, uncertain: false, detail: '', ...receipt }] }) });

test('the latest verified release receipt on the ticket dates its release', () => {
    expect(pilotReleasedAt({})).toBeUndefined();
    expect(pilotReleasedAt({ progressUpdates: [update('2026-10-31T19:00:00Z', {})] })).toBeUndefined();
    const released = [update('2026-10-31T19:00:00Z', {}), update('2026-10-31T20:00:00Z', { id: RELEASE_RECEIPT + 'run-900', action: 'jira-read-only' }), update('2026-11-02T08:00:00Z', {})];
    expect(pilotReleasedAt({ progressUpdates: released })).toBe('2026-10-31T20:00:00Z');
    expect(pilotReleasedAt({ progressUpdates: [...released, update('2026-11-03T09:00:00Z', { id: RELEASE_RECEIPT + 'run-901', action: 'jira-read-only' })] })).toBe('2026-11-03T09:00:00Z');
});

test('an unverified or uncertain receipt releases nothing', () => {
    for (const receipt of [{ verified: false }, { uncertain: true }])
        expect(pilotReleasedAt({ progressUpdates: [update('2026-10-31T20:00:00Z', { id: RELEASE_RECEIPT + 'run-900', ...receipt })] })).toBeUndefined();
});
