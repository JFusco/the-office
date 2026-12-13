import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { workKey, type DailyCheckpoint, type MaintenanceRun, type WorkTime } from '../../src/shared';
import { dailyCheckpointRoute } from '../office/daily-checkpoint-route';
import { projectById } from '../office/projects';
import { unsettledEffects } from '../operations/unsettled-effects';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { digest, ownedPath } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { parseBrainStatus } from './brain/brain-status';
import { nativeReadbackOwner } from './brain/checkpoint-completion';
import { reconcileCompletedCheckpoints } from './completed-checkpoints';

type Recovery = { state: 'verified' | 'held' | 'waiting'; reason: string; proof?: string };
const held = (reason: string): Recovery => ({ state: 'held', reason });
const waiting = (reason: string): Recovery => ({ state: 'waiting', reason });
const changed = () => held('Refresh the incident and confirm the original maintenance, checkpoint and reader ownership before checking again.');

/** Only the original slot in the native ledger. Never open a worker transcript or issue a nightly command. */
function nightly(repo: string) {
    const path = resolve(repo, '.state/nightly.json');
    const owner = ownedPath({ dataRoot: repo }, path);
    const file = readBoundedBytesNoFollowSync(path, 8 * 1024 * 1024);
    if (!('bytes' in file) || file.identity.ino !== owner.at(-1)?.ino || file.identity.dev !== owner.at(-1)?.dev ||
        !isDeepStrictEqual(owner, ownedPath({ dataRoot: repo }, path))) throw Error('Unstable nightly ledger');
    return { path, sha256: file.sha256, raw: file.bytes.toString('utf8') };
}

export function isNativeRecoveryStage(stage: string): boolean {
    return stage === 'brain-maintenance' || stage === 'brain-completed';
}

function originalWorker(store: Store, runId: string) {
    const workers = store.state.workLog?.filter(w => w.requestId === runId && w.stage === 'brain-maintenance') ?? [];
    const [worker] = workers;
    if (workers.length === 1 && worker.sessionId && worker.endedAt) return worker;
}

function duringOriginalWork(at: string, worker: WorkTime): boolean {
    const time = Date.parse(at);
    return !!worker.endedAt && time >= Date.parse(worker.startedAt) && time <= Date.parse(worker.endedAt);
}

type NativeCompletion = NonNullable<ReturnType<typeof parseBrainStatus>['completed']>;

function matchesNativeCompletion(completed: NativeCompletion, run: MaintenanceRun, point: DailyCheckpoint, worker: WorkTime) {
    return completed.slotDate === point.date && completed.authorId === worker.sessionId &&
        (!run.nativeRunId || completed.id === run.nativeRunId) &&
        duringOriginalWork(completed.completedAt, worker);
}

/** Track only ledger evidence about the run's original linked slot and author. */
export function nativeRecoveryEvidence(store: Store, run: MaintenanceRun): string | undefined {
    const point = store.state.coordination?.checkpoints.find(row => row.id === run.checkpointId && row.runId === run.id);
    const worker = originalWorker(store, run.id);
    if (!point || !worker) return;
    try {
        const ledger = JSON.parse(nightly(store.project.repo).raw);
        const completed = ledger.completed?.[point.date];
        if (completed && matchesNativeCompletion(completed, run, point, worker)) return digest(completed);
        const failure = ledger.lastFailure;
        if (run.readbackRetry?.exhausted && run.nativeRunId && failure?.id === run.nativeRunId &&
            duringOriginalWork(failure.at, worker))
            return digest({ id: failure.id, at: failure.at });
    } catch { /* A missing or unreadable ledger supplies no new evidence. */ }
}

