import { z } from 'zod';
import type { DailyCheckpoint, HarnessRequest, MaintenanceRun, Receipt, TeamMessage } from '../../src/shared';
import { harperRequests, openHandoff } from '../knowledge/handoff-admission';
import { coveredMaintenanceStop } from '../knowledge/maintenance-triggers';
import { retrospectiveClaims, reviewClaimed, sameSubject } from '../knowledge/review-queue';
import { BrainStatusSchema } from '../maintenance/brain/brain-status';
import { nativeRecoveryAuthority } from '../maintenance/recover-native';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';

function requireEvidence(value: unknown): asserts value {
    if (!value) throw Error('Competing maintenance records lack independent native claim refusal evidence');
}

const refusal = 'active-run-needs-reconciliation';
const claimActions = new Set(['native-claim', 'nightly-claim', 'nightly claim']);
const claimCommand = 'node scripts/nightly.mjs claim';
const claimDescription = /^claim (?:the )?(?:brain )?(?:nightly|native) (?:run|slot)[.]?$/i;
const activeClaim = BrainStatusSchema.shape.active.unwrap();
const claimReference = z.object({
    claimed: z.literal(false), reason: z.literal(refusal),
    active: activeClaim.pick({ id: true }),
});
const claimResponse = claimReference.strict().extend({
    active: activeClaim.extend({ publicationRunId: z.uuid() }),
});
const pending = (row: { status: string } | undefined) => row?.status === 'queued' || row?.status === 'working';

function parseClaimDetail(detail: string): unknown {
    try { return JSON.parse(detail); } catch { return undefined; }
}

function identifiesClaim(receipt: Receipt, author: string) {
    const id = receipt.id?.trim();
    return !!id && id !== 'native-failed' &&
        (claimActions.has(receipt.action) || receipt.action === claimCommand + ' --trigger scheduled-agent --author-id ' + author ||
            id === 'native-claim' && claimDescription.test(receipt.action?.trim()));
}

/** Brain records this stage after independently confirming the returned ID in its nightly gate. */
function completedSeparately(store: Store, observer: MaintenanceRun, owner: MaintenanceRun) {
    const original = observer.steps[0];
    if (!z.uuid().safeParse(observer.nativeRunId).success || observer.status !== 'completed' ||
        observer.stage !== 'brain-completed' || observer.retirement || !observer.endedAt ||
        original?.stage !== 'brain-maintenance' || original.result.outcome !== 'passed' || original.result.blocker === refusal ||
        original.result.receipts.some(receipt => receipt.uncertain !== false)) return false;
    const authors = (run: MaintenanceRun) => (store.state.workLog ?? [])
        .filter(work => work.requestId === run.id && work.stage === 'brain-maintenance' && work.role === 'pm');
    const writers = authors(observer), publishers = authors(owner);
    return writers.length === 1 && publishers.length === 1 && writers[0].status === 'completed' && !!writers[0].endedAt &&
        z.uuid().safeParse(writers[0].sessionId).success && z.uuid().safeParse(publishers[0].sessionId).success &&
        writers[0].sessionId !== publishers[0].sessionId;
}

/** Bind each stopped Office attempt to its own checkpoint, original PM worker and completed
 * delivery claim. A read-back worker or an ended process alone cannot establish authorship. */
