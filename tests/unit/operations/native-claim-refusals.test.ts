import { randomUUID } from 'node:crypto';
import { expect, test } from 'vitest';
import type { TeamMessage, WorkTime } from '../../../src/shared';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { maintenanceBlockedId } from '../../../server/knowledge/maintenance-triggers';
import { sameSubject } from '../../../server/knowledge/review-queue';
import { publishedBrainCompletion } from '../../../server/maintenance/brain/retired-completion';
import { enqueueHistoryRetirement, historicalRecordDigest } from '../../../server/operations/retire-history';
import { itHandoffId } from '../../../src/conversations/it-handoff';
import { nativeRefusalFixture } from './native-refusal-fixture';

type Case = ReturnType<typeof nativeRefusalFixture>;
const history = ({ store }: Case) => structuredClone({
    maintenance: store.state.maintenance, checkpoints: store.state.coordination!.checkpoints, workers: store.state.workLog,
    notices: store.state.coordination!.notices, effects: store.db.prepare('SELECT * FROM effects').all(),
});

function ownerIssueComment(a: Case, uncertain: boolean) {
    a.owner.run.steps[0].result.receipts.push({ id: 'issue-comment', action: 'issue-comment',
        target: 'https://github.com/JFusco/brain/issues/42', verified: !uncertain, uncertain,
        detail: uncertain ? 'Comment write could not be confirmed' : 'Comment was read back' });
}

test('only the original publication closes, retaining both refused attempts, prior evidence and failed read-backs', async () => {
    const a = nativeRefusalFixture(), { store, owner, first, second, native } = a;
    ownerIssueComment(a, false);
    for (const row of [first, second]) {
        expect(await publishedBrainCompletion(store, row.point, row.run, a.read, a.execute)).toBeUndefined();
        expect(() => a.enqueue(row.run)).toThrow();
    }
    expect(a.execute).not.toHaveBeenCalled();
    const before = history(a), intent = a.intent(), request = a.enqueue();
    expect(a.enqueue()).toBe(request);
    await a.executeRequest(request);
    expect(owner.run.retirement).toMatchObject({ completedNative: true, requestId: request.id, recordSha256: intent.targets[0].sha256 });
    expect(owner.run.nativeCompletion).toMatchObject({ completedAt: native.completedAt, historicalEvidence: 'incomplete' });
    expect(owner.run.status).toBe('completed');
    expect(owner.point.status).toBe('completed');
    expect(store.state.maintenance!.lastDaily).toBe(owner.point.date);
    const proof = JSON.parse(owner.run.steps.at(-1)!.result.receipts[0].detail);
    expect(proof).toMatchObject({ originalRunId: owner.run.id, prior: before.checkpoints[0], native: { originalWorkId: owner.worker.id } });
    expect(owner.run.steps.slice(0, -1)).toEqual(before.maintenance!.runs[0].steps);
    expect(owner.run.readbackRetry).toEqual(before.maintenance!.runs[0].readbackRetry);
    expect(owner.run.error).toBe(before.maintenance!.runs[0].error);
    const after = history(a);
    expect(after.maintenance!.runs.slice(1)).toEqual(before.maintenance!.runs.slice(1));
    expect(after.checkpoints.slice(1)).toEqual(before.checkpoints.slice(1));
    expect(after.maintenance!.ledger).toBe(before.maintenance!.ledger);
    expect(after.workers).toEqual(before.workers);
    expect(after.notices).toEqual(before.notices);
    expect(after.effects).toEqual(before.effects);
    expect(store.state.outbox.filter(row => row.status === 'open').map(row => row.id)).not.toContain('maintenance:' + owner.run.id);
    expect(a.execute.mock.calls.filter(([program]) => program === 'gh')).toHaveLength(2);
    expect(a.execute.mock.calls.filter(([, args]) => args[0] === 'show')).toHaveLength(2);
    expect(a.execute.mock.calls.filter(([, args]) => args[0] === 'worktree')).toHaveLength(2);
    expect(a.execute.mock.calls.every(([, , options]) => options?.readOnly)).toBe(true);
    request.status = 'completed';
    expect(enqueueHistoryRetirement(store, intent, () => false)).toBe(request);
    expect(store.state.coordination!.requests).toHaveLength(1);
});