export function nativeRecoveryAuthority(store: Store, run: MaintenanceRun, point: DailyCheckpoint, worker: WorkTime) {
    const { state, project } = store, c = state.coordination;
    if (!c?.enabled || state.paused || state.draining || !worker.claimId || worker.lane !== 'delivery' || worker.role !== 'pm' ||
        state.maintenance?.runs.filter(r => r.id === run.id || r.checkpointId === point.id).length !== 1 ||
        c.checkpoints.filter(p => p.id === point.id || p.runId === run.id).length !== 1 ||
        !state.maintenance.runs.includes(run) || !c.checkpoints.includes(point) ||
        run.retirement || run.blockerFollowup || point.continuationId || point.repairResume ||
        c.continuations?.some(row => row.checkpointId === point.id && row.status !== 'completed')) return;
    const ref = { projectId: project.id, kind: 'maintenance' as const, id: run.id };
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND work_key=? AND status='completed'")
        .get(worker.claimId, workKey(ref)) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (claim?.id !== worker.claimId || !isDeepStrictEqual(claim.work, ref) || claim.status !== 'completed' ||
        !claim.endedAt || claim.lane !== worker.lane || claim.stage !== worker.stage) return;
    const requests = c.requests?.filter(r => [run.id, point.id].includes(r.key)) ?? [];
    const ids = new Set([run.id, point.id, 'recovery:' + run.id, ...requests.map(r => r.id)]);
    const works = state.workLog?.filter(w => ids.has(w.requestId)) ?? [];
    if (requests.some(r => ['queued', 'working'].includes(r.status)) || !works.includes(worker) ||
        works.some(w => ['running', 'stopping'].includes(w.status)) || store.activeClaims().some(a => ids.has(a.work.id))) return;
    const effects = unsettledEffects(store);
    if (effects.workKeys.has(workKey(ref)) || effects.workKeys.has(workKey({ ...ref, kind: 'checkpoint', id: point.id })) ||
        [...ids].some(id => effects.attempts.has(id) || effects.workKeys.has(workKey({ ...ref, kind: 'reconciliation', id }))) ||
        works.some(w => effects.attempts.has(w.id))) return;
    return digest({ project: [project.id, project.repo, project.repository, project.target], run, point, claim, requests, works });
}

/** Scoped read-back only. A failed native run is evidence of failure, never of complete effect coverage. */
export async function recoverNative(store: Store, runId: string, current: () => boolean, execute?: typeof command,
    commit?: (result: Recovery) => void): Promise<Recovery> {
    let result: Recovery | undefined;
    try {
        const { project, state } = store;
        if (!runId || dailyCheckpointRoute(project) !== 'brain' || project.repository !== projectById(project.id).repository || !current()) return changed();
        const run = state.maintenance?.runs.find(row => row.id === runId);
        const point = state.coordination?.checkpoints.find(row => row.id === run?.checkpointId);
        if (!run || !point?.id || point.runId !== runId || !['blocked', 'interrupted'].includes(point.status) ||
            !isNativeRecoveryStage(run.stage)) return changed();
        const worker = originalWorker(store, runId);
        if (!worker) return changed();
        const before = nativeRecoveryAuthority(store, run, point, worker);
        if (!before) return held('Confirm the original Brain claim and settle competing work or uncertain writes before checking this checkpoint.');
        const saved = nightly(project.repo), ledger = JSON.parse(saved.raw);
        const gate = parseBrainStatus({ slotDate: point.date, active: ledger.active ?? null,
            completed: ledger.completed?.[point.date] ?? null, attempts: ledger.attempts?.[point.date], retryAfter: ledger.retryAfter ?? null });
        if (gate.active) return waiting('Wait for the active Brain author to finish, then check this original slot without taking it over.');
        if (['blocked', 'interrupted'].includes(run.status)) {
            if (run.readbackRetry && !run.readbackRetry.exhausted)
                return waiting('Let the assigned maintenance reader finish before checking the original checkpoint.');
            const failure = ledger.lastFailure;
            if (run.readbackRetry?.exhausted && !gate.completed && run.nativeRunId && failure?.id === run.nativeRunId &&
                duringOriginalWork(failure.at, worker))
                return held('Brain failed. Joe must review access to original command output, detached task completion and provider receipts. Read-backs exhausted. Do not retry.');
            return held('Obtain a complete authorized read-back of the original commands, delegated tasks and provider effects before checking the native slot.');
        }
        const completed = gate.completed;
        if (nativeReadbackOwner(state, run, point) !== worker || !completed || !matchesNativeCompletion(completed, run, point, worker))
            return held('Verify the original author, date, accepted run and native completion. No nightly claim or retry was sent.');
        const stillOwned = () => current() && before === nativeRecoveryAuthority(store, run, point, worker) && saved.sha256 === nightly(project.repo).sha256;
        await reconcileCompletedCheckpoints(store, path => {
            if (path !== saved.path) throw Error('Outside the original gate');
            return saved.raw;
        }, (program, args, options) => {
            if (!current() || program !== 'git' || options?.readOnly !== true) throw Error('Expected a current read-only repository check');
            return (execute ?? command)(program, args, options);
        }, store.clock.now().getTime(), { checkpoint: point, current: stillOwned, commit(receipt) {
            result = { state: 'verified', reason: 'Verified the original Brain completion and reconciled only its linked checkpoint.',
                proof: digest({ before, nightly: saved.sha256, receipt }) };
            return commit?.(result);
        } });
        return result ?? held('Recheck ownership, accepted coverage, merged pull requests and cleanup for the original native run before clearing the checkpoint.');
    } catch (error) {
        if (result) throw error;
        return held('Review access to the original Brain ledger and validate its saved slot and worker evidence. No retry was sent.');
    }
}
