import { outboxText, type ActionBinding } from './outbox-evidence';
import { disposition } from './outbox-outcome';
import { observed, requiresObservation, successor } from './outcome';
import type { Coverage } from './continuity';
import { homedir } from 'node:os';
import { workKey, type ProgressionItem, type WorkRef } from '../../../src/contracts/work';
import type { Incident } from '../../../src/contracts/incidents';
import type { DailyCheckpoint, MaintenanceRun, TeamMessage } from '../../../src/shared';
import { readOnlyHistory } from '../../conversations/recover-read-only';
import { redactEvidence } from '../../incidents/redact-evidence';
import { investigatedRecord } from '../../it/investigations/source-record';
import { nativeDeliveryResolved } from '../../it/native-delivery-resolved';
import { recoveryRecord } from '../../it/recovery-record';
import { holdReason } from '../../office/project-holds';
import { unsettledEffects } from '../../operations/unsettled-effects';
import type { Store } from '../../store/store';
import { digest } from '../repair-case';
import { sourceHistory } from './source-history';

type CaseWork = Omit<WorkRef, 'kind'> & { kind: string };
type SourceBinding = { actionBinding?: ActionBinding; decisionIds?: string[]; providerStop?: { at: string }; ticketRunId?: string; checkpointId?: string; first?: string };

const caseKey = (work: CaseWork) => workKey(work as WorkRef);
const isJira = (work: CaseWork) => work.kind === 'delivery' && work.id.startsWith('ticket:');
const evidenceText = (text: string | undefined) =>
    text && redactEvidence(text.replaceAll(homedir(), '<home>'));
const sameWork = (a: Pick<WorkRef, 'kind' | 'id'> | null, b: Pick<CaseWork, 'kind' | 'id'>) =>
    a?.kind === b.kind && a.id === b.id;

function matchingReply(messages: TeamMessage[], request: TeamMessage | undefined) {
    if (!request?.requestId || request.to !== 'pm') return;
    const replies = messages.filter(m => m.id !== request.id && m.requestId === request.requestId &&
        m.from === 'pm' && m.to === 'pm' && m.status === 'answered');
    const reply = replies.at(-1);
    if (!reply) return;
    const receipts = replies.flatMap(m => (m.receipts || []).filter(r => m === reply || !r.verified || r.uncertain));
    return { id: reply.id, body: evidenceText(reply.body), question: evidenceText(reply.question),
        receipts: receipts.map(r => ({ id: evidenceText(r.id), action: evidenceText(r.action),
            target: evidenceText(r.target), verified: r.verified, uncertain: r.uncertain, detail: evidenceText(r.detail) })) };
}

function maintenanceCompleted(run: MaintenanceRun, checkpoint: DailyCheckpoint | undefined) {
    const action = 'checkpoint-completion-readback';
    return run.status === 'completed' && checkpoint?.status === 'completed' &&
        run.steps.some(step => step.stage === action && step.result.outcome === 'passed' &&
            step.result.receipts.some(receipt => {
                if (receipt.id !== 'checkpoint:' + checkpoint.id + ':' + run.id || receipt.action !== action ||
                    receipt.verified !== true || receipt.uncertain !== false) return false;
                try {
                    const proof = JSON.parse(receipt.detail);
                    return proof.originalRunId === run.id && proof.prior?.id === checkpoint.id &&
                        proof.prior.runId === run.id && receipt.target === (proof.native?.native?.id || run.id);
                } catch { return false; }
            }));
}