function effect(a: Case, status: string, work: string, attempt: string) {
    a.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)')
        .run('effect', 'brain:' + work, status, JSON.stringify({ attemptId: attempt }));
}

function recordMessage(a: Case, fields: Partial<TeamMessage>) {
    const message: TeamMessage = { id: randomUUID(), requestId: randomUUID(), actionId: '', status: 'failed',
        from: 'human', to: 'pm', ticket: '', body: 'Check the stop', createdAt: a.store.clock.now().toISOString(),
        sessionId: '', recheck: true, error: '', recipients: [], receipts: [], ...fields };
    a.store.state.messages.push(message);
    return message;
}

function conversation(a: Case, runId: string, status: TeamMessage['status'] = 'failed') {
    return recordMessage(a, { actionId: 'maintenance:' + runId, status });
}

function failedFollowup(a: Case, runId: string, status: TeamMessage['status']) {
    const original = conversation(a, runId);
    return recordMessage(a, { actionId: 'message:' + original.id, status });
}

function pmAnswer(a: Case, runId: string) {
    const original = conversation(a, runId, 'answered');
    original.requestId = original.id;
    const answer = recordMessage(a, { actionId: original.actionId, requestId: original.id, status: 'answered', from: 'pm', recheck: false });
    return { original, answer };
}

function itHandoff(a: Case, runId: string, status: TeamMessage['status'], projectId = a.store.project.id) {
    const { original, answer } = pmAnswer(a, runId), id = itHandoffId(original.id);
    answer.recipients.push('it');
    return recordMessage(a, { id, requestId: id, from: 'pm', to: 'it', status, recheck: false,
        itHandoff: { projectId, originalId: original.id, answerId: answer.id } });
}

function questionReply(a: Case, runId: string, status: TeamMessage['status']) {
    const { answer } = pmAnswer(a, runId);
    answer.question = 'Which evidence should I check?';
    return recordMessage(a, { actionId: 'question:' + answer.id, status, recheck: false });
}

function ctoHandoff(a: Case, runId: string, status: TeamMessage['status']) {
    const { original } = pmAnswer(a, runId), report = 'pm-report:' + original.id;
    recordMessage(a, { id: report, requestId: report, from: 'pm', to: 'cto', status: 'answered', recheck: false });
    const id = 'cto-handoff:' + report;
    recordMessage(a, { id, requestId: id, from: 'cto', to: 'pm', status, recheck: false });
}

test.each([
    { references: 'two refused references', shared: true },
    { references: 'no later references', shared: false },
])('settles an ended conversation worker refused at the contract gate with $references', async ({ shared }) => {
    const a = nativeRefusalFixture(), { store, owner } = a;
    if (!shared) {
        store.state.maintenance!.runs.splice(1);
        store.state.coordination!.checkpoints.splice(1);
        store.state.workLog!.splice(1);
    }
    const message = conversation(a, owner.run.id);
    const failure: NonNullable<WorkTime['failure']> = { dispatched: false, contractId: randomUUID(),
        category: 'invalid-output', detail: 'Input refused by the local contract gate' };
    const worker: WorkTime = { ...owner.worker, id: randomUUID(), sessionId: randomUUID(), claimId: undefined,
        requestId: message.requestId, stage: 'conversation-readback', status: 'failed', processId: undefined };
    store.state.workLog!.push(worker);
    expect(() => a.enqueue()).toThrow('positively settled');
    worker.failure = failure;

    const processId = owner.worker.processId;
    Object.assign(owner.worker, { status: 'failed', failure, processId: undefined });
    expect(() => a.enqueue()).toThrow('positively settled');
    Object.assign(owner.worker, { status: 'blocked', failure: undefined, processId });

    await a.executeRequest(a.enqueue());
    expect(owner.run.status).toBe('completed');
    expect(owner.point.status).toBe('completed');
});

