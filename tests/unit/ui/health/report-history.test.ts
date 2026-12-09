import { expect, test } from 'vitest';
import { reportHistory } from '../../../../src/health/report-history';
import type { ITFollowUp, ITReport } from '../../../../src/shared';

const watch: ITFollowUp = { id: 'session-visibility', owner: 'IT', detail: 'Ellis keeps reading the session inventory.', routine: true };
const team: ITFollowUp = { id: 'closeout:1', owner: 'Morgan', detail: 'Inspect the closeout.' };
const report = (id: string, followUps: ITFollowUp[]) => ({ id, at: '2026-12-09T11:47:23.950Z', status: 'monitoring', summary: 'Ellis checked.', actions: [], followUps, notified: [], fingerprint: id }) as ITReport;

test('a follow-up repeated across reports is shown once, under the newest report that carries it', () => {
    const reports = [report('r0', [team]), report('r1', [watch, team]), report('r2', [watch]), report('r3', [watch]), report('r4', [watch])];
    expect(reportHistory(reports).map(({ report, followUps }) => [report.id, followUps.map(f => f.id)])).toEqual([
        ['r4', ['session-visibility']], ['r3', []], ['r2', []], ['r1', ['closeout:1']],
    ]);
    expect(reports[1].followUps).toEqual([watch, team]);
});
