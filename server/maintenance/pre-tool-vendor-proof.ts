import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, WorkClaim, WorkTime } from '../../src/shared';
import { strictVendorRejectionHint } from '../../src/contracts/vendor-review-readback';
import { sanitize } from '../office/security';
import { terminationObservation } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { LifecycleDiagnostic } from '../workers/lifecycle/contract';
import { completeCodexRecords, findOfflineCodexSession, type NativeCodexRecord } from '../workers/offline-codex-session';
import { workerProfile } from '../workers/worker-profiles';
import type { VendorReadbackFiles } from './vendor-readback-files';

function must(condition: unknown): asserts condition {
    if (!condition) throw new Error('The original maintenance worker evidence does not agree');
}

const id = /^[A-Za-z0-9-]{1,80}$/;
const inOrder = (...times: number[]) => times.every((time, index) => Number.isFinite(time) && (!index || times[index - 1] <= time));
const recordTime = (row: NativeCodexRecord) => Date.parse(row.timestamp);

export function bindOriginalMaintenanceWorkers(store: Store, run: MaintenanceRun, files: VendorReadbackFiles) {
    const selection = () => (store.state.workLog ?? []).filter(worker => worker.requestId === run.id && worker.stage !== 'maintenance-readback');
    const scope = { projectId: store.project.id, kind: 'maintenance', id: run.id };
    const claims = () => store.db.prepare('SELECT id, status, body FROM work_claims WHERE work_key=? ORDER BY id').all(`${scope.projectId}:maintenance:${run.id}`) as { id: string; status: string; body: string }[];
    const workers = structuredClone(selection()), rows = claims();
    must(rows.length === 2 && workers.length === 2);
    const [followUp, rejected] = workers;
    must(followUp.stage === 'follow-up' && followUp.status === 'completed' && followUp.executionStatus === 'completed');
    must(rejected.stage === 'vendor-review' && rejected.status === 'failed' && !rejected.executionStatus && !rejected.completionAccepted);
    must(followUp.id !== rejected.id && followUp.claimId !== rejected.claimId && followUp.sessionId !== rejected.sessionId);
    must(inOrder(Date.parse(run.startedAt), Date.parse(followUp.startedAt), Date.parse(followUp.endedAt), Date.parse(rejected.startedAt), Date.parse(rejected.endedAt), Date.parse(run.endedAt)));
    const assertWorkers = () => {
        must(isDeepStrictEqual(selection(), workers) && isDeepStrictEqual(claims(), rows));
        must(workers.every(worker => (store.state.workLog ?? []).filter(other =>
            other.id === worker.id || other.claimId === worker.claimId || other.sessionId === worker.sessionId).length === 1));
    };
    assertWorkers();
    function assignment(worker: WorkTime, readOnly: boolean) {
        must(id.test(worker.id) && id.test(worker.sessionId) && worker.role === 'pm' && worker.provider === 'codex' && worker.lane === 'delivery');
        const row = rows.find(item => item.id === worker.claimId);
        must(row?.status === 'completed');
        const claim = JSON.parse(row.body) as WorkClaim;
        must(claim.id === row.id && claim.status === row.status && claim.lane === 'delivery' && claim.stage === 'follow-up' && isDeepStrictEqual(claim.work, scope));
        must(inOrder(Date.parse(claim.claimedAt), Date.parse(worker.startedAt), Date.parse(worker.endedAt), Date.parse(claim.endedAt)));
        return originalMaintenanceAssignment(store, run, worker, claim, files, readOnly);
    }
    return { followUp: assignment(followUp, false), rejected: assignment(rejected, true), assertWorkers };
}

export function originalMaintenanceAssignment(store: Store, run: MaintenanceRun, worker: WorkTime, claim: WorkClaim, files: VendorReadbackFiles, readOnly: boolean) {
    const scope = { projectId: store.project.id, kind: 'maintenance', id: run.id };
    const dir = resolve(store.dataRoot, 'sessions', worker.id);
    const json = (name: string) => files.json(store.dataRoot, resolve(dir, name));
    const a = json('assignment.json').value, identity = json('assignment-identity.json').value, provider = json('provider.json').value;
    const profile = workerProfile(worker.stage, readOnly);
    must(a.id === worker.id && a.claimId === claim.id && a.lane === worker.lane && a.stage === worker.stage && a.role === worker.role &&
        isDeepStrictEqual(a.work, scope) && a.scope?.repository === store.project.repository && a.scope?.worktree === store.project.repo &&
        a.scope?.artifacts === dir && a.profile === profile.name);
    must(identity.attemptId === worker.id && identity.requestId === run.id && identity.projectId === store.project.id &&
        identity.repository === store.project.repository && identity.threadId === worker.sessionId && identity.role === worker.role);
    must(provider.project === store.project.id && provider.repository === store.project.repository && provider.provider === 'codex' &&
        provider.role === worker.role && provider.readOnly === readOnly && isDeepStrictEqual(json('capabilities.json').value, profile));
    const schema = json('schema.json');
    must(schema.value?.type === 'object' && !!schema.value.properties);
    return { worker, claim, dir, json, schema };
}

export type OriginalMaintenanceWorker = ReturnType<typeof bindOriginalMaintenanceWorkers>['rejected'];