function completeObserver(a: Case) {
    const { run, point, worker, receipt } = a.first;
    const id = randomUUID(), endedAt = '2026-01-04T12:00:00Z';
    Object.assign(run, { nativeRunId: id, status: 'completed', stage: 'brain-completed', endedAt });
    Object.assign(point, { status: 'completed', endedAt });
    Object.assign(worker, { status: 'completed', endedAt });
    Object.assign(receipt, { target: id, verified: true, detail: 'Separate claim acquired' });
    run.steps[0].at = endedAt;
    Object.assign(run.steps[0].result, { outcome: 'passed', blocker: '' });
    run.steps.splice(1);
}

test.each<[string, (a: Case) => void]>([
    ['an explicitly empty returned ID', a => { a.first.run.nativeRunId = ''; }],
    ['a separately completed observer', completeObserver],
    ['a claim ID and affirmative refusal wording', a => {
        a.first.receipt.id = 'native-claim';
        a.first.receipt.action = 'Claim nightly run';
        a.first.receipt.detail = 'Refused before it took effect: active-run-needs-reconciliation';
    }],
])('the owner reconciles with %s', async (_name, prepare) => {
    const a = nativeRefusalFixture();
    prepare(a);
    const first = structuredClone(a.first.run);
    await a.executeRequest(a.enqueue());
    expect(a.owner.run.retirement?.completedNative).toBe(true);
    expect(a.owner.point.status).toBe('completed');
    expect(a.first.run).toEqual(first);
});

test.each([
    ['native-claim', 'nightly claim'],
    ['nightly-claim', 'Claim nightly run for 2026-01-02'],
    ['operation', 'Acquire scheduled slot'],
])('a receipt targeting the owner establishes a reference without an ID or gate (%s, %s)', async (id, action) => {
    const a = nativeRefusalFixture();
    Object.assign(a.first.receipt, { id, action });
    a.first.run.nativeRunId = '';
    delete a.first.run.gateBefore;
    a.first.receipt.verified = true;
    expect(() => a.enqueue()).toThrow('lack independent native claim refusal evidence');
    expect(a.owner.run.retirement).toBeUndefined();
    expect(a.owner.point.status).toBe('blocked');
    expect(a.read).not.toHaveBeenCalled();

    a.first.receipt.target = randomUUID();
    const request = a.enqueue(), readOnly = a.execute.getMockImplementation()!;
    a.execute.mockImplementationOnce(async (...args) => {
        a.first.receipt.target = a.native.id;
        return readOnly(...args);
    });
    await expect(a.executeRequest(request)).rejects.toThrow('lack independent native claim refusal evidence');
    expect(a.store.state.maintenance!.runs[0].retirement).toBeUndefined();
    expect(a.store.state.maintenance!.runs[0].status).toBe('blocked');
    expect(a.store.state.coordination!.checkpoints[0].status).toBe('blocked');
});

test('a structured response naming the owner establishes a reference without an ID, gate or matching target', async () => {
    const a = nativeRefusalFixture(), { run, receipt } = a.second;
    const ownerResponse = receipt.detail;
    run.nativeRunId = '';
    delete run.gateBefore;
    receipt.target = randomUUID();
    const before = structuredClone({ run: a.owner.run, point: a.owner.point });
    expect(() => a.enqueue()).toThrow('lack independent native claim refusal evidence');
    expect(a.read).not.toHaveBeenCalled();
    expect(a.execute).not.toHaveBeenCalled();
    expect({ run: a.owner.run, point: a.owner.point }).toEqual(before);

    const unrelatedResponse = JSON.stringify({ ...a.response, active: { ...a.response.active, id: receipt.target } });
    receipt.detail = unrelatedResponse;
    const request = a.enqueue(), readOnly = a.execute.getMockImplementation()!;
    a.execute.mockImplementationOnce(async (...args) => {
        receipt.detail = ownerResponse;
        return readOnly(...args);
    });
    await expect(a.executeRequest(request)).rejects.toThrow('lack independent native claim refusal evidence');
    expect(a.store.state.maintenance!.runs[0]).toEqual(before.run);
    expect(a.store.state.coordination!.checkpoints[0]).toEqual(before.point);

    a.store.state.maintenance!.runs[2].steps[0].result.receipts[0].detail = unrelatedResponse;
    await a.executeRequest(request);
    expect(a.owner.point.status).toBe('completed');
});