export function sourceFacts(store: Store, work: CaseWork, binding?: SourceBinding) {
    const { state } = store;
    const job = work.kind === 'delivery' ? state.coordination?.jobs?.find(j => j.id === work.id) : undefined;
    const run = work.kind === 'maintenance' ? state.maintenance?.runs.find(r => r.id === work.id) : undefined;
    const checkpoint = run?.checkpointId && (!binding || binding.checkpointId === run.checkpointId)
        ? state.coordination?.checkpoints?.find(c => c.id === run.checkpointId && c.runId === run.id) : undefined;
    const ticket = isJira(work) ? state.tickets.find(t => work.id === 'ticket:' + t.key &&
        (!binding || (t.runId || undefined) === binding.ticketRunId)) : undefined;
    const candidateCommit = ticket?.commit && /^[a-f0-9]{40}$/.test(ticket.commit) ? ticket.commit : undefined;
    const message = work.kind === 'conversation' ? state.messages.find(m => work.id === m.id) : undefined;
    const source = job ? 'job:' + job.id : run ? 'maintenance:' + run.id : ticket?.runId ? 'ticket:' + ticket.runId :
        message ? 'message:' + message.id :
        ['feature', 'recovery', 'investigation', 'improvement'].includes(work.kind)
            ? (work.kind === 'improvement' ? 'orchestration' : work.kind) + ':' + work.id : undefined;
    const follow = source ? state.knowledge?.followups?.find(f => f.id === source) : undefined;
    const nudge = follow?.nudgeId ? state.coordination?.requests?.find(r => r.id === follow.nudgeId) : undefined;
    const handoff = follow?.handoffId ? state.messages.find(m => m.id === follow.handoffId) : undefined;
    const reply = matchingReply(state.messages, handoff);
    const key = job?.key || ticket?.key || follow?.key || '';
    const brief = source ? state.knowledge?.unblockBriefs?.[source] : undefined;
    const guidance = { action: evidenceText(follow?.nextAction), brief: brief && {
        known: evidenceText(brief.known), decision: evidenceText(brief.decision), next: evidenceText(brief.next) } };
    const matches = (record: Pick<WorkRef, 'kind' | 'id'> | null) =>
        sameWork(record, work) || !!checkpoint && sameWork(record, { kind: 'checkpoint', id: checkpoint.id });
    const recoveries = Object.entries(state.it?.recoveries || {}).sort(([a], [b]) => a.localeCompare(b)).flatMap(([id, recovery]) =>
        (work.kind === 'recovery' && work.id === id || message?.from === 'human' && id === 'conversation:' + message.id ||
            matches(recoveryRecord(state, id)))
            ? [{ id, requestId: recovery.requestId, status: recovery.status, detail: evidenceText(recovery.detail) }] : []);
    const diagnostic = state.it?.investigations?.filter(i => !i.retirement && (work.kind === 'investigation' ? i.id === work.id :
        (!!i.report || !!i.lastError) && matches(investigatedRecord(state, i.source))))
        .sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || '') || a.id.localeCompare(b.id))[0];
    const diagnosis = diagnostic && { id: diagnostic.id, status: diagnostic.status, cause: diagnostic.report?.cause,
        evidence: diagnostic.report?.evidence, refs: diagnostic.reportEvidence,
        summary: evidenceText(diagnostic.report?.summary), recommendation: evidenceText(diagnostic.report?.recommendation),
        blocker: evidenceText(diagnostic.report?.blocker || diagnostic.lastError) };
    const verified = requiresObservation(work)
        ? observed(state, work.id, binding?.providerStop?.at ?? binding?.first)
        : work.kind === 'outbox' ? disposition(store, work.id, binding?.actionBinding, binding?.decisionIds)
        : job ? job.status === 'completed' && job.candidateCleanup?.status !== 'pending' && nativeDeliveryResolved(store, 'native-delivery:' + job.id)
        : isJira(work) ? !!binding?.ticketRunId && !!ticket?.pilot && ticket.stage === 'complete'
        : run ? maintenanceCompleted(run, checkpoint)
        : message && message.from === 'it' && message.id.startsWith('it-report:')
            ? !!readOnlyHistory(store, message, () => unsettledEffects(store))
            : follow?.disposition === 'confirmed';
    const superseded = !!(run && checkpoint && successor(state, run, store.clock.now()));
    const hold = [key, run?.id, checkpoint?.id, run?.originalIssue].map(id => id && holdReason(store.project, id)).find(Boolean);
    const history = sourceHistory(store, job, run, ticket, message);
    return { job, run, checkpoint, ticket, candidateCommit, key, verified, superseded, guidance, follow, recoveries, diagnosis, nudge, handoff, reply, hold, history };
}

/** Coalesce only reciprocal links. A checkpoint by itself is still a useful lead. */
function original(store: Store, work: CaseWork): CaseWork {
    if (work.kind !== 'checkpoint') return work;
    const checkpoint = store.state.coordination?.checkpoints?.find(c => c.id === work.id);
    const run = checkpoint && store.state.maintenance?.runs.find(r => r.id === checkpoint.runId && r.checkpointId === work.id);
    return run ? { ...work, kind: 'maintenance', id: run.id } : work;
}

