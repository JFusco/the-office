import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { workKey, type TeamMessage } from '../../src/shared';
import { unsettledEffects } from '../operations/unsettled-effects';
import type { UnsettledEffects } from '../operations/stale-records';
import { readOwnedSessionArtifact } from '../store/owned-artifact';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { completedResult } from '../workers/worker-completion';

type Recovery = { state: 'verified' | 'held' | 'waiting'; reason: string; proof?: string };
const verified = 'Morgan answered this internal IT report read-only. The failed lookup remains in history.';
const warning = 'Error: A ticket update could not be verified. Read back the saved session before another instruction; the update will not be replayed.';
const single = <T>(rows: T[]) => rows.length === 1 ? rows[0] : undefined;

function isInternalReportMessage(message: TeamMessage): boolean {
    return message.ticket === '' && message.actionId === '' && message.recheck === false && message.recipients?.length === 0 &&
        !message.itHandoff && !message.inputRecovery && !message.slackReplacement && !message.goalReport &&
        !message.goalEvidenceRequest && !message.goalEvidenceReturn;
}

export function isFailedITReport(source: TeamMessage): boolean {
    return source.id.startsWith('it-report:') && source.id.length > 'it-report:'.length && source.requestId === source.id &&
        source.from === 'it' && source.to === 'pm' && source.status === 'failed' && source.error === warning &&
        source.receipts?.length === 0 && !source.resolvedBy && isInternalReportMessage(source);
}

/** The internal copy and its original answer only. No disposition of Ellis's evidence or Joe's question. */
function report(store: Store, source: TeamMessage) {
    const { messages } = store.state, id = source.id;
    if (!isFailedITReport(source) || single(messages.filter(row => row.id === id)) !== source ||
        messages.some(row => row.actionId === 'message:' + id)) return;
    const answer = single(messages.filter(row => row.requestId === id && row !== source));
    if (!answer?.id || answer.status !== 'answered' || answer.from !== 'pm' || answer.to !== 'pm' || answer.error !== '' ||
        single(messages.filter(row => row.id === answer.id)) !== answer || answer.sessionId !== source.sessionId ||
        !isInternalReportMessage(answer) ||
        !answer.receipts.some(r => r.verified === false) || answer.receipts.some(r => r.uncertain !== false || typeof r.verified !== 'boolean')) return;
    const parentId = id.slice('it-report:'.length);
    const question = single(messages.filter(row => row.id === parentId));
    const response = single(messages.filter(row => row.requestId === parentId && row !== question));
    if (question?.from !== 'human' || question.to !== 'it' || question.status !== 'answered' || question.requestId !== parentId ||
        response?.from !== 'it' || response.to !== 'it' || response.status !== 'answered' || !isDeepStrictEqual(response.recipients, ['pm']) ||
        source.body !== "Ellis's verified operational report: " + response.body + "\nJoe's request: " + question.body) return;
    return { question, response, answer };
}