const conflicts: [string, (a: Case) => void][] = [
    ['missing active observation', a => { delete a.first.run.gateBefore; }],
    ['unexplained active observation', a => { delete a.first.run.nativeRunId; }],
    ['different returned ID without separate completion', a => { a.first.run.nativeRunId = randomUUID(); }],
    ['separate completion claiming the original native ID', a => { completeObserver(a); a.first.receipt.target = a.native.id; }],
    ['separate completion with the original author', a => { completeObserver(a); a.first.worker.sessionId = a.owner.worker.sessionId; }],
    ['retired gate-only observation', a => {
        a.first.run.nativeRunId = '';
        a.first.run.retirement = { kind: 'incomplete-history', at: a.first.run.endedAt, requestId: randomUUID(),
            recordSha256: historicalRecordDigest(a.first.run), reason: 'Accepted incomplete history' };
    }],
    ['different observed run', a => { a.second.run.gateBefore!.active = randomUUID(); }],
    ['different observed slot', a => { a.first.run.gateBefore!.slotDate = a.owner.point.date; }],
    ['completed gate', a => { a.first.run.gateBefore!.completed = a.native.id; }],
    ['ambiguous date', a => { a.second.point.date = a.second.run.gateBefore!.slotDate = a.first.point.date; }],
    ['wrong checkpoint', a => { a.first.point.runId = a.owner.run.id; }],
    ['duplicated checkpoint', a => { a.store.state.coordination!.checkpoints.push({ ...a.second.point }); }],
    ['active checkpoint', a => { a.first.point.status = 'working'; }],
    ['live claim', a => { a.store.claimWork({ projectId: 'brain', kind: 'reconciliation', id: 'recovery:' + a.second.run.id }, 'reader', 'maintenance-readback'); }],
    ['missing delivery claim', a => { a.store.db.prepare('DELETE FROM work_claims WHERE id=?').run(a.first.worker.claimId!); }],
    ['shared author', a => { a.first.worker.sessionId = a.owner.worker.sessionId; }],
    ['two refused attempts with the same worker', a => { a.second.worker.sessionId = a.first.worker.sessionId; }],
    ['unknown publisher', a => { a.owner.worker.sessionId = ''; }],
    ['additional worker', a => { a.store.state.workLog!.push({ ...a.first.worker, id: randomUUID(), sessionId: randomUUID() }); }],
    ['active read-back', a => { a.store.state.workLog!.push({ ...a.second.worker, id: randomUUID(), sessionId: randomUUID(),
        claimId: randomUUID(), stage: 'maintenance-readback', status: 'running', endedAt: '' }); }],
    ['queued request', a => { (a.store.state.coordination!.requests ??= []).push({ id: 'retry', key: a.second.run.id, status: 'queued' } as never); }],
    ['still retrying', a => { a.second.run.readbackRetry!.exhausted = false; }],
    ['already completed', a => { a.first.run.status = 'completed'; }],
    ['unfinished handoff', a => { a.second.run.issueHandoff = { next: 0 }; }],
    ['unfinished owner handoff', a => { a.owner.run.issueHandoff = { next: 0 }; }],
    ['candidate', a => { a.first.run.steps[0].result.candidates.push({} as never); }],
    ['published continuation', a => { a.second.point.continuationId = 'other'; }],
    ['repair waiting', a => { a.first.point.repairResume = { issue: 7, needsFollowup: true, nextCheckAt: '' }; }],
    ['missing original receipt', a => { a.first.run.steps[0].result.receipts = []; }],
    ['gate-only attempt missing a refusal receipt', a => { a.first.run.nativeRunId = ''; a.first.run.steps[0].result.receipts = []; }],
    ['only a later read-back receipt', a => { a.first.run.steps[1].result.receipts = a.first.run.steps[0].result.receipts.splice(0); }],
    ['ambiguous receipt', a => { a.second.run.steps[0].result.receipts.push({ ...a.second.receipt }); }],
    ['different claim', a => { a.first.receipt.target = randomUUID(); }],
    ['different operation', a => { a.first.receipt.id = 'native-claim'; a.first.receipt.action = 'native-failed'; }],
    ['conflicting operation ID', a => { a.first.receipt.id = 'native-failed'; }],
    ['ambiguous reason', a => { a.second.receipt.detail = 'It seemed refused'; }],
    ['ambiguous prose with the exact code', a => { a.first.receipt.detail = 'It seemed refused: active-run-needs-reconciliation'; }],
    ['negated refusal prose', a => { a.first.receipt.detail = 'Not refused before it took effect: active-run-needs-reconciliation'; }],
    ['malformed native response mentioning the code', a => { a.first.receipt.detail = '{"reason":"active-run-needs-reconciliation"'; }],
    ['successful native response', a => { a.second.receipt.detail = JSON.stringify({ ...a.response, claimed: true }); }],
    ['different native author', a => {
        a.response.active.authorId = a.second.worker.sessionId;
        a.second.receipt.detail = JSON.stringify(a.response);
    }],
    ['wrong command identity', a => {
        a.second.receipt.id = 'native-claim';
        a.second.receipt.action = a.second.receipt.action.replace(a.second.worker.sessionId, a.owner.worker.sessionId);
    }],
    ['successful claim', a => { a.first.receipt.verified = true; }],
    ['uncertain claim', a => { a.second.receipt.uncertain = true; }],
    ['disagreeing original result', a => { a.second.run.steps[0].result.blocker = 'backoff'; }],
    ['attempted publication', a => { a.second.run.steps[1].result.receipts.push({ ...a.second.receipt, action: 'publish' }); }],
    ['pending conversation', a => { conversation(a, a.first.run.id, 'queued'); }],
    ['stopping claim for a terminal owner conversation', a => {
        const message = conversation(a, a.owner.run.id);
        const claim = a.store.claimWork({ projectId: 'brain', kind: 'conversation', id: message.id }, 'scheduler', 'conversation')!;
        a.store.finishClaim(claim.id, 'stopping');
    }],
    ['running worker for a terminal claimant conversation', a => {
        const message = conversation(a, a.first.run.id);
        a.store.state.workLog!.push({ ...a.first.worker, id: randomUUID(), sessionId: randomUUID(),
            claimId: randomUUID(), requestId: message.requestId,
            stage: 'conversation', endedAt: '', status: 'running' });
    }],
    ['unsettled Effect for a terminal claimant conversation', a => {
        const message = conversation(a, a.second.run.id);
        effect(a, 'uncertain', 'conversation:' + message.id, 'other');
    }],
    ['queued follow-up to a failed maintenance conversation', a => { failedFollowup(a, a.first.run.id, 'queued'); }],
    ['running worker for a terminal follow-up', a => {
        const message = failedFollowup(a, a.first.run.id, 'answered');
        a.store.state.workLog!.push({ ...a.first.worker, id: randomUUID(), sessionId: randomUUID(),
            claimId: randomUUID(), requestId: message.requestId,
            stage: 'conversation', endedAt: '', status: 'running' });
    }],
    ['unsettled Effect for a terminal follow-up', a => {
        const message = failedFollowup(a, a.second.run.id, 'answered');
        effect(a, 'uncertain', 'conversation:' + message.id, 'other');
    }],
    ['pending reply to a Harper maintenance question', a => {
        const answer = recordMessage(a, { actionId: 'harper:maintenance:' + a.first.run.id,
            status: 'answered', from: 'pm', question: 'What evidence is missing?' });
        recordMessage(a, { actionId: 'question:' + answer.id, status: 'queued' });
    }],
    ['unsettled effect on a report to Morgan', a => {
        const source = questionReply(a, a.first.run.id, 'answered');
        const id = 'knowledge-report:' + source.id;
        recordMessage(a, { id, requestId: id, from: 'knowledge', status: 'answered' });
        effect(a, 'uncertain', 'conversation:' + id, 'other');
    }],
    ['pending report from Ellis', a => {
        const source = failedFollowup(a, a.second.run.id, 'answered');
        const id = 'it-report:' + source.id;
        recordMessage(a, { id, requestId: id, from: 'it', status: 'queued' });
    }],
    ['queued IT handoff from a maintenance answer', a => { itHandoff(a, a.owner.run.id, 'queued'); }],
    ['queued CTO handoff from an answered maintenance report', a => { ctoHandoff(a, a.owner.run.id, 'queued'); }],
    ['queued reply to a question on a maintenance answer', a => { questionReply(a, a.first.run.id, 'queued'); }],
    ['stopping claim for a terminal IT handoff', a => {
        const message = itHandoff(a, a.second.run.id, 'answered');
        const claim = a.store.claimWork({ projectId: 'brain', kind: 'conversation', id: message.id }, 'scheduler', 'conversation')!;
        a.store.finishClaim(claim.id, 'stopping');
    }],
    ['notification already queued', a => { a.store.state.coordination!.notices!.entries.push({ kind: 'maintenance', runId: a.second.run.id, status: 'queued' } as never); }],
    ['settled write by later worker', a => effect(a, 'verified', 'issue:123', a.first.worker.id)],
    ['uncertain write by later checkpoint', a => effect(a, 'uncertain', 'checkpoint:' + a.second.point.id, 'other')],
    ['dispatching write by original owner', a => effect(a, 'dispatching', 'issue:123', a.owner.worker.id)],
    ['uncertain issue comment saved by the original worker', a => { ownerIssueComment(a, true); }],
];