export type Lead = ReturnType<typeof leads>[number] & { deliveryLane?: boolean; actionBinding?: ActionBinding; awaitingProof?: true };
export function leads(store: Store, progress: ProgressionItem[], incidents: Incident[],
    ownership: (key: string, run?: MaintenanceRun, checkpoint?: DailyCheckpoint, hold?: string) => string | { owner: string; coverage: Coverage }) {
    const groups = new Map<string, { work: CaseWork; rows: ProgressionItem[]; signals: { identity: string; detail: string }[] }>();
    const group = (ref: CaseWork) => {
        const work = original(store, ref), id = caseKey(work);
        if (!groups.has(id)) groups.set(id, { work, rows: [], signals: [] });
        return groups.get(id)!;
    };
    const projected = new Map<string, ProgressionItem[]>();
    for (const { work, stage, eligibility, enqueuedAt, rank } of progress) {
        if (work.projectId !== store.project.id) continue;
        const ref = stage === 'it-investigation' ? { ...work, kind: 'investigation' } : work;
        const row = { work, stage, eligibility, enqueuedAt, rank }, id = caseKey(ref);
        const matches = projected.get(id);
        if (matches) matches.push(row);
        else projected.set(id, [row]);
        if (eligibility.state === 'blocked') group(ref).rows.push(row);
    }
    for (const incident of incidents) for (const s of incident.subjects) {
        if (s.projectId !== store.project.id || s.status !== 'open') continue;
        const ref = { kind: s.kind, id: s.id, projectId: s.projectId };
        const current = projected.get(caseKey(ref));
        if (current && !current.some(r => r.eligibility.state === 'blocked' ||
            r.eligibility.state === 'waiting' && !s.expected && r.stage !== 'it-investigation')) continue;
        // The same provider or outbox text can also arrive through an incident.
        const evidence = s.kind === 'provider' || s.kind === 'outbox' ? outboxText(s.evidence) : evidenceText(s.evidence);
        const detail = ['revision ' + incident.revision, evidence, s.expected, s.unsettledEffect ? 'Unsettled Effect' : ''];
        group(ref).signals.push({ identity: [incident.id, s.stage, s.episode, s.head, incident.cause.kind].join(' '),
            detail: detail.filter(Boolean).join(' | ') });
    }
    return [...groups.values()].map(({ work, rows, signals: observed }) => {
        const { job, run, checkpoint, ticket, candidateCommit, key, hold, follow, guidance, nudge, handoff, reply, recoveries, diagnosis, history } =
            sourceFacts(store, work);
        const reading = ownership(key, run, checkpoint, hold);
        const owner = typeof reading === 'string' ? reading : reading.owner;
        const ticketRunId = ticket?.runId || undefined, checkpointId = checkpoint?.id;
        const id = digest(isJira(work) ? [caseKey(work), ticketRunId] : caseKey(work));
        const signals = observed.map(signal => [signal.identity, signal.detail].filter(Boolean).join(' | ')).sort();
        const episode = digest([id, checkpointId, rows.map(r => [workKey(r.work), r.stage, r.eligibility.cause, r.eligibility.reason]),
            job?.stop, job?.head, job?.detail, job?.mergeCommit, run?.endedAt, run?.error, ticket?.parked?.marker, candidateCommit,
            !rows.length && observed.map(signal => signal.identity).sort()]);
        const facts = [hold, guidance, follow?.fingerprint, nudge?.id, nudge?.status,
            handoff?.id, handoff?.status, reply, recoveries, diagnosis, history, key, job?.pr, job?.branch, job?.stage, ticket?.stage,
            job?.failedCheckDiagnosis, job?.steps?.slice(-2), run?.stage, run?.steps?.at(-1), ticket?.parked];
        // Keep the original owner-bound digest for receipts, advice and supervision.
        const evidence = digest([episode, signals, owner, ...facts]);
        const research: { continuity?: string; coverage?: Coverage } = { continuity: digest([episode, signals, ...facts]) };
        if (typeof reading !== 'string') research.coverage = reading.coverage;
        return { work, rows, signals, episode, evidence, owner, key, id, ticketRunId, checkpointId, ...research };
    });
}