function attempt(store: Store, run: MaintenanceRun) {
    const { state } = store, coordination = state.coordination!;
    const point = coordination.checkpoints.find(row => row.id === run.checkpointId);
    const work = state.workLog ?? [];
    const writers = work.filter(row => row.requestId === run.id && row.stage === 'brain-maintenance');
    const worker = writers[0];
    requireEvidence(run.id && run.checkpointId && run.status === 'blocked' && run.stage === 'brain-maintenance' &&
        !run.weekly && !run.nativeCompletion && !run.issueHandoff && !pending(run.reconciliation) &&
        run.readbackRetry?.exhausted === true && run.steps.every(step => !step.result.candidates.length) &&
        point?.runId === run.id && ['blocked', 'interrupted'].includes(point.status) && !pending(point.reconciliation) &&
        z.iso.date().safeParse(point.date).success && Number.isFinite(Date.parse(point.endedAt)) &&
        writers.length === 1 && worker.id && z.uuid().safeParse(worker.sessionId).success &&
        work.every(row => row.requestId !== run.id || row === worker || row.stage === 'maintenance-readback') &&
        work.filter(row => row.id === worker.id || row.sessionId === worker.sessionId || row.claimId === worker.claimId).length === 1 &&
        Date.parse(worker.startedAt) <= Date.parse(worker.endedAt) && Date.parse(worker.endedAt) <= Date.parse(run.endedAt));
    const authority = nativeRecoveryAuthority(store, run, point, worker);
    requireEvidence(authority);
    for (const item of state.knowledge?.followups ?? []) {
        if (item.id !== 'maintenance:' + run.id) continue;
        requireEvidence(!openHandoff(item, { projectId: store.project.id, messages: state.messages, workLog: work, claims: store.activeClaims() }) &&
            !harperRequests(item, state.messages).some(pending));
    }
    return { run, point, worker, authority };
}

/** The Office observed the earlier active gate before dispatch. The original worker must
 * separately report a refused claim with no other write. Later diagnoses cannot supply it. */
function refusedClaim(owner: ReturnType<typeof attempt>, later: ReturnType<typeof attempt>) {
    const { run, point, worker } = later, gate = run.gateBefore;
    const [original, ...reads] = run.steps;
    const result = original?.result, receipt = result?.receipts[0];
    requireEvidence((run.nativeRunId === owner.run.nativeRunId || run.nativeRunId === '') && point.date > owner.point.date &&
        Date.parse(worker.startedAt) > Date.parse(owner.run.endedAt) &&
        ['blocked', 'completed'].includes(worker.status) &&
        gate?.active === owner.run.nativeRunId && gate?.slotDate === point.date && gate.completed === '' &&
        Number.isSafeInteger(gate.attempts) && gate.attempts >= 0 && /^[a-f0-9]{40}$/.test(gate.head) &&
        original?.role === 'pm' && original.stage === 'brain-maintenance' && result.outcome === 'blocked' &&
        result.blocker === refusal && result.receipts.length === 1 && identifiesClaim(receipt, worker.sessionId) &&
        receipt.target === owner.run.nativeRunId &&
        receipt.verified === false && receipt.uncertain === false &&
        reads.every(step => step.stage === 'maintenance-readback' && step.result.outcome === 'blocked' && !step.result.receipts.length));
    const author = { authorId: worker.sessionId, startedAt: worker.startedAt };
    const detail = receipt.detail.trim();
    if (detail === refusal || detail === 'Refused before it took effect: ' + refusal) return author;
    // A structured response must also identify the original active publication.
    const response = claimResponse.safeParse(parseClaimDetail(detail));
    requireEvidence(response.success);
    const { active } = response.data;
    requireEvidence(active.id === owner.run.nativeRunId && active.slotDate === owner.point.date &&
        active.authorId === owner.worker.sessionId && !['completed', 'failed'].includes(active.phase));
    return { ...author, publicationRunId: active.publicationRunId };
}

function attemptIds({ run, point, worker }: ReturnType<typeof attempt>) {
    return [run.id, point.id, worker.claimId!, 'recovery:' + run.id, run.reconciliation?.id, point.reconciliation?.id]
        .filter((id): id is string => !!id);
}

/** Even a settled write under a later attempt conflicts with its claim-only receipt. The
 * earlier native ID belongs to the publisher and is deliberately absent from this set. */
function requireNoWrites(store: Store, later: ReturnType<typeof attempt>[]) {
    const ids = new Set(later.flatMap(attemptIds));
    for (const request of store.state.coordination!.requests ?? []) if (ids.has(request.key)) ids.add(request.id);
    for (const work of store.state.workLog ?? []) if (ids.has(work.requestId)) ids.add(work.id);
    const writes = store.db.prepare(`SELECT work_key, CASE WHEN json_valid(body) THEN json_extract(body, '$.attemptId') END AS attempt FROM effects`);
    for (const row of writes.iterate()) {
        const [, , ...subject] = String(row.work_key).split(':');
        requireEvidence(!ids.has(subject.join(':')) && !ids.has(subject.at(-1) ?? '') && !ids.has(String(row.attempt)));
    }
}