test.each(conflicts)('%s blocks the shared ID before approval and during publication reads', async (_case, change) => {
    const a = nativeRefusalFixture();
    change(a);
    const before = history(a);
    expect(() => a.enqueue()).toThrow();
    expect(history(a)).toEqual(before);
    expect(a.read).not.toHaveBeenCalled();
    const b = nativeRefusalFixture(), request = b.enqueue();
    const readOnly = b.execute.getMockImplementation()!;
    let beforeCompletion: ReturnType<typeof history> | undefined;
    b.execute.mockImplementationOnce(async (...args) => {
        change(b);
        beforeCompletion = history(b);
        return readOnly(...args);
    });
    await expect(b.executeRequest(request)).rejects.toThrow();
    expect(history(b)).toEqual(beforeCompletion);
});

test('settled linked conversations and active unrelated work permit recovery', async () => {
    const a = nativeRefusalFixture(), { store } = a;
    const settled = conversation(a, a.first.run.id, 'answered');
    const claim = store.claimWork({ projectId: 'brain', kind: 'conversation', id: settled.id }, 'scheduler', 'conversation')!;
    store.finishClaim(claim.id, 'completed');
    store.state.workLog!.push({ ...a.first.worker, id: randomUUID(), sessionId: randomUUID(), requestId: settled.requestId,
        claimId: claim.id, stage: 'conversation', status: 'completed' });
    failedFollowup(a, a.first.run.id, 'answered');
    itHandoff(a, a.second.run.id, 'answered');
    questionReply(a, a.owner.run.id, 'answered');
    ctoHandoff(a, a.owner.run.id, 'answered');
    const unrelatedId = randomUUID(), unrelated = conversation(a, unrelatedId, 'working');
    failedFollowup(a, unrelatedId, 'queued');
    itHandoff(a, unrelatedId, 'queued');
    questionReply(a, unrelatedId, 'queued');
    itHandoff(a, a.owner.run.id, 'queued', 'other-project');
    store.claimWork({ projectId: 'brain', kind: 'conversation', id: unrelated.id }, 'scheduler', 'conversation');
    store.claimWork({ projectId: 'brain', kind: 'retrospective', id: unrelatedId + ':blocked:1' }, 'scheduler', 'retrospective');
    effect(a, 'uncertain', 'conversation:' + unrelated.id, unrelated.requestId);
    await a.executeRequest(a.enqueue());
    expect(a.owner.point.status).toBe('completed');
    expect(store.activeClaims()).toHaveLength(2);
});

