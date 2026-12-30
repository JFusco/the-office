import type { MaintenanceRun, OfficeProject, OfficeSnapshot } from '../../src/shared';
import { cmsSourceCoverageView } from './cms-source-coverage-view';
import type { CmsSourceHandoffView } from '../../src/contracts/cms-source-coverage';

export function publicMaintenanceRun(run: MaintenanceRun): MaintenanceRun {
    if (!run || typeof run !== 'object' || Array.isArray(run)) return run;
    const { cmsSourceCoverageMode: _privateMode, followUpEvidence: _privateEvidence, ...view } = run;
    if (!Array.isArray(view.steps)) return view;
    return { ...view, steps: view.steps.map(step => {
        if (!step?.result || typeof step.result !== 'object' || Array.isArray(step.result)) return step;
        const { sourceCoverageReport: _privateReport, ...result } = step.result;
        return { ...step, result };
    }) };
}

export function publicMaintenance(project: OfficeProject, state: OfficeSnapshot, handoff?: CmsSourceHandoffView): OfficeSnapshot['maintenance'] {
    if (!state.maintenance) return handoff ? { runs: [], lastDaily: '', lastWeekly: '', ledger: '', cmsSourceHandoff: handoff } : undefined;
    const { cmsSourceCoverage: _savedView, cmsSourceHandoff: _savedHandoff, ...maintenance } = state.maintenance;
    const cmsSourceCoverage = cmsSourceCoverageView(project, maintenance, state.coordination ? state.coordination.checkpoints : []);
    return {
        ...maintenance,
        runs: Array.isArray(maintenance.runs) ? maintenance.runs.map(publicMaintenanceRun) : maintenance.runs,
        ...(cmsSourceCoverage ? { cmsSourceCoverage } : {}),
        ...(handoff ? { cmsSourceHandoff: handoff } : {}),
    };
}
