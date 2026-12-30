import { reconcileCompletedCheckpoints } from '../maintenance/completed-checkpoints';
import { z } from 'zod';
import { digest } from '../store/readback-evidence';
import { isDeepStrictEqual } from 'node:util';
import { maintenanceBlockedId } from '../knowledge/maintenance-triggers';
import { checkFailedNative, failedNativeScope, type FailedNativeOwnership } from './failed-native-archive';
import { processGroupAlive, type command } from '../workers/process';
import { stoppedAtContractGate } from '../workers/record-failure';
import { holdReason } from '../office/project-holds';
import type { Store } from '../store/store';
import type { HarnessRequest } from '../../src/shared';
import type { HistoryRetirementIntent } from '../../src/contracts/history-retirement';
import { readHistoryScope } from './read-history-scope';
import { nativeClaimRefusals } from './native-claim-refusals';
import { recordAdmission } from '../store/admission-journal';
import { unsettledEffects } from './unsettled-effects';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const Intent = z.object({ acceptIncompleteHistory: z.literal(true), reason: z.string().trim().min(20).max(1000),
    targets: z.array(z.object({ kind: z.enum(['maintenance', 'investigation']), id: z.string().min(1).max(240),
        sha256: hash, completedNative: z.literal(true).optional(), failedNative: z.strictObject({ caseKey: hash, evidence: hash, proof: hash }).optional() }).strict()).min(1).max(7)
        .refine(rows => new Set(rows.map(row => `${row.kind}:${row.id}`)).size === rows.length, 'Duplicate historical target'),
}).strict();
/** Hash the original record only; the separate disposition never rewrites its evidence. */
export function historicalRecordDigest(record: object) {
    const { retirement: _retirement, ...original } = record as object & { retirement?: unknown };
    return digest(original);
}
function records(store: Store, intent: HistoryRetirementIntent, alive: typeof processGroupAlive, request?: HarnessRequest) {
    if (store.state.paused || store.state.draining) throw Error('Project must be running for historical retirement');
    let claims: ReturnType<typeof nativeClaimRefusals> | undefined;
    const selected = intent.targets.map(target => {
        const rows = target.kind === 'maintenance' ? store.state.maintenance?.runs.filter(run => run.id === target.id) : store.state.it?.investigations?.filter(entry => entry.id === target.id);
        const record = rows?.[0];
        const readerHistory = target.kind === 'investigation' && store.state.it?.investigations?.find(e => e.id === target.id)?.source.failureKind === 'transient-read';
        if (rows?.length !== 1 || !record || historicalRecordDigest(record) !== target.sha256 ||
            !(readerHistory ? ['queued','blocked'] : ['blocked','interrupted']).includes(record.status))
            throw Error('Exact blocked historical record changed or is unavailable');
        const run = target.kind === 'maintenance' ? store.state.maintenance!.runs.find(run => run.id === target.id)! : undefined;
        const entry = target.kind === 'investigation' ? store.state.it!.investigations!.find(entry => entry.id === target.id)! : undefined;
        if (target.completedNative) {
            const linked = store.state.coordination?.checkpoints.filter(c => c.id === run?.checkpointId || c.runId === target.id);
            if (intent.targets.length !== 1 || target.failedNative || !run?.nativeRunId || !run.checkpointId ||
                run.retirement || run.nativeCompletion || run.issueHandoff || !store.state.coordination?.enabled ||
                linked?.length !== 1 || linked[0].runId !== run.id || linked[0].id !== run.checkpointId)
                throw Error('One unretired native attempt with its exact checkpoint required');
            if (store.state.maintenance!.runs.some(other => other !== run &&
                (other.checkpointId === run.checkpointId || ['queued', 'working'].includes(other.status))))
                throw Error('Competing maintenance records prevent native completion');
            claims = nativeClaimRefusals(store, run, linked[0], request);
        }
        if (target.failedNative) {
            if (intent.targets.length !== 1 || !run?.nativeRunId) throw Error('One failed native attempt required');
            const original = failedNativeScope(store, target.failedNative.caseKey, alive);
            if (run.id !== original.id || original.evidence !== target.failedNative.evidence) throw Error('Original native hold changed');
        }
        if (run && (store.project.id !== 'brain' || run.stage !== 'brain-maintenance' || run.blockerFollowup || run.nativeRunId && !target.failedNative && !target.completedNative ||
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
        if (target.completedNative && run) {
            for (const id of claims?.ids ?? []) ids.add(id);
            ids.add(run.checkpointId!);
            ids.add(run.nativeRunId!);
            ids.add(`recovery:${run.id}`);
            const related = store.state.coordination?.requests?.filter(request => ids.has(request.key)) || [];
            if (related.some(request => ['queued', 'working'].includes(request.status)))
                throw Error('Competing recovery requests prevent native completion');
            for (const request of related) ids.add(request.id);
        }
        const work = readScope?.work || store.state.workLog?.filter(work => ids.has(work.id) || !!work.requestId && ids.has(work.requestId)) || [];
        if (!work.length || work.some(work => {
            if (!work.endedAt || !['completed', 'failed', 'blocked', 'interrupted'].includes(work.status)) return true;
            const linkedConversation = claims?.conversationRequests.has(work.requestId) &&
                ['conversation', 'conversation-readback', 'deferred-conversation'].includes(work.stage);
            if (linkedConversation && stoppedAtContractGate(work)) return false;
            return !work.processId || !Number.isSafeInteger(work.processId) || work.processId < 1 || alive(work.processId);
        }) ||
            store.activeClaims().some(claim => ids.has(claim.work.id) || work.some(work => work.id === claim.work.id)))
            throw Error('Original workers and related claims must be positively settled');
        for (const worker of work) ids.add(worker.id);
        const writes = unsettledEffects(store);
        if ([...writes.workKeys].some(key => key.startsWith(`${store.project.id}:`) && [...ids].some(id => key.endsWith(`:${id}`))) ||
            target.completedNative && [...ids].some(id => writes.attempts.has(id)))
            throw Error('Unsettled original external writes prevent historical retirement');
        return record;
    });
    // Existing approvals without shared references keep their exact intent digest.
    return { selected, claims, head: claims?.proof ? digest([intent, claims.proof]) : digest(intent) };
}
/** Supported operator command: durable intent first, exact-record validation again at execution. */
export function enqueueHistoryRetirement(store: Store, input: unknown, alive = processGroupAlive): HarnessRequest {
    const intent = Intent.parse(input), coordination = store.state.coordination;
    if (!coordination) throw Error('Project coordination required');
    const requests = coordination.requests || [];
    const prior = requests.find(request => request.action === 'retire-incomplete-history' && digest(request.historyRetirement) === digest(intent));
    if (prior) return prior;
    const { selected, head } = records(store, intent, alive);
    if (selected.some(record => record.retirement)) throw Error('A historical disposition already exists');
    return store.transaction(() => {
        const request: HarnessRequest = { id: crypto.randomUUID(), action: 'retire-incomplete-history', key: '', head,
            requestedAt: store.clock.now().toISOString(), status: 'queued', lane: 'operations', historyRetirement: intent,
            detail: 'Joe authorized retirement as incomplete history. Original outcomes and unresolved evidence will be preserved.' };
        (coordination.requests ??= []).push(request); recordAdmission(store.db, 'request', request.id, request.requestedAt); store.emit('history-retirement-queued', request.detail, 'pm'); return request;
    });
}
export function retireIncompleteHistory(store: Store, request: HarnessRequest, alive = processGroupAlive,
    execute?: typeof command, ownership?: FailedNativeOwnership, read?: (path: string) => string) {
    const intent = Intent.parse(request.historyRetirement);
    if (request.action !== 'retire-incomplete-history' || request.lane !== 'operations' || request.status !== 'working' ||
        !intent.targets[0].completedNative && request.head !== digest(intent))
        throw Error('Bound historical retirement intent required');
    const target = intent.targets[0], approval = target.failedNative;
    if (target.completedNative) {
        const { selected: [run], claims, head } = records(store, intent, alive, request);
        if (request.head !== head) throw Error('Bound historical retirement intent or native claim evidence changed');
        const checkpoint = store.state.coordination!.checkpoints.find(c => c.runId === run.id)!;
        const current = () => request.status === 'working' && request.lane === 'operations' &&
            request.action === 'retire-incomplete-history' && request.head === head &&
            isDeepStrictEqual(request.historyRetirement, intent) && !!store.state.coordination?.enabled &&
            store.state.coordination.checkpoints.includes(checkpoint) && !!store.state.coordination.requests?.includes(request);
        let verified = false;
        return reconcileCompletedCheckpoints(store, read, execute, undefined, {
            checkpoint, current, refused: claims?.refused,
            retire() {
                const after = records(store, intent, alive, request);
                if (after.selected[0] !== run || after.head !== head) throw Error('Original native attempt or refusal evidence changed');
                run.retirement = { kind: 'incomplete-history', at: store.clock.now().toISOString(),
                    requestId: request.id, recordSha256: target.sha256, reason: intent.reason, completedNative: true };
            },
            commit() { verified = true; },
        }).then(() => {
            if (!verified) throw Error('Original native publication could not be verified. History remains open.');
        });
    }
    if (!approval) return applyDisposition(store, request, intent, alive);
    records(store, intent, alive);
    return checkFailedNative(store, approval.caseKey, ownership, execute, alive).then(verified => {
        if (!isDeepStrictEqual(verified, target) || request.status !== 'working' || request.lane !== 'operations' ||
            request.action !== 'retire-incomplete-history' || request.head !== digest(intent) ||
            !isDeepStrictEqual(request.historyRetirement, intent) || !store.state.coordination?.requests?.includes(request))
            throw Error('Approval or failed native evidence changed during inspection');
        applyDisposition(store, request, intent, alive);
    });
}

function applyDisposition(store: Store, request: HarnessRequest, intent: HistoryRetirementIntent, alive: typeof processGroupAlive) {
    const { selected } = records(store, intent, alive);
    if (selected.some(record => record.retirement)) throw Error('Historical disposition already applied; do not replay');
    store.transaction(() => {
        selected.forEach((record, index) => {
            const { sha256, failedNative } = intent.targets[index];
            record.retirement = { kind: 'incomplete-history', at: store.clock.now().toISOString(),
                requestId: request.id, recordSha256: sha256, reason: intent.reason, ...(failedNative && { failedNative }) };
            const knowledge = store.state.knowledge;
            if (failedNative && knowledge && 'steps' in record) {
                const trigger = maintenanceBlockedId(record);
                if (!knowledge.consumed.includes(trigger)) knowledge.consumed.push(trigger);
            }
        });
        store.emit('history-retired-incomplete', `${selected.length} historical records retired by Joe. Original failures and counters remain; no success, cause or maintenance completion is claimed.`, 'pm');
    });
}
