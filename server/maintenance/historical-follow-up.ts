import { resolve } from 'node:path';
import { digest } from '../store/readback-evidence';
import { lstatSync, readdirSync } from 'node:fs';
import { codexHome } from '../telemetry/codex-rollout-file';
import { findOfflineCodexSession, MissingOfflineSession } from '../workers/offline-codex-session';
import type { MaintenanceRun, Receipt } from '../../src/shared';
import type { FollowUpEvidence } from '../../src/contracts/follow-up-operations';
import { cmsSourceCoverageProject } from '../../src/contracts/cms-source-coverage';
import type { Store } from '../store/store';
import { handsOff } from '../delivery/harness/scope';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import { stoppedFollowUpWithoutReport } from './follow-up-evidence';
import { maintenanceSuperseded } from './superseded';
import { readFollowUpOperations } from './follow-up-readback';
import type { command } from '../workers/process';

export const historicalReader = 'superseded-follow-up';

function eligible(store: Store, run: MaintenanceRun) {
    const { state, project } = store;
    if (!cmsSourceCoverageProject(project) || !handsOff(store) || !state.coordination?.enabled || state.draining || state.paused ||
        run.followUpReadback?.historical !== undefined || !stoppedFollowUpWithoutReport(state, run) || !maintenanceSuperseded(state, run) ||
        state.messages.some(m => m.actionId === 'maintenance:' + run.id && ['working', 'queued'].includes(m.status))) return false;
    const now = store.clock.now(), reads = freezeReads(store, now);
    return !repairFreeze(state, { kind: 'maintenance', id: run.id }, now, reads) &&
        !(run.checkpointId && repairFreeze(state, { kind: 'checkpoint', id: run.checkpointId }, now, reads));
}

/** Reuse the single-reader claim, never the original maintenance worker or a generic retry. */
export function nextHistoricalFollowUp(store: Store) {
    const requests = store.state.coordination?.requests ?? [];
    if (!cmsSourceCoverageProject(store.project) || requests.some(r => r.action === 'reconcile-maintenance' &&
        ['queued', 'working'].includes(r.status))) return;
    return store.state.maintenance?.runs.find(run => {
        if (!eligible(store, run)) return false;
        const attempts = requests.filter(r => r.action === 'reconcile-maintenance' && r.key === run.id && r.head === historicalReader);
        const latest = attempts.at(-1);
        return !latest || attempts.length < 3 && store.clock.now().getTime() >= Date.parse(latest.requestedAt) + 300_000;
    });
}

// An unavailable read can also mean a duplicate, corrupt or changed transcript. Only a
// positively missing session without an inventory is eligible for incomplete history.
function missingArchive(worker: NonNullable<Store['state']['workLog']>[number]) {
    try {
        if (worker.accounting?.sourcePath && lstatSync(worker.accounting.sourcePath, { throwIfNoEntry: false })) return false;
        const archived = resolve(codexHome(), 'archived_sessions');
        if (lstatSync(archived, { throwIfNoEntry: false })) {
            const names = readdirSync(archived);
            if (names.length > 10000 || names.some(name => name.endsWith('-' + worker.sessionId + '.jsonl'))) return false;
        }
        findOfflineCodexSession(resolve(codexHome(), 'sessions'), worker);
        return false;
    } catch (error) { return error instanceof MissingOfflineSession; }
}

function receiptMatchesCall(repository: string, call: FollowUpEvidence['calls'][number], receipt: Receipt) {
    const { issue, action, objectId } = call;
    if (!issue || !Number.isSafeInteger(issue) || issue < 1) return false;
    const issueUrl = `https://github.com/${repository}/issues/${issue}`;
    if (action === 'issue-comment') return !!objectId && /^[1-9]\d*$/.test(objectId) &&
        receipt.action === `Issue comment on #${issue}` && receipt.target === `${issueUrl}#issuecomment-${objectId}`;
    // The existing board receipt identifies the affected issue and includes the resulting lane.
    return action === 'board-status' && receipt.target === issueUrl &&
        receipt.action.startsWith(`Board status on #${issue} (`) && receipt.action.endsWith(')');
}

function historical(store: Store, run: MaintenanceRun) {
    const read = run.followUpReadback, id = run.id;
    const workers = store.state.workLog?.filter(w => w.requestId === id && w.stage === 'follow-up') ?? [];
    const worker = workers[0];
    if (workers.length !== 1 || !worker.id || run.followUpEvidence && run.followUpEvidence.workerId !== worker.id ||
        !read || read.otherCalls !== 0 || read.receipts.some(r => !r.verified || r.uncertain) ||
        read.evidenceUnavailable && (run.followUpEvidence || !missingArchive(worker)) ||
        !read.evidenceUnavailable && !run.followUpEvidence ||
        run.steps.some(s => s.result.receipts.some(r => !r.verified || r.uncertain))) return false;
    const inventory = run.followUpEvidence;
    if (inventory) {
        if (inventory.projectId !== store.project.id || inventory.repository !== store.project.repository ||
            inventory.runId !== id || inventory.claimId !== worker.claimId || inventory.sessionId !== worker.sessionId ||
            inventory.calls.length !== read.receipts.length) return false;
        const receipts = new Map(read.receipts.map(r => [r.id, r]));
        if (receipts.size !== read.receipts.length) return false;
        for (const call of inventory.calls) {
            const receiptId = digest([id, worker.id, call.callId]), receipt = receipts.get(receiptId);
            if (!receipt || !receiptMatchesCall(inventory.repository, call, receipt)) return false;
            receipts.delete(receiptId);
        }
    } else if (read.receipts.length) return false;
    return !store.db.prepare(`SELECT 1 FROM effects WHERE status NOT IN ('verified','rejected') AND
        (work_key=? OR json_extract(body,'$.work.id')=? OR json_extract(body,'$.attemptId') IN (?,?)) LIMIT 1`)
        .get(store.project.id + ':maintenance:' + id, id, id, worker.id);
}

export async function checkHistoricalFollowUp(store: Store, id: string, execute: typeof command) {
    const run = store.state.maintenance?.runs.find(r => r.id === id);
    if (!run || !eligible(store, run)) return;
    if (!run.followUpReadback) await readFollowUpOperations(store, run, execute);
    // Reuse any ordinary read without replay. A negative classification leaves the decision open.
    if (!run.followUpReadback || !eligible(store, run)) return;
    run.followUpReadback.historical = historical(store, run);
    store.save();
}