test.each(['owner trigger', 'earlier refused trigger', 'refused review batch'] as const)(
    'an active retrospective on the %s blocks recovery until release', async subject => {
        const a = nativeRefusalFixture(), { store, owner, first } = a;
        let id = maintenanceBlockedId(owner.run);
        if (subject === 'earlier refused trigger') id = maintenanceBlockedId({ ...first.run, steps: first.run.steps.slice(0, 1) });
        if (subject === 'refused review batch') {
            maintainLearning(store);
            const knowledge = store.state.knowledge!;
            const batch = knowledge.pending.find(row => sameSubject(row, { kind: 'maintenance', id: first.run.id }))!;
            batch.id = randomUUID();
            id = batch.id;
        }
        const knowledge = store.state.knowledge!;
        knowledge.retrospectives.push({ id: randomUUID(), jobId: owner.run.id, subject: 'maintenance', key: 'Brain',
            trigger: 'blocked', attemptId: randomUUID(), lessonIds: [], at: owner.run.endedAt, summary: 'Earlier review' });
        const before = structuredClone(knowledge);
        const acquire = () => {
            const claim = store.claimWork({ projectId: 'brain', kind: 'retrospective', id }, 'scheduler', 'retrospective')!;
            if (subject === 'earlier refused trigger') store.finishClaim(claim.id, 'stopping');
            return claim.id;
        };
        const priorClaim = acquire();
        expect(() => a.enqueue()).toThrow('An active retrospective prevents native completion');
        expect(a.read).not.toHaveBeenCalled();
        store.finishClaim(priorClaim, 'completed');

        const request = a.enqueue(), readOnly = a.execute.getMockImplementation()!;
        let duringRead = '';
        a.execute.mockImplementationOnce(async (...args) => { duringRead = acquire(); return readOnly(...args); });
        await expect(a.executeRequest(request)).rejects.toThrow('An active retrospective prevents native completion');
        expect(store.state.maintenance!.runs[0].retirement).toBeUndefined();
        expect(store.state.coordination!.checkpoints[0].status).toBe('blocked');
        store.finishClaim(duringRead, 'completed');
        await a.executeRequest(request);
        expect(store.state.maintenance!.runs[0].retirement?.completedNative).toBe(true);
        expect(store.state.knowledge).toEqual(before);
    });

