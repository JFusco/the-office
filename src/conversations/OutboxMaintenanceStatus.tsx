import type { OfficeSnapshot } from '../shared';
import { mutedCopy } from '../ui';
import { vendorReadbackDetail } from '../contracts/vendor-review-readback';

/** A human reply is not evidence that an interrupted maintenance run can safely resume. */
export function OutboxMaintenanceStatus({ snapshot, actionId }: { snapshot: OfficeSnapshot; actionId: string }) {
    if (!actionId.startsWith('maintenance:')) return null;
    const run = snapshot.maintenance?.runs.find(item => item.id === actionId.slice('maintenance:'.length));
    if (!run) return null;
    if (run.status === 'completed' && run.nativeCompletion) return <div data-outbox-maintenance-status><p className="text-13 font-semibold">Native maintenance completed</p><p className={mutedCopy}>Publication, capture dispositions and cleanup were verified. Historical Office evidence remains incomplete; the original failure, retirement and retry history are preserved.</p></div>;
    if (run.retirement) return <div data-outbox-maintenance-status><p className="text-13 font-semibold">Retired as incomplete history</p><p className={mutedCopy}>{run.retirement.reason} Original status: {run.status}. This run was not completed or retried.</p></div>;
    if (snapshot.outbox.some(action => action.id === actionId && action.maintenanceReadback === 'original-vendor')) return <div data-outbox-maintenance-status>
        <p className="text-13 font-semibold">{run.vendorReadback ? 'Earlier changes verified' : 'Verify the original maintenance run'}</p>
        <p className={mutedCopy}>{vendorReadbackDetail(run)}</p>
    </div>;
    const missingOwnership = run.error.includes('incomplete-live-session-inventory');
    const missingOutput = run.error.includes('missing-persisted-command-output');
    return <div className="grid gap-2" data-outbox-maintenance-status>
        <p className="text-13 font-semibold">{missingOwnership || missingOutput ? 'The Office needs more evidence' : 'The maintenance run is unfinished'}</p>
        <p className={mutedCopy}>{missingOwnership ? 'The Office cannot tell who is still working on this run. Check the active sessions before anyone continues.' : 'Check the saved results and any attempted changes before starting another run.'} {missingOutput ? 'The original command output is missing. The team needs it to verify the result.' : ''}</p>
        {run.readbackRetry?.exhausted ? <p className={mutedCopy}>Automatic checks stopped after {run.readbackRetry.attempts} attempts. No further check is scheduled.</p> : null}
        <p className={mutedCopy}>You can ask Morgan about this run. A message cannot restart it or mark it complete.</p>
    </div>;
}