/** Only the completed-native operator path may explain a shared ID. Bind the complete
 * reference set, including the original claims and the failed read-backs, to the request. */
export function nativeClaimRefusals(store: Store, run: MaintenanceRun, checkpoint: DailyCheckpoint, request?: HarnessRequest) {
    const { state } = store, coordination = state.coordination!;
    const others = state.maintenance!.runs.filter(row => row !== run &&
        (row.nativeRunId === run.nativeRunId ||
            // A receipt target or structured active ID can identify a reference with incomplete proof.
            row.steps[0]?.result.receipts?.some(receipt => receipt.target?.trim() === run.nativeRunId ||
                claimReference.safeParse(parseClaimDetail(receipt.detail)).data?.active.id === run.nativeRunId) ||
            row.gateBefore?.active === run.nativeRunId && !completedSeparately(store, row, run)));
    const runs = [run, ...others];
    const actions = new Set(runs.flatMap(row => ['maintenance:' + row.id, 'harper:maintenance:' + row.id]));
    const conversations: TeamMessage[] = [];
    const linkedIds = new Set<string>();
    // Follow-up messages are appended after their source.
    for (const row of state.messages) {
        const handoff = row.itHandoff;
        // Reports and CTO handoffs can have an empty action and a fresh request.
        // The message ID encodes their source.
        const source = /^(?:(?:it|knowledge|pm)-report|cto-handoff):(.+)$/.exec(row.id)?.[1];
        if (!actions.has(row.actionId) && !(handoff?.projectId === store.project.id && linkedIds.has(handoff.originalId)) &&
            !(source && linkedIds.has(source)) && !linkedIds.has(row.requestId)) continue;
        conversations.push(row);
        linkedIds.add(row.id);
        actions.add('message:' + row.id);
        actions.add('question:' + row.id);
    }
    if (conversations.some(pending)) throw Error('Unfinished maintenance conversation prevents native completion');
    const ids = new Set(conversations.flatMap(row => [row.id, row.requestId]).filter(Boolean));
    const conversationRequests = new Set(conversations.map(row => row.requestId).filter(Boolean));

    const claimed = retrospectiveClaims(store);
    const triggers = [...claimed];
    if (runs.some(row => coveredMaintenanceStop(triggers, row.id, row.steps.length) ||
        state.knowledge?.pending.some(batch => sameSubject(batch, { kind: 'maintenance', id: row.id }) && reviewClaimed(batch, claimed))))
        throw Error('An active retrospective prevents native completion');

    if (!others.length) return { ids, conversationRequests };
    // Original worker write receipts need their own settlement evidence.
    if (run.steps.some(step => step.stage === 'brain-maintenance' && step.result.receipts.some(receipt => receipt.uncertain)))
        throw Error('Unsettled original external writes prevent native completion');
    const owner = attempt(store, run), later = others.map(row => attempt(store, row));
    requireEvidence(owner.point === checkpoint && !run.gateBefore?.active && run.steps[0]?.result.blocker !== refusal &&
        new Set(later.map(row => row.point.date)).size === later.length);
    const refused = later.map(row => refusedClaim(owner, row));
    requireNoWrites(store, later);
    for (const id of [run.nativeRunId!, ...[owner, ...later].flatMap(attemptIds)]) ids.add(id);
    requireEvidence(!coordination.continuations?.some(row => row.nativeRunId === run.nativeRunId ||
        ids.has(row.checkpointId) || ids.has(row.runId) || ids.has(row.original.id)) &&
        !coordination.requests?.some(row => row !== request && pending(row) &&
            (ids.has(row.head) || row.historyRetirement?.targets.some(target => ids.has(target.id)))) &&
        !coordination.notices?.entries.some(row => row.kind === 'maintenance' && ids.has(row.runId) &&
            (row.runId !== run.id || pending(row) || row.status === 'uncertain')));
    return { ids, conversationRequests, refused, proof: digest([owner.authority, ...later.map(row => row.authority)]) };
}