/** A failed receipt's wording cannot prove it was a read. Bind the actual reader launch and sealed reply. */
function resolution(store: Store, source: TeamMessage, verifiedAt: string, effects: () => UnsettledEffects) {
    const family = report(store, source);
    if (!family) return;
    const { answer } = family, { state, project } = store;
    const work = single((state.workLog ?? []).filter(row => row.requestId === source.id || row.sessionId === source.sessionId));
    if (!work?.id || !work.sessionId || !work.claimId || work.requestId !== source.id || work.sessionId !== source.sessionId ||
        work.provider !== 'codex' || work.ticket !== '' || work.lane !== 'delivery' || work.stage !== 'conversation' ||
        work.role !== 'pm' || work.status !== 'completed' || !work.endedAt ||
        state.workLog?.some(row => row !== work && (row.id === work.id || row.claimId === work.claimId))) return;
    const ref = { projectId: project.id, kind: 'conversation' as const, id: source.id };
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND work_key=? AND status='completed'")
        .get(work.claimId, workKey(ref)) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (claim?.id !== work.claimId || !isDeepStrictEqual(claim.work, ref) || claim.stage !== 'conversation:pm' ||
        claim.lane !== work.lane || claim.status !== 'completed') return;
    const times = [source.createdAt, claim.claimedAt, work.startedAt, work.endedAt, answer.createdAt, claim.endedAt, verifiedAt].map(Date.parse);
    if (times.some((at, i) => !Number.isFinite(at) || i > 0 && at < times[i - 1])) return;
    const ids = new Set([source.id, answer.id, work.id, work.claimId]);
    if (store.activeClaims().some(c => ids.has(c.work.id)) || [...ids].some(id => effects().attempts.has(id)) ||
        store.db.prepare('SELECT 1 FROM effects WHERE work_key IN (?,?)').get(workKey(ref), workKey({ ...ref, id: answer.id })) ||
        [state.goals, state.leadershipReports, state.projectNotes, state.slackDeliveries].some(rows => rows?.some(item => ids.has(item.requestId)))) return;

    const read = (file: string) => {
        const artifact = readOwnedSessionArtifact(store.dataRoot, work.id, file, 64 * 1024);
        if ('reason' in artifact) throw Error('Missing reader evidence');
        return JSON.parse(artifact.text);
    };
    const assignment = read('assignment.json'), identity = read('assignment-identity.json');
    const capability = read('capabilities.json'), provider = read('provider.json');
    if (assignment.id !== work.id || assignment.claimId !== work.claimId || !isDeepStrictEqual(assignment.work, ref) ||
        assignment.profile !== 'reader' || assignment.stage !== work.stage || assignment.role !== work.role || assignment.lane !== work.lane ||
        assignment.scope?.repository !== project.repository || assignment.scope.worktree !== project.repo ||
        assignment.scope.artifacts !== resolve(store.dataRoot, 'sessions', work.id) ||
        identity.attemptId !== work.id || identity.requestId !== source.id || identity.projectId !== project.id ||
        identity.threadId !== work.sessionId || identity.repository !== project.repository || identity.role !== work.role ||
        !isDeepStrictEqual(capability, { name: 'reader', readOnly: true, cutover: 'verified' }) ||
        provider.project !== project.id || provider.repository !== project.repository || provider.provider !== work.provider ||
        provider.role !== work.role || provider.readOnly !== true) return;
    const result = completedResult(store, work);
    if (!result) return;
    const saved = JSON.parse(result.bytes.toString('utf8'));
    if (saved.provider !== work.provider || saved.session !== work.sessionId || !answer.body || answer.question !== '' ||
        !isDeepStrictEqual(saved.result, { reply: answer.body, receipts: answer.receipts, question: '', notifyRoles: [],
            handoffProject: '', pickupChange: null, goalChanges: [], slackRequests: [], notes: [], goalReport: null })) return;
    const { readOnlyResolution: _resolution, ...original } = source;
    const proof = digest({ original, family, work, claim, assignment, capability, identity, provider, result: result.sha256, verifiedAt });
    return { proof, verifiedAt, answerId: answer.id, workerId: work.id };
}

/** An altered or incomplete binding stops qualifying as soon as the scheduler next reads it. */
export function readOnlyHistory(store: Store, source: TeamMessage, effects: () => UnsettledEffects) {
    if (!source.readOnlyResolution) return;
    try {
        if (isDeepStrictEqual(source.readOnlyResolution, resolution(store, source, source.readOnlyResolution.verifiedAt, effects))) return verified;
    } catch { /* Preserve the stop if evidence is missing or malformed. */ }
}

function currentResolution(store: Store, source: TeamMessage) {
    const saved = source.readOnlyResolution;
    const verifiedAt = saved?.verifiedAt ?? store.clock.now().toISOString();
    try {
        let ledger: UnsettledEffects | undefined;
        const bound = resolution(store, source, verifiedAt, () => ledger ??= unsettledEffects(store));
        if (!saved || isDeepStrictEqual(saved, bound)) return bound;
    } catch { /* Preserve the stop until its original evidence can be verified. */ }
}

/** Only report whether this exact reader's proof is available. */
export function hasReaderRecoveryEvidence(store: Store, source: TeamMessage): boolean {
    return !!currentResolution(store, source);
}

export function recoverReadOnly(store: Store, id: string, commit?: (result: Recovery) => void): Recovery {
    if (store.state.paused || store.state.draining) return { state: 'waiting', reason: 'Resume the project before checking the internal IT report.' };
    const held: Recovery = { state: 'held', reason: 'Review the original IT report, reader assignment, exact answer and any outstanding writes. No message was replayed.' };
    const source = single(store.state.messages.filter(row => row.id === id));
    if (!source) return held;
    const saved = source.readOnlyResolution;
    const bound = currentResolution(store, source);
    if (!bound) return held;
    const result: Recovery = { state: 'verified', reason: verified, proof: bound.proof };
    if (!saved || commit) store.transaction(() => {
        if (!saved) {
            source.readOnlyResolution = bound;
            store.emit('conversation-reader-reconciled', verified, 'pm');
        }
        return commit?.(result);
    });
    return result;
}