test.each(['worker', 'checkpoint', 'receipt', 'readback', 'missing reference', 'new reference'] as const)(
    'a changed %s invalidates the queued approval before any file or provider read', async change => {
        const a = nativeRefusalFixture(), request = a.enqueue();
        if (change === 'worker') a.first.worker.sessionId = randomUUID();
        if (change === 'checkpoint') a.owner.point.detail += ' changed';
        if (change === 'receipt') a.second.receipt.id = 'changed';
        if (change === 'readback') a.first.run.steps[1].result.summary = 'changed';
        if (change === 'missing reference') a.store.state.maintenance!.runs.splice(1);
        if (change === 'new reference') a.store.state.maintenance!.runs.push({ ...a.first.run, id: randomUUID() });
        const before = history(a);
        await expect(a.executeRequest(request)).rejects.toThrow();
        expect(history(a)).toEqual(before);
        expect(a.read).not.toHaveBeenCalled();
        expect(a.execute).not.toHaveBeenCalled();
    });

test('a previously unseen publication ID in the saved native response must match the original publication', async () => {
    const a = nativeRefusalFixture();
    a.response.active.publicationRunId = randomUUID();
    a.second.receipt.detail = JSON.stringify(a.response);
    const request = a.enqueue();
    await expect(a.executeRequest(request)).rejects.toThrow('could not be verified');
    expect(a.owner.run.retirement).toBeUndefined();
    expect(a.owner.point.status).toBe('blocked');
});

