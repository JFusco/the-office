import { cmsSourceCoverageProject } from '../../src/contracts/cms-source-coverage';
import { partialVendorReview } from './vendor-review-outcome';
import { publishedBrainCompletion, retiredBrainCompletion, type RefusedNativeClaim } from './brain/retired-completion';
import { brainCheckpointCompletion } from './brain/checkpoint-completion';
import { workKey } from '../../src/shared';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import type { DailyCheckpoint, MaintenanceRun, Receipt } from '../../src/shared';

/** A blocked checkpoint with exactly one run, nothing of its own in flight and no unsettled Office write. */
function settledRun(store: Store, checkpoint: DailyCheckpoint): MaintenanceRun | undefined {
    if (!['blocked', 'interrupted'].includes(checkpoint.status) || checkpoint.repairResume || checkpoint.continuationId) return;
    const runs = store.state.maintenance?.runs.filter(run => run.id === checkpoint.runId) || [], run = runs[0];
    const recoveries = store.state.coordination!.requests?.filter(request => request.key === checkpoint.id &&
        ['retry-checkpoint', 'reconcile-native-checkpoint'].includes(request.action)) || [];
    const workIds = [checkpoint.runId, checkpoint.id, ...recoveries.map(request => request.id)];
    if (runs.length !== 1 || run.checkpointId !== checkpoint.id || run.blockerFollowup ||
        recoveries.some(request => request.status === 'working') ||
        store.state.workLog?.some(work => workIds.includes(work.requestId || '') && ['running', 'stopping'].includes(work.status)) ||
        store.activeClaims().some(claim => workIds.includes(claim.work.id)) ||
        store.db.prepare("SELECT 1 FROM effects WHERE work_key=? AND status IN ('dispatching','uncertain')").get(
            workKey({ projectId: store.project.id, kind: 'maintenance', id: run.id }))) return;
    return run;
}

/**
 * The receipt rule the run was accepted under. A Brain run completes with a write the worker reported as refused
 * before it took effect (not verified, not uncertain): its outcome is known, nothing happened
 * (`brain/brain-result-stop.ts`). Every other project's run completes only with every receipt verified. A write of
 * unknown outcome never counts.
 */
function outcomeKnown(run: MaintenanceRun, receipt: { verified: boolean; uncertain: boolean }): boolean {
    return !receipt.uncertain && (receipt.verified || run.stage === 'brain-completed');
}

/** The native check reads the repository and its remote, so one checkpoint is checked at most this often. A pacing aid only: nothing is decided from it. */
const NATIVE_CHECK_INTERVAL_MS = 5 * 60 * 1000;
const nativeChecks = new WeakMap<Store, Map<string, number>>();

/** All projects reconcile stale checkpoints from their exact linked work, retaining the prior failure. */
export async function reconcileCompletedCheckpoints(store: Store, read?: (path: string) => string, execute?: typeof command, now = store.clock.now().getTime(),
    selected?: { checkpoint: DailyCheckpoint; retire?: () => void; refused?: readonly RefusedNativeClaim[];
        current: () => boolean; commit: (receipt: Receipt) => void }) {
    if (store.state.paused || store.state.draining || !store.state.coordination?.enabled) return;
    for (const checkpoint of store.state.coordination.checkpoints) {
        if (selected && (selected.checkpoint !== checkpoint || !selected.current())) continue;
        const run = settledRun(store, checkpoint);
        if (!run) continue;
        const review = run.steps.at(-1);
        const partialHandoff = cmsSourceCoverageProject(store.project) && run.weekly && run.stage === 'complete' &&
            run.issueHandoff?.retry?.history.length && run.issueHandoff.pending === undefined &&
            review?.stage === 'vendor-review' && partialVendorReview(review.result) && !review.result.candidates.length &&
            !review.result.receipts.length && 'findings' in review.result && Array.isArray(review.result.findings) &&
            run.issueHandoff.next === review.result.findings.length;
        const finished = run.status === 'completed' && ['complete', 'brain-completed'].includes(run.stage) &&
            !!run.endedAt && (review?.result.outcome === 'passed' || partialHandoff) &&
            run.steps.every(step => step.result.receipts.every(receipt => outcomeKnown(run, receipt)));
        const checked = nativeChecks.get(store) ?? nativeChecks.set(store, new Map()).get(store)!;
        if (!finished && !selected && now - (checked.get(checkpoint.id) ?? -Infinity) < NATIVE_CHECK_INTERVAL_MS) continue;
        if (!finished) checked.set(checkpoint.id, now);
        const binding = () => JSON.stringify({ run, checkpoint, workers: store.state.workLog?.filter(work => work.requestId === run.id && work.stage === 'brain-maintenance') });
        const before = binding();
        const priorRun = { status: run.status, stage: run.stage, endedAt: run.endedAt, error: run.error };
        const retired = selected?.retire ? await publishedBrainCompletion(store, checkpoint, run, read, execute, selected.refused) :
            !finished && run.retirement ? await retiredBrainCompletion(store, checkpoint, run, read, execute) : undefined;
        if (selected?.retire && !retired) return;
        const native = retired || (finished ? undefined : await brainCheckpointCompletion(store, checkpoint, run, read, execute));
        // The repository was read in between; the checkpoint must still be the settled one that was checked.
        if (!finished && (!native || settledRun(store, checkpoint) !== run || store.state.paused || store.state.draining ||
            before !== binding())) continue;
        // A single independently budgeted read must still own this exact target after the remote read.
        if (selected && !selected.current()) return;
        const at = store.clock.now().toISOString(), prior = structuredClone(checkpoint);
        const detail = retired ? `Native Brain maintenance for ${checkpoint.date} verified complete, including capture dispositions and publishing cleanup. Historical Office evidence gaps remain; original failure, retirement, receipts and retry history are retained.` : `Maintenance for ${checkpoint.date} verified complete. The stale checkpoint was reconciled automatically; original failure retained.`;
        store.transaction(() => {
            // An operator-approved disposition and its independently proved outcome commit together.
            selected?.retire?.();
            run.steps.push({ role: 'pm', stage: 'checkpoint-completion-readback', at, result: {
                outcome: 'passed', summary: detail, ledger: '', blocker: '', candidates: [],
                receipts: [{ id: `checkpoint:${checkpoint.id}:${run.id}`, action: 'checkpoint-completion-readback',
                    target: native?.native.id || run.id, verified: true, uncertain: false,
                    detail: JSON.stringify({ originalRunId: run.id, prior, priorRun, native, completionStage: run.stage, verifiedAt: at }) }],
            } });
            if (retired) {
                run.nativeCompletion = { verifiedAt: at, completedAt: retired.native.completedAt, historicalEvidence: 'incomplete' };
                run.status = 'completed'; run.stage = 'brain-completed';
                store.state.maintenance!.lastDaily = [store.state.maintenance!.lastDaily, checkpoint.date].sort().at(-1)!;
            }
            checkpoint.status = 'completed'; checkpoint.endedAt = at; checkpoint.detail = detail;
            store.emit('checkpoint-completion-reconciled', detail, 'pm');
            return selected?.commit(run.steps.at(-1)!.result.receipts[0]);
        });
        if (selected) return;
    }
}
