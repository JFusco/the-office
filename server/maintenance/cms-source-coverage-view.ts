import { CMS_COVERAGE_SOURCE, cmsSourceCoverageMode, cmsSourceCoverageProject, type CmsSourceCoverageView } from '../../src/contracts/cms-source-coverage';
import type { DailyCheckpoint, MaintenanceRun, OfficeProject, OfficeSnapshot } from '../../src/shared';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const iso = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

function canonicalObservationTime(time: unknown): time is string {
    if (typeof time !== 'string' || !iso.test(time)) return false;
    const millis = Date.parse(time);
    return Number.isFinite(millis) && new Date(millis).toISOString() === time;
}

function countBy<T>(rows: readonly T[], key: (row: T) => string) {
    const counts = new Map<string, number>();
    for (const row of rows) {
        if (row) {
            const id = key(row);
            counts.set(id, (counts.get(id) ?? 0) + 1);
        }
    }
    return counts;
}

function emptyArray(value: unknown) {
    return Array.isArray(value) && value.length === 0;
}

export function cmsSourceCoverageView(project: OfficeProject, maintenance: OfficeSnapshot['maintenance'],
    checkpoints: readonly DailyCheckpoint[]): CmsSourceCoverageView | undefined {
    if (!cmsSourceCoverageProject(project) || !Array.isArray(maintenance?.runs) || !Array.isArray(checkpoints)) return;
    const counts = countBy(maintenance.runs, run => run.id);
    const checkpointsById = countBy(checkpoints, checkpoint => checkpoint.id);
    const checkpointsByRun = countBy(checkpoints, checkpoint => checkpoint.runId);
    const blockedCheckpoints = new Map(checkpoints.filter(checkpoint => checkpoint?.status === 'blocked').map(checkpoint => [checkpoint.id, checkpoint]));
    const contributions: CmsSourceCoverageView['contributions'] = [];
    for (const run of maintenance.runs) {
        if (typeof run?.id !== 'string' || run.id.length !== 36 || !uuid.test(run.id) || counts.get(run.id) !== 1 ||
            run.weekly !== true || !cmsSourceCoverageMode(run.cmsSourceCoverageMode) || run.retirement !== undefined ||
            run.stage !== 'vendor-review' || (run.status !== 'blocked' && run.status !== 'reconciled') ||
            !Array.isArray(run.steps)) continue;
        if (run.cmsSourceCoverageMode.origin === 'manual' && run.checkpointId === undefined) {
            if (checkpointsByRun.has(run.id)) continue;
        } else if (typeof run.checkpointId !== 'string' || !run.checkpointId || checkpointsById.get(run.checkpointId) !== 1 ||
            checkpointsByRun.get(run.id) !== 1 || blockedCheckpoints.get(run.checkpointId)?.runId !== run.id) continue;

        const vendorSteps = run.steps.filter(step => step?.stage === 'vendor-review');
        if (vendorSteps.length !== 1) continue;
        const [step] = vendorSteps;
        if (run.status === 'reconciled') {
            const latest = run.steps.at(-1);
            if (run.vendorReadback !== undefined || latest?.stage !== 'maintenance-readback' ||
                latest.role !== 'pm' || latest.result?.outcome !== 'passed') continue;
        }
        const result = step.result as (MaintenanceRun['steps'][number]['result'] & { findings?: unknown }) | undefined;
        if (step.role !== 'pm' || !canonicalObservationTime(step.at) ||
            result?.outcome !== 'blocked' || result.sourceCoverageReport !== CMS_COVERAGE_SOURCE.report ||
            !emptyArray(result.findings) || !emptyArray(result.candidates) || !emptyArray(result.receipts)) continue;
        contributions.push({ runId: run.id, observedAt: step.at });
    }
    if (!contributions.length) return;
    contributions.sort((first, second) => first.observedAt.localeCompare(second.observedAt) || first.runId.localeCompare(second.runId));
    return {
        id: `${project.id}:${CMS_COVERAGE_SOURCE.id}:${CMS_COVERAGE_SOURCE.report}`,
        source: { label: CMS_COVERAGE_SOURCE.label, url: CMS_COVERAGE_SOURCE.url },
        contributions,
    };
}
