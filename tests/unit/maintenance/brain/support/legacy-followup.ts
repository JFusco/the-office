import type { MaintenanceRun } from '../../../../../src/shared';

export function savedLegacyFollowup(run: MaintenanceRun, issue: number, url: string, human: string) {
    run.blockerFollowup = { status: 'queued', issue, human, detail: '' };
    run.steps.push({ role: 'pm', stage: 'maintenance-blocker', at: '', result: { outcome: 'passed', summary: 'Saved handoff',
        blocker: '', ledger: 'Nightly stayed incomplete', candidates: [],
        receipts: [{ id: 'repair', action: 'adopt-issue', target: url, verified: true, uncertain: false, detail: 'Existing issue verified' }] } });
}
