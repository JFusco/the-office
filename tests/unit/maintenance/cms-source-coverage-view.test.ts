import { afterEach, expect, test } from 'vitest';
import { cmsSourceCoverageView } from '../../../server/maintenance/cms-source-coverage-view';
import { publicMaintenance } from '../../../server/maintenance/public-maintenance';
import { projectById } from '../../../server/office/projects';
import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import type { DailyCheckpoint, MaintenanceResult, MaintenanceRun, OfficeSnapshot } from '../../../src/shared';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';

afterEach(cleanupFakes);

const source = CMS_COVERAGE_SOURCE;
const originalAt = '2026-11-23T21:05:00.000Z';
const recentAt = '2026-11-30T21:05:00.000Z';
const savedResult = { outcome: 'blocked', summary: 'Review is incomplete.', blocker: 'Source scan coverage is incomplete.', ledger: '',
    sourceCoverageReport: source.report, findings: [], candidates: [], receipts: [] } satisfies MaintenanceResult & { findings: unknown[] };

function report(id: string, at = originalAt): MaintenanceRun {
    return {
        id, status: 'blocked', stage: 'vendor-review', weekly: true, requestedAt: at, startedAt: at, endedAt: at,
        error: savedResult.blocker, issueHandoff: { next: 0 }, cmsSourceCoverageMode: { version: 1, origin: 'manual' }, timing: [],
        steps: [{ stage: 'vendor-review', role: 'pm', at, result: structuredClone(savedResult) }],
    };
}

function checkpoint(id: string, runId: string, status: DailyCheckpoint['status'] = 'blocked'): DailyCheckpoint {
    return { id, runId, status, date: '2026-11-30', dueAt: recentAt, requestedAt: recentAt, startedAt: recentAt, endedAt: recentAt, detail: savedResult.blocker };
}

function maintenance(runs: MaintenanceRun[]): NonNullable<OfficeSnapshot['maintenance']> {
    return { runs, lastDaily: '2026-12-01', lastWeekly: '2026-11-16', ledger: 'Original follow-up ledger.' };
}

test('equivalent reports retain separate observations across store restart and a newer daily run', () => {
    const f = fakeGitHub(5, { onDisk: true });
    const { store } = f;
    const first = report(crypto.randomUUID()), second = report(crypto.randomUUID(), recentAt);
    second.cmsSourceCoverageMode = { version: 1, origin: 'checkpoint' };
    second.checkpointId = 'weekly-checkpoint';
    const daily = { ...report(crypto.randomUUID(), '2026-12-01T21:05:00.000Z'), weekly: false, status: 'completed' as const,
        stage: 'complete', error: '', steps: [], cmsSourceCoverageMode: undefined };
    store.state.maintenance = maintenance([second, first, daily]);
    store.state.coordination!.checkpoints = [checkpoint(second.checkpointId, second.id)];
    store.save();

    const before = structuredClone(store.state);
    const expected = {
        id: `${source.projectId}:${source.id}:${source.report}`,
        source: { label: source.label, url: source.url },
        contributions: [{ runId: first.id, observedAt: originalAt }, { runId: second.id, observedAt: recentAt }],
    };
    for (let count = 0; count < 2; count++) {
        const projected = publicMaintenance(store.project, store.state)!;
        expect(projected.cmsSourceCoverage).toEqual(expected);
        expect(projected.runs.at(-1)?.id).toBe(daily.id);
        expect(JSON.stringify(projected.runs)).not.toMatch(/cmsSourceCoverageMode|sourceCoverageReport/);
    }
    expect(store.state).toEqual(before);
    const reopened = f.reopen().store;
    expect(publicMaintenance(reopened.project, reopened.state)?.cmsSourceCoverage).toEqual(expected);
    expect(reopened.state.maintenance).toEqual(JSON.parse(JSON.stringify(before.maintenance)));
    expect(reopened.state.coordination?.checkpoints).toEqual(before.coordination?.checkpoints);
    expect(f.state.calls).toEqual([]);
    expect(cmsSourceCoverageView(projectById('brain'), reopened.state.maintenance, [])).toBeUndefined();
});

