import { z } from 'zod';
import { digest } from '../store/readback-evidence';
import { processGroupAlive } from '../workers/process';
import { holdReason } from '../office/project-holds';
import type { Store } from '../store/store';
import type { HarnessRequest } from '../../src/shared';
import type { HistoryRetirementIntent } from '../../src/contracts/history-retirement';
import type { SettlementActor } from '../../src/contracts/stale-state';
import { readHistoryScope } from './read-history-scope';
import { recordAdmission } from '../store/admission-journal';

const Intent = z.object({ acceptIncompleteHistory: z.literal(true), reason: z.string().trim().min(20).max(1000),
    targets: z.array(z.object({ kind: z.enum(['maintenance', 'investigation']), id: z.string().min(1).max(240),
        sha256: z.string().regex(/^[a-f0-9]{64}$/) }).strict()).min(1).max(7)
        .refine(rows => new Set(rows.map(row => `${row.kind}:${row.id}`)).size === rows.length, 'Duplicate historical target'),
}).strict();
/** Hash the original record only; the separate disposition never rewrites its evidence. */
export function historicalRecordDigest(record: object) {
    const { retirement: _retirement, ...original } = record as object & { retirement?: unknown };
    return digest(original);
}
function records(store: Store, intent: HistoryRetirementIntent, alive: typeof processGroupAlive) {
    if (store.state.paused || store.state.draining) throw Error('Project must be running for historical retirement');
    return intent.targets.map(target => {
        const rows = target.kind === 'maintenance' ? store.state.maintenance?.runs.filter(run => run.id === target.id) : store.state.it?.investigations?.filter(entry => entry.id === target.id);
        const record = rows?.[0];
        const readerHistory = target.kind === 'investigation' && store.state.it?.investigations?.find(e => e.id === target.id)?.source.failureKind === 'transient-read';
        if (rows?.length !== 1 || !record || historicalRecordDigest(record) !== target.sha256 ||
            !(readerHistory ? ['queued','blocked'] : ['blocked','interrupted']).includes(record.status))
            throw Error('Exact blocked historical record changed or is unavailable');
        const run = target.kind === 'maintenance' ? store.state.maintenance!.runs.find(run => run.id === target.id)! : undefined;
        const entry = target.kind === 'investigation' ? store.state.it!.investigations!.find(entry => entry.id === target.id)! : undefined;
        if (run && (store.project.id !== 'brain' || run.stage !== 'brain-maintenance' || run.blockerFollowup || run.nativeRunId ||
            run.steps.some(step => step.result.candidates.length) || !run.readbackRetry?.exhausted ||
            store.state.coordination?.checkpoints.some(checkpoint => checkpoint.runId === run.id &&
                (!['blocked', 'interrupted'].includes(checkpoint.status) || checkpoint.repairResume || checkpoint.continuationId))))
            throw Error('Only exhausted inactive Brain history without an unfinished handoff may retire');
        if (run?.checkpointId && store.state.coordination?.checkpoints.filter(checkpoint => checkpoint.id === run.checkpointId && checkpoint.runId === run.id).length !== 1)
            throw Error('Exact original checkpoint required');
        if (entry && !readerHistory && (entry.source.kind !== 'worker' || entry.source.failureKind !== 'surviving-subprocesses' ||
            entry.report?.officeFix?.status !== 'blocked' || entry.attempts < 1 || holdReason(store.project, entry.source.ticket)))
            throw Error('Only a blocked worker diagnosis with no human hold may be acknowledged');
        if (entry && holdReason(store.project, entry.source.ticket)) throw Error('A current human hold prevents retirement');
        const readScope = readerHistory && entry ? readHistoryScope(store,entry) : undefined;
        const ids = readScope?.ids || new Set([target.id, ...(entry ? [entry.source.id, entry.source.requestId, ...entry.source.workerIds] : [])].filter(Boolean));
        const work = readScope?.work || store.state.workLog?.filter(work => ids.has(work.id) || !!work.requestId && ids.has(work.requestId)) || [];
        if (!work.length || work.some(work => !work.endedAt || !['completed', 'failed', 'blocked', 'interrupted'].includes(work.status) ||
            !work.processId || !Number.isSafeInteger(work.processId) || work.processId < 1 || alive(work.processId)) ||
            store.activeClaims().some(claim => ids.has(claim.work.id) || work.some(work => work.id === claim.work.id)))
            throw Error('Original workers and related claims must be positively settled');
        for (const worker of work) ids.add(worker.id);
        const writes = store.db.prepare("SELECT work_key FROM effects WHERE status IN ('dispatching','uncertain')").all() as { work_key: string }[];
        if (writes.some(row => row.work_key.startsWith(`${store.project.id}:`) && [...ids].some(id => row.work_key.endsWith(`:${id}`))))
            throw Error('Unsettled original external writes prevent historical retirement');
        return record;
    });
}
/** Supported operator command: durable intent first, exact-record validation again at execution. */
export function enqueueHistoryRetirement(store: Store, input: unknown, alive = processGroupAlive): HarnessRequest {
    const intent = Intent.parse(input), coordination = store.state.coordination;
    if (!coordination) throw Error('Project coordination required');
    const requests = coordination.requests || [];
    const prior = requests.find(request => request.action === 'retire-incomplete-history' && digest(request.historyRetirement) === digest(intent));
    if (prior) return prior;
    const selected = records(store, intent, alive);
    if (selected.some(record => record.retirement)) throw Error('A historical disposition already exists');
    return store.transaction(() => {
        const request: HarnessRequest = { id: crypto.randomUUID(), action: 'retire-incomplete-history', key: '', head: digest(intent),
            requestedAt: store.clock.now().toISOString(), status: 'queued', lane: 'operations', historyRetirement: intent,
            detail: 'Joe authorized retirement as incomplete history. Original outcomes and unresolved evidence will be preserved.' };
        (coordination.requests ??= []).push(request); recordAdmission(store.db, 'request', request.id, request.requestedAt); store.emit('history-retirement-queued', request.detail, 'pm'); return request;
    });
}
export function retireIncompleteHistory(store: Store, request: HarnessRequest, alive = processGroupAlive) {
    const intent = Intent.parse(request.historyRetirement);
    if (request.action !== 'retire-incomplete-history' || request.lane !== 'operations' || request.status !== 'working' || request.head !== digest(intent))
        throw Error('Bound historical retirement intent required');
    const selected = records(store, intent, alive);
    if (selected.some(record => record.retirement)) throw Error('Historical disposition already applied; do not replay');
    store.transaction(() => {
        selected.forEach((record, index) => { record.retirement = { kind: 'incomplete-history', at: store.clock.now().toISOString(),
            requestId: request.id, recordSha256: intent.targets[index].sha256, reason: intent.reason }; });
        store.emit('history-retired-incomplete', `${selected.length} historical records retired by Joe. Original failures and counters remain; no success, cause or maintenance completion is claimed.`, 'pm');
    });
}
/**
 * The intent the Overseer's stale-state settlement would retire, checked as Joe's would be: the same
 * strict intent, the same exact-record, worker, claim, hold and Effect checks. Refused as well when
 * one of its records is already in Joe's queued or working retirement request: that decision is his
 * and runs as he queued it. Throws on any refusal; writes nothing.
 */
