import { vendorCheckpointMirror } from '../../src/contracts/vendor-review-readback';
import { localVendorReadback, requiresVendorReadback } from './vendor-readback-action';
import type { DailyCheckpoint, MaintenanceRun, OfficeSnapshot } from '../../src/shared';
import { maintenanceSuperseded } from './superseded';
import { sourceRechecked } from './source-recheck';
import { repeatedVendorReviewBlock } from './repeated-vendor-block';
import { leftToNextRun } from './single-missed-run';

export function maintenanceNeedsFollowup(state: OfficeSnapshot, run: MaintenanceRun): boolean {
    return !run.retirement && ['blocked', 'interrupted'].includes(run.status) &&
        !(run.sourceRecheck && sourceRechecked(state, run.id)) &&
        (!run.readbackRetry || !!run.readbackRetry.exhausted || localVendorReadback(state, run, true)) && !maintenanceSuperseded(state, run);
}

/**
 * One vendor evidence failure belongs to Morgan's maintenance view; a repeated one reaches Joe. Questions surface separately.
 * On a hands-off project one missed daily run is left to the next scheduled run; a second in a row reaches Joe.
 */
export function maintenanceNeedsHumanFollowup(state: OfficeSnapshot, run: MaintenanceRun, now = new Date()): boolean {
    return requiresVendorReadback(state, run) ? ['blocked', 'interrupted'].includes(run.status) : maintenanceNeedsFollowup(state, run) && (run.stage !== 'vendor-review' || repeatedVendorReviewBlock(state, run)) && !leftToNextRun(state, run, now);
}

/** A checkpoint and its failed run share one follow-up owner; neither history is removed. */
export function checkpointHasMaintenanceAlert(state: OfficeSnapshot, checkpoint: DailyCheckpoint): boolean {
    return !checkpoint.repairResume?.needsFollowup &&
        !!state.maintenance?.runs.some(run => run.id === checkpoint.runId && (localVendorReadback(state, run, true) ? vendorCheckpointMirror(run, checkpoint) : maintenanceNeedsFollowup(state, run)));
}
