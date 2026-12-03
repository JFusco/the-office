import type { MaintenanceRun, OfficeProject, OfficeSnapshot } from '../../src/shared';
import { cmsSourceCoverageView } from './cms-source-coverage-view';

export function publicMaintenanceRun(run: MaintenanceRun): MaintenanceRun {
    if (!run || typeof run !== 'object' || Array.isArray(run)) return run;
    const { cmsSourceCoverageMode: _privateMode, ...view } = run;
    if (!Array.isArray(view.steps)) return view;
    return { ...view, steps: view.steps.map(step => {
        if (!step?.result || typeof step.result !== 'object' || Array.isArray(step.result)) return step;
        const { sourceCoverageReport: _privateReport, ...result } = step.result;
        return { ...step, result };
    }) };
}

export function publicMaintenance(project: OfficeProject, state: OfficeSnapshot): OfficeSnapshot['maintenance'] {
    if (!state.maintenance) return state.maintenance;
    const { cmsSourceCoverage: _savedView, ...maintenance } = state.maintenance;
    const cmsSourceCoverage = cmsSourceCoverageView(project, maintenance, state.coordination ? state.coordination.checkpoints : []);
    return {
        ...maintenance,
        runs: Array.isArray(maintenance.runs) ? maintenance.runs.map(publicMaintenanceRun) : maintenance.runs,
        ...(cmsSourceCoverage ? { cmsSourceCoverage } : {}),
    };
}