export function retainedCodexTurn(store: Store, original: OriginalMaintenanceWorker, root: string, files: VendorReadbackFiles) {
    const { worker } = original;
    const path = findOfflineCodexSession(root, worker);
    const file = files.capture(root, path);
    const records = completeCodexRecords(file.bytes);
    const [header, start] = records, terminal = records.at(-1);
    const turn = start?.payload.turn_id, rootTurn = start?.payload.root_turn_id;
    must(header?.type === 'session_meta' && header.payload.cli_version === '0.171.0' &&
        header.payload.id === worker.sessionId && header.payload.cwd === store.project.repo);
    must(start?.type === 'event_msg' && start.payload.type === 'task_started' && typeof turn === 'string' && turn &&
        typeof rootTurn === 'string' && rootTurn && terminal?.type === 'event_msg' && terminal.payload.type === 'task_complete' &&
        terminal.payload.turn_id === turn && terminal.payload.root_turn_id === rootTurn);
    const startSec = start.payload.started_at, endSec = terminal.payload.completed_at;
    must(Number.isSafeInteger(startSec) && Number.isSafeInteger(endSec) && terminal.payload.started_at === startSec && startSec <= endSec &&
        Math.abs(recordTime(start) - startSec * 1000) < 2000 && Math.abs(recordTime(terminal) - endSec * 1000) < 1000 &&
        inOrder(Date.parse(worker.startedAt), recordTime(header), recordTime(start), recordTime(terminal), Date.parse(worker.endedAt)));
    const interior = records.slice(2, -1);
    must(inOrder(recordTime(start), ...interior.map(recordTime), recordTime(terminal)));
    for (const row of interior) {
        must(row.type !== 'session_meta' && !['task_started', 'task_complete'].includes(row.payload.type));
        if (row.payload.thread_id !== undefined) must(row.payload.thread_id === worker.sessionId);
        if (row.payload.turn_id !== undefined) must(row.payload.turn_id === turn);
        if (row.payload.root_turn_id !== undefined) must(row.payload.root_turn_id === rootTurn);
    }
    return { interior, terminal, path, sha256: file.sha256, assertLocator: () => must(findOfflineCodexSession(root, worker) === path) };
}

const nonExecutingVendorRecord = ({ type, payload }: NativeCodexRecord) => {
    if (type === 'world_state' || type === 'turn_context') return true;
    if (type === 'response_item') return payload.type === 'additional_tools' && payload.role === 'developer' ||
        payload.type === 'message' && ['developer', 'user'].includes(payload.role);
    if (type !== 'event_msg') return false;
    return payload.type === 'thread_settings_applied' || payload.type === 'token_count' && payload.info === null ||
        payload.type === 'item_completed' && payload.item?.type === 'UserMessage';
};

function rejectsIssuedSchema(schema: Record<string, unknown>, diagnostic: string) {
    const match = /^Invalid schema for response_format '[^']{1,80}': At schema path (\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+){0,19}), format "(uri)" is not supported for strict schemas$/.exec(diagnostic);
    if (!match) return false;
    let property: unknown = schema;
    for (const part of match[1].slice(1).split('/')) {
        if (!property || typeof property !== 'object' || !Object.hasOwn(property, part)) return false;
        property = (property as Record<string, unknown>)[part];
    }
    return !!property && typeof property === 'object' && 'format' in property && property.format === match[2];
}

export function proveOriginalVendorRejection(store: Store, original: OriginalMaintenanceWorker, root: string, files: VendorReadbackFiles) {
    const { worker, dir, json } = original;
    for (const name of ['result.json', 'completed-output.json', 'execution-completion.json', 'output-error.json', 'provider-completion.json']) {
        files.absent(store.dataRoot, resolve(dir, name));
    }
    const turn = retainedCodexTurn(store, original, root, files);
    const p = turn.terminal.payload, saved = json('error.json').value;
    must(turn.interior.every(nonExecutingVendorRecord) &&
        turn.interior.filter(row => row.type === 'turn_context').length === 1 && p.last_agent_message === null && p.error?.codex_error_info === 'other');
    const provider = JSON.parse(p.error.message);
    const diagnostic = provider?.error?.message;
    must(provider.type === 'error' && provider.status === 400 && provider.error?.type === 'invalid_request_error' &&
        provider.error.code === 'invalid_json_schema' && provider.error.param === 'text.format.schema' && typeof diagnostic === 'string' &&
        strictVendorRejectionHint(`codex exited 1: ${diagnostic}`) && rejectsIssuedSchema(original.schema.value, diagnostic));
    must(saved.session === worker.sessionId && saved.provider === worker.provider && saved.error === `Error: ${sanitize(`codex exited 1: ${diagnostic}`)}`);
    const lifecycle = LifecycleDiagnostic.parse(json('process-lifecycle.json').value);
    const [spawn, exit, close, probe, settled] = lifecycle.events;
    must(lifecycle.processGroup === worker.processId && lifecycle.outcome === 'failed' && lifecycle.providerTerminalObserved &&
        !lifecycle.omittedEvents && lifecycle.events.length === 5 && spawn.phase === 'spawn' && exit.phase === 'exit' &&
        close.phase === 'close' && exit.code === 1 && close.code === 1 && exit.signal === null && close.signal === null &&
        probe.phase === 'probe' && probe.state === 'absent' && probe.errno === 'ESRCH' && settled.phase === 'settled');
    must(inOrder(Date.parse(worker.startedAt), Date.parse(spawn.at), recordTime(turn.terminal), Date.parse(exit.at), Date.parse(close.at),
        Date.parse(probe.at), Date.parse(settled.at), Date.parse(saved.at), Date.parse(worker.endedAt)));
    const assertTerminated = () => { terminationObservation(store, worker); turn.assertLocator(); };
    assertTerminated();
    return { sha256: turn.sha256, assertTerminated };
}
