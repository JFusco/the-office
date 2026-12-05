import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { ITFollowUps } from '../../../src/health/ITFollowUps';
import { OutboxMaintenanceStatus } from '../../../src/conversations/OutboxMaintenanceStatus';
import type { ITState, OfficeSnapshot } from '../../../src/shared';

test('retired diagnostics remain visibly incomplete and do not conceal an unrelated current fault', () => {
    const retirement = { kind: 'incomplete-history', reason: 'Joe accepted the missing historical snapshots.', at: '2026-11-12T20:00:00Z', requestId: 'disposition', recordSha256: 'a'.repeat(64) };
    const it = { investigations: [{ id: 'old-case', source: { id: 'old-worker', ticket: 'GH-350' }, attempts: 3, status: 'blocked', retirement }] } as ITState;
    const html = renderToStaticMarkup(createElement(ITFollowUps, { it, followUps: [{ id: 'unrelated', owner: 'You', detail: 'Current provider needs access' }] }));
    expect(html).toContain('historical warnings acknowledged by Joe');
    expect(html).toContain('causes remain unresolved');
    expect(html).toContain('Original status: blocked');
    expect(html).toContain('3 diagnosis attempts retained');
    expect(html).toContain('Current provider needs access');
    expect(html).not.toContain('investigations remain unresolved');
    const snapshot = { maintenance: { runs: [{ id: 'old-run', status: 'blocked', retirement }] } } as unknown as OfficeSnapshot;
    const maintenance = renderToStaticMarkup(createElement(OutboxMaintenanceStatus, { snapshot, actionId: 'maintenance:old-run' }));
    expect(maintenance).toContain('Retired as incomplete history');
    expect(maintenance).toContain('not completed or retried');
    expect(maintenance).not.toContain('ask Morgan');
});

test("retirement history credits Joe only for his own records and names the Overseer and its incident on the Overseer's", () => {
    const joe = { kind: 'incomplete-history', reason: 'Joe accepted the missing historical snapshots.', at: '2026-11-12T20:00:00Z', requestId: 'disposition', recordSha256: 'a'.repeat(64) };
    const overseer = { kind: 'incomplete-history', reason: 'Retired as incomplete history by the Overseer for incident inc-0000000000000001: stale.', at: '2026-11-20T20:00:00Z', recordSha256: 'b'.repeat(64), actor: { kind: 'overseer', incident: 'inc-0000000000000001', event: 'inc-settlement:00000000-0000-4000-8000-000000000001', settlement: 'c'.repeat(64) } };
    const render = (retirements: object[]) => renderToStaticMarkup(createElement(ITFollowUps, { it: { investigations: retirements.map((retirement, index) => ({ id: `case-${index}`, source: { id: `w-${index}`, ticket: '' }, attempts: 2, status: 'blocked', retirement })) } as ITState, followUps: [] }));
    expect(render([joe])).toContain('acknowledged by Joe');
    const mixed = render([joe, overseer]);
    expect(mixed).toContain('2 historical warnings retired as incomplete history');
    expect(mixed).not.toContain('acknowledged by Joe');
    expect(mixed).toContain('Retired by the Overseer for incident inc-0000000000000001, not by Joe.');
    expect(mixed).toContain('2 diagnosis attempts retained. Original status: blocked.');
    const only = render([overseer]);
    expect(only).toContain('1 historical warnings retired by the Overseer');
    expect(only).not.toContain('acknowledged by Joe');
});

test('verified native completion retains the historical warning without saying the run never completed', () => {
    const snapshot = { maintenance: { runs: [{ id: 'original', status: 'completed', retirement: {kind: 'incomplete-history'}, nativeCompletion: {historicalEvidence: 'incomplete'} }] } } as unknown as OfficeSnapshot;
    const html = renderToStaticMarkup(createElement(OutboxMaintenanceStatus, { snapshot, actionId: 'maintenance:original' }));
    expect(html).toContain('Native maintenance completed');
    expect(html).toContain('Historical Office evidence remains incomplete');
    expect(html).not.toContain('not completed or retried');
});