export function checkHistoryRetirement(store: Store, input: unknown, alive = processGroupAlive): HistoryRetirementIntent {
    const intent = Intent.parse(input), selected = records(store, intent, alive);
    if (selected.some(record => record.retirement)) throw Error('A historical disposition already exists');
    const queued = (store.state.coordination?.requests || []).filter(request => request.action === 'retire-incomplete-history' && ['queued', 'working'].includes(request.status));
    if (queued.some(request => request.historyRetirement?.targets.some(target => intent.targets.some(own => own.kind === target.kind && own.id === target.id))))
        throw Error("Joe's own retirement of this record is already queued");
    return intent;
}
/**
 * The Overseer's stale-state settlement (Overseer phase 8): checked again, then the disposition is
 * written at once with the incident-bound actor instead of a request ID, and the event names the
 * Overseer and the incident. Original failures, counters and checkpoints stay; nothing is completed.
 */
export function retireHistoryForIncident(store: Store, input: unknown, actor: SettlementActor, alive = processGroupAlive) {
    const intent = checkHistoryRetirement(store, input, alive), selected = records(store, intent, alive);
    store.transaction(() => {
        selected.forEach((record, index) => { record.retirement = { kind: 'incomplete-history', at: store.clock.now().toISOString(),
            recordSha256: intent.targets[index].sha256, reason: intent.reason, actor }; });
        store.emit('history-retired-incomplete', `${selected.length} historical records retired by the Overseer for incident ${actor.incident}. Original failures and counters remain; no success, cause or maintenance completion is claimed.`, 'pm');
    });
}
