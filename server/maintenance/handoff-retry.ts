import { cmsSourceCoverageProject } from '../../src/contracts/cms-source-coverage';
import type { MaintenanceRun } from '../../src/shared';
import { handsOff } from '../delivery/harness/scope';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { CommandFailure } from '../workers/process';
import { partialVendorReview } from './vendor-review-outcome';
import { vendorFinding } from './vendor-finding';

const legacyTimeout = 'Error: gh read timed out; saved observations retained; safe to retry the read';
const delays = [60_000, 300_000, 900_000];
const binding = (run: MaintenanceRun) => digest([run.id, run.checkpointId, run.startedAt, run.steps, run.issueHandoff?.next]);

export function recordHandoffFailure(run: MaintenanceRun, error: unknown) {
    if (run.stage !== 'issue-handoff' || !run.issueHandoff) return;
    const prior = run.issueHandoff.retry;
    run.issueHandoff.retry = { history: prior?.history ?? [], transient: error instanceof CommandFailure &&
        error.category === 'transient-read', binding: binding(run) };
}

/** No handoff intent of any state, and both worker stages already accepted. A continuation
 * must enter through the original maintenance claim and repeat the normal duplicate checks. */
function intact(store: Store, run: MaintenanceRun, now: Date) {
    const cursor = run.issueHandoff, [follow, review] = run.steps;
    if (!cmsSourceCoverageProject(store.project) || !handsOff(store) || store.state.paused || store.state.draining ||
        !store.state.coordination?.enabled || !run.weekly || run.stage !== 'issue-handoff' || !cursor || cursor.next !== 0 ||
        cursor.pending !== undefined || run.readbackRetry || run.retirement || run.reconciliation || run.blockerFollowup ||
        run.proposalAssignments?.length || run.steps.length !== 2 || follow.stage !== 'follow-up' || review.stage !== 'vendor-review' ||
        follow.role !== 'pm' || review.role !== 'pm' || follow.result.outcome !== 'passed' ||
        follow.result.receipts.some(r => !r.verified || r.uncertain) || review.result.outcome !== 'passed' && !partialVendorReview(review.result) ||
        review.result.receipts.length || review.result.candidates.length ||
        !vendorFinding.array().min(1).safeParse('findings' in review.result && review.result.findings).success ||
        store.state.maintenance?.runs.at(-1) !== run || store.state.maintenance.runs.filter(r => r.id === run.id).length !== 1 ||
        store.state.coordination.requests?.some(r => r.key === run.id && ['queued', 'working'].includes(r.status)) ||
        store.state.messages.some(m => m.actionId === 'maintenance:' + run.id && ['queued', 'working'].includes(m.status)) ||
        store.state.workLog?.some(w => w.requestId === run.id && ['running', 'stopping'].includes(w.status))) return false;
    const reads = freezeReads(store, now);
    if (repairFreeze(store.state, { kind: 'maintenance', id: run.id }, now, reads) ||
        run.checkpointId && repairFreeze(store.state, { kind: 'checkpoint', id: run.checkpointId }, now, reads)) return false;
    return !store.db.prepare(`SELECT 1 FROM effects WHERE work_key=? OR json_extract(body,'$.attemptId')=?
        OR json_extract(body,'$.work.id')=? LIMIT 1`).get(store.project.id + ':maintenance:' + run.id, run.id, run.id);
}

export function resumeHandoffRead(store: Store, now: Date) {
    const run = store.state.maintenance?.runs.at(-1);
    if (!run || run.status !== 'blocked' || run.stage !== 'issue-handoff' || !run.issueHandoff) return;
    const prior = run.issueHandoff.retry, count = prior?.history.length ?? 0;
    if (prior ? !prior.transient || prior.binding !== binding(run) : run.error !== legacyTimeout) return;
    if (count >= delays.length || !(now.getTime() >= Date.parse(run.endedAt) + delays[count]) ||
        store.activeClaims().some(c => c.work.id === run.id || c.work.id === run.checkpointId) ||
        store.state.maintenance?.runs.some(r => ['queued', 'working'].includes(r.status)) || !intact(store, run, now)) return;
    run.issueHandoff.retry = { history: [...(prior?.history ?? []), { at: now.toISOString(), detail: run.error }],
        transient: false, binding: binding(run), queued: true };
    run.status = 'queued';
    run.endedAt = run.error = '';
    store.emit('maintenance-recovery-queued', 'Retrying the saved vendor handoff before any issue write.', 'pm');
}

export function checkHandoffRead(store: Store, run: MaintenanceRun) {
    const retry = run.issueHandoff?.retry;
    if (!retry?.queued) return;
    if (retry.binding !== binding(run) || !intact(store, run, store.clock.now()))
        throw Error('The saved vendor handoff changed before its read retry');
    delete retry.queued;
}