test('checkpoint identity must be blocked, reciprocal and unique in both directions', () => {
    const project = projectById(source.projectId);
    const scheduled = report(crypto.randomUUID());
    const manual = report(crypto.randomUUID());
    const stored = maintenance([scheduled, manual]);
    scheduled.cmsSourceCoverageMode = { version: 1, origin: 'checkpoint' };
    const projectReports = (checkpoints: DailyCheckpoint[]) => cmsSourceCoverageView(project, stored, checkpoints)?.contributions.map(row => row.runId);
    expect(projectReports([])).toEqual([manual.id]);
    expect(projectReports([checkpoint('mirror', scheduled.id)])).toEqual([manual.id]);
    scheduled.checkpointId = 'mirror';
    expect(projectReports([])).toEqual([manual.id]);
    expect(projectReports([checkpoint('mirror', scheduled.id, 'working')])).toEqual([manual.id]);
    expect(projectReports([checkpoint('mirror', scheduled.id), checkpoint('other', scheduled.id)])).toEqual([manual.id]);
    expect(projectReports([checkpoint('mirror', scheduled.id), checkpoint('mirror', manual.id)])).toBeUndefined();
    expect(projectReports([checkpoint('mirror', scheduled.id), checkpoint('manual-half-link', manual.id)])).toEqual([scheduled.id]);
    expect(projectReports([checkpoint('mirror', scheduled.id)])).toEqual([scheduled.id, manual.id].sort());
    expect(projectReports('malformed checkpoint collection' as unknown as DailyCheckpoint[])).toBeUndefined();
    scheduled.checkpointId = 11 as unknown as string;
    expect(projectReports([checkpoint(11 as unknown as string, scheduled.id)])).toEqual([manual.id]);
    manual.checkpointId = 'manual-mirror';
    expect(projectReports([checkpoint('manual-mirror', manual.id)])).toEqual([manual.id]);
});

test('malformed or conflicting evidence omits only its contribution and never enters the allowed view', () => {
    const project = projectById(source.projectId);
    const valid = report(crypto.randomUUID(), recentAt);
    const idCases = [
        'd317dba0-16ea-3db9-be73-0c931d40bf31', 'd317dba0-16ea-4db9-7e73-0c931d40bf31',
        'd317dba0-16ea-4db9-BE73-0c931d40bf31', 'd317dba0-16ea-4db9-be73-0c931d40bf31\n',
        '/private/noncanonical-run-owner', 123 as unknown as string,
    ];
    const atCases = ['2026-11-23T16:05:00.000-05:00', '2026-11-23T21:05:00Z', '2026-02-30T21:05:00.000Z',
        '2026-11-23T24:00:00.000Z', '/private/noncanonical-observation-owner', 123 as unknown as string];
    const multiple = report(crypto.randomUUID());
    multiple.steps.push(structuredClone(multiple.steps[0]));
    const duplicate = report(crypto.randomUUID());
    const retired = { ...report(crypto.randomUUID()), retirement: { id: 'retired' } as unknown as MaintenanceRun['retirement'] };
    const unsupported = report(crypto.randomUUID());
    unsupported.steps[0].result.sourceCoverageReport = { report: source.report, rawBody: '/private/capture' } as unknown as typeof source.report;
    const withFindings = report(crypto.randomUUID());
    Object.assign(withFindings.steps[0].result, { findings: [{ id: 'separate finding' }] });
    const withoutReceiptsArray = report(crypto.randomUUID());
    Object.assign(withoutReceiptsArray.steps[0].result, { receipts: null });
    const withCandidate = report(crypto.randomUUID());
    Object.assign(withCandidate.steps[0].result, { candidates: [{ issue: 41 }] });
    const withWrongRole = report(crypto.randomUUID());
    withWrongRole.steps[0].role = 'developer';
    const stored = maintenance([
        ...idCases.map(id => report(id)), ...atCases.map(at => report(crypto.randomUUID(), at)), valid,
        multiple, duplicate, structuredClone(duplicate), retired, unsupported, withFindings, withoutReceiptsArray, withCandidate, withWrongRole,
        { ...report(crypto.randomUUID()), cmsSourceCoverageMode: undefined },
        { ...report(crypto.randomUUID()), status: 'interrupted' },
        { ...report(crypto.randomUUID()), cmsSourceCoverageMode: { version: 2, origin: 'manual' } as unknown as MaintenanceRun['cmsSourceCoverageMode'] },
    ]);
    expect(cmsSourceCoverageView(project, stored, [])?.contributions).toEqual([{ runId: valid.id, observedAt: recentAt }]);
});