test('a live process of a refused claimant or a changed receipt during remote reads blocks the owner', async () => {
    const a = nativeRefusalFixture();
    expect(() => enqueueHistoryRetirement(a.store, a.intent(), id => id === a.first.worker.processId)).toThrow('positively settled');
    const request = a.enqueue();
    const readOnly = a.execute.getMockImplementation()!;
    a.execute.mockImplementationOnce(async (...args) => { a.first.receipt.id = 'changed'; return readOnly(...args); });
    await expect(a.executeRequest(request)).rejects.toThrow('refusal evidence changed');
    expect(a.store.state.maintenance!.runs[0].retirement).toBeUndefined();
    expect(a.store.state.coordination!.checkpoints[0].status).toBe('blocked');
});

const manualShapes = [
    { name: 'slot date', manual: (entry: unknown) => ({ '2026-01-02': entry }) },
    { name: 'completed group', manual: (entry: unknown) => ({ completed: { '2026-01-02': entry } }) },
];

test.each(manualShapes)('permits unrelated manual history keyed by $name and authorless scheduled history', async ({ manual }) => {
    const a = nativeRefusalFixture();
    a.ledger.manual = manual({ id: randomUUID(), authorId: randomUUID() });
    a.ledger.completed['2025-12-31'] = { phase: 'completed' };
    await a.executeRequest(a.enqueue());
    expect(a.owner.point.status).toBe('completed');
});

test.each(manualShapes)('keeps conflicts in manual history keyed by $name blocked', async ({ manual }) => {
    const a = nativeRefusalFixture(), request = a.enqueue();
    for (const entry of [
        { log: [{ authorId: a.first.worker.sessionId }] },
        { [a.native.id]: { phase: 'completed' } },
        { publicationRunId: a.native.publicationRunId },
    ]) {
        a.ledger.manual = manual(entry);
        await expect(a.executeRequest(request)).rejects.toThrow('could not be verified');
        expect(a.owner.run.retirement).toBeUndefined();
        expect(a.owner.point.status).toBe('blocked');
    }
    expect(a.execute).not.toHaveBeenCalled();
});

test.each(['active', 'author', 'scheduled claim', 'too early', 'head', 'bytes', 'capture', 'report', 'cleanup'])(
    'independent native and merged publication evidence must still pass (%s)', async condition => {
        const a = nativeRefusalFixture(), request = a.enqueue();
        if (condition === 'active') a.ledger.active = a.native;
        if (condition === 'author') a.native.authorId = a.first.worker.sessionId;
        if (condition === 'scheduled claim') a.ledger.completed[a.first.point.date] = { ...a.native, id: randomUUID(),
            publicationRunId: randomUUID(), slotDate: a.first.point.date, authorId: a.first.worker.sessionId };
        if (condition === 'too early') a.native.completedAt = '2026-01-02T12:00:00Z';
        if (condition === 'head') a.provider.merged = false;
        if (condition === 'bytes') a.provider.bytes[1] = 'different';
        if (condition === 'capture') a.harvest.candidates[a.follow.captures[1].id].disposition.as = 'pending';
        if (condition === 'report') a.report.publicationRunId = randomUUID();
        if (condition === 'cleanup') a.provider.cleanup = false;
        const before = history(a);
        await expect(a.executeRequest(request)).rejects.toThrow('could not be verified');
        expect(history(a)).toEqual(before);
    });
