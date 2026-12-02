import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import type { SlackDelivery, TeamMessage, WorkTime } from '../../../src/shared';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { reconcilePreToolVendorReview } from '../../../server/maintenance/pre-tool-vendor-readback';
import type { command } from '../../../server/workers/process';
import { vendorReadbackFixture, when } from './vendor-readback-fixture';

const fixtures: ReturnType<typeof vendorReadbackFixture>[] = [];
const harperDetail = 'Harper’s earlier handoff lacks independent proof of the complete execution record and read-only network activity.';
const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');
afterEach(() => { for (const fixture of fixtures.splice(0)) fixture.close(); });

function addHistory(f: ReturnType<typeof vendorReadbackFixture>, key: string, source: { kind: 'maintenance' | 'investigation'; id: string }) {
    const request: TeamMessage = {
        id: `${key}-request`, requestId: `${key}-request`, actionId: `harper:${key}`, from: 'knowledge', to: 'pm', ticket: '',
        body: 'Synthetic Harper handoff', status: 'answered', createdAt: when(18), sessionId: `${key}-session`,
        recheck: false, error: '', recipients: [], receipts: [],
    };
    const reply: TeamMessage = {
        ...request, id: `${key}-reply`, from: 'pm', body: 'Synthetic earlier response', createdAt: when(23),
        receipts: [{ id: 'failed-read', action: 'Read local inventory', target: 'http://127.0.0.1:12345',
            verified: false, uncertain: false, detail: 'Synthetic read ended before a response arrived' }],
    };
    const worker: WorkTime = {
        ...f.followUp.worker, id: `${key}-worker`, requestId: request.id, sessionId: request.sessionId,
        claimId: `${key}-claim`, stage: 'conversation-readback', startedAt: when(19), endedAt: when(22),
    };
    f.store.state.messages.push(request, reply);
    f.store.state.workLog!.push(worker);
    (f.store.state.knowledge!.followups ??= []).push({
        id: key, source, handoffId: request.id, key: '', owner: 'Morgan', nextAction: 'Synthetic diagnosis',
        fingerprint: '', evidence: [], disposition: 'unresolved', createdAt: when(17), updatedAt: when(23), history: [],
    });
    return { request, reply, worker };
}

function fixture() {
    const f = vendorReadbackFixture();
    fixtures.push(f);
    const run = f.currentRun();
    const source: ITInvestigation = {
        id: 'retained-diagnosis', source: { kind: 'worker', id: f.vendor.worker.id, requestId: run.id,
            ticket: '', failureKind: 'worker-exit', workerIds: [f.vendor.worker.id] },
        status: 'blocked', createdAt: when(16), updatedAt: when(17), attempts: 1, nextAt: '', lastError: '',
    };
    f.store.state.it = { status: 'monitoring', checkedAt: '', nextCheckAt: '', reports: [], recoveries: {}, services: [], investigations: [source] };
    const first = addHistory(f, 'maintenance-followup', { kind: 'maintenance', id: run.id });
    const second = addHistory(f, 'investigation-followup', { kind: 'investigation', id: source.id });
    return { f, run, source, first, second };
}

function attempt(f: ReturnType<typeof vendorReadbackFixture>, replaceClaim = false) {
    const message = f.request();
    return f.owned(message, () => {
        if (replaceClaim) {
            f.store.finishClaim(f.store.activeClaims()[0].id, 'interrupted');
            f.store.claimWork({ projectId: f.store.project.id, kind: 'conversation', id: message.id }, 'replacement-owner', 'conversation:pm');
        }
        return reconcilePreToolVendorReview(f.store, f.currentRun(), message, f.execute as typeof command, f.nativeRoot);
    });
}

function retainResult(history: ReturnType<typeof addHistory>, f: ReturnType<typeof vendorReadbackFixture>, evidence: 'paired' | 'omit pair' | 'operator observation') {
    const dir = resolve(f.store.dataRoot, 'sessions', history.worker.id);
    mkdirSync(dir, { recursive: true });
    const result = { reply: history.reply.body, receipts: history.reply.receipts };
    const saved = JSON.stringify({ session: history.worker.sessionId, provider: 'codex', result });
    const terminal = { type: 'event_msg', payload: { type: 'task_complete', last_agent_message: JSON.stringify(result) } };
    const pair = (id: string) => [
        { type: 'response_item', payload: { type: 'custom_tool_call', call_id: id, name: 'exec' } },
        { type: 'event_msg', payload: { type: 'item_completed', item: { type: 'CommandExecution', status: 'failed', exit_code: 28 } } },
        { type: 'response_item', payload: { type: 'custom_tool_call_output', call_id: id, output: 'Terminal curl timeout' } },
    ];
    const rows = [
        { type: 'session_meta', payload: { id: history.worker.sessionId, model_provider: 'openai' } },
        { type: 'event_msg', payload: { type: 'task_started' } }, ...pair('paired-first'),
        ...(evidence === 'omit pair' ? [] : pair('paired-second')), terminal,
    ];
    const retained = rows.map(row => JSON.stringify(row)).join('\n') + '\n';
    const nativeDir = resolve(f.nativeRoot, '2026/11/01');
    writeFileSync(resolve(nativeDir, `rollout-${history.worker.sessionId}.jsonl`), retained);
    writeFileSync(resolve(dir, 'result.json'), saved);
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: history.worker.id,
        session: history.worker.sessionId, provider: 'codex', resultSha256: sha256(saved) }));
    writeFileSync(resolve(dir, 'lookups.jsonl'), JSON.stringify({ outcome: 'served', assignment: history.worker.id }) + '\n');
    if (evidence === 'operator observation') writeFileSync(resolve(dir, 'operator-observation.json'), JSON.stringify({
        nativeSha256: sha256(retained), transport: 'read-only', worker: history.worker.id,
    }));
}

test.each(['paired', 'omit pair', 'operator observation'] as const)('two answered histories with %s evidence stay held with the persisted Harper reason', async evidence => {
    const { f, run, first, second } = fixture();
    const saved = structuredClone([first.reply, second.reply]);
    retainResult(first, f, 'paired');
    retainResult(second, f, evidence);
    await attempt(f);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'harper-proof', error: run.error });
    expect(f.currentRun().vendorReadback).toBeUndefined();
    expect(f.execute).not.toHaveBeenCalled();

    f.reopen();
    expect(f.currentRun().vendorReadbackRefusal).toBe('harper-proof');
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)).toMatchObject({ status: 'open', detail: harperDetail });
    for (const reply of saved) expect(f.store.state.messages.find(row => row.id === reply.id)).toEqual(reply);
    expect(f.store.state.workLog?.find(row => row.id === f.vendor.worker.id)?.status).toBe('failed');
});

test.each(['Read local inventory', 'Attempt required read-only Office GETs', 'attempt-session-coverage-and-knowledge-read'])(
    'a failed receipt labeled "%s" keeps the Harper proof refusal', async action => {
        const { f, first } = fixture();
        first.reply.receipts[0].action = action;
        await attempt(f);
        expect(f.currentRun().vendorReadbackRefusal).toBe('harper-proof');
        expect(f.execute).not.toHaveBeenCalled();
    },
);

test('a failed update against the same loopback target keeps the ordinary ownership refusal after reload', async () => {
    const { f, run, second } = fixture();
    const [read] = second.reply.receipts;
    second.reply.receipts.push({ ...read, id: 'failed-update', action: 'Update local inventory' });
    const receipts = structuredClone(second.reply.receipts);

    await attempt(f);
    f.reopen();
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'ownership' });
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)?.status).toBe('open');
    expect(f.store.state.messages.find(row => row.id === second.reply.id)?.receipts).toEqual(receipts);
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['sending', 'verifying'] as const)('a %s Slack delivery for a verified sibling reply takes precedence over the Harper proof refusal', async status => {
    const { f, run, second } = fixture();
    second.reply.receipts[0].verified = true;
    f.store.state.slackDeliveries = [{
        id: 'fixture-slack', requestId: second.reply.id, targetType: 'channel', targetId: '', targetName: '', workspaceId: '', text: '',
        status, channelId: '', messageTs: '', permalink: '', sessionId: '', createdAt: when(25), updatedAt: when(25), error: '',
    }];

    await attempt(f);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'ownership' });
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)?.status).toBe('open');
    expect(f.execute).not.toHaveBeenCalled();

    f.store.finishClaim(f.store.activeClaims()[0].id, 'completed');
    f.store.state.slackDeliveries[0].status = 'confirmed';
    await attempt(f);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'harper-proof' });
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)).toMatchObject({ status: 'open', detail: harperDetail });
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['queued', 'working'] as const)('a %s Slack investigation still owns the sibling reply after delivery confirmation', async status => {
    const { f, run, second } = fixture();
    second.reply.receipts[0].verified = true;
    const history = structuredClone(f.store.state.messages);
    const delivery: SlackDelivery = {
        id: 'fixture-slack', requestId: second.reply.id, targetType: 'channel', targetId: '', targetName: '', workspaceId: '', text: '',
        status: 'uncertain', channelId: '', messageTs: '', permalink: '', sessionId: '', createdAt: when(25), updatedAt: when(25), error: '',
    };
    const investigation: ITInvestigation = {
        id: 'fixture-slack-diagnosis', status, createdAt: when(26), updatedAt: when(26), attempts: 0, nextAt: '', lastError: '',
        source: { kind: 'slack', id: delivery.id, requestId: delivery.requestId, ticket: '', failureKind: 'unconfirmed-delivery', workerIds: [] },
    };
    f.store.state.slackDeliveries = [delivery];
    f.store.state.it!.investigations!.push(investigation);
    delivery.status = 'confirmed';

    for (const [investigationStatus, refusal] of [[status, 'ownership'], ['resolved', 'harper-proof']] as const) {
        investigation.status = investigationStatus;
        await attempt(f);
        expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: refusal, error: f.error });
        expect(f.currentRun().vendorReadback).toBeUndefined();
        expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)?.status).toBe('open');
        for (const message of history) expect(f.store.state.messages.find(row => row.id === message.id)).toEqual(message);
        expect(f.execute).not.toHaveBeenCalled();
        f.store.finishClaim(f.store.activeClaims()[0].id, 'completed');
    }
});

test.each(['uncertain receipt', 'unrelated receipt', 'different action', 'different session', 'missing source worker',
    'conflicting source worker', 'competing diagnosis', 'reply Slack', 'unsettled effect', 'replaced claim'] as const)('%s keeps the ordinary ownership refusal', async change => {
    const { f, run, source, second } = fixture();
    const [read] = second.reply.receipts;
    if (change === 'uncertain receipt') second.reply.receipts.push({ ...read, id: 'uncertain', uncertain: true });
    if (change === 'unrelated receipt') second.reply.receipts.push({ ...read, id: 'elsewhere', target: 'https://example.test/fixture' });
    if (change === 'different action') second.reply.actionId = 'unrelated-action';
    if (change === 'different session') second.reply.sessionId = 'an-unrelated-session';
    if (change === 'missing source worker' || change === 'conflicting source worker') {
        if (source.source.kind !== 'worker') throw new Error('Expected a synthetic worker source');
        source.source.id = 'missing-original';
        source.source.workerIds = [source.source.id];
        if (change === 'conflicting source worker') f.store.state.workLog!.push({ ...f.vendor.worker, id: source.source.id, requestId: 'different-request' });
    }
    if (change === 'competing diagnosis') f.store.state.it!.investigations!.push({ ...source, id: 'other-diagnosis', status: 'queued',
        source: { kind: 'worker', id: second.worker.id, requestId: 'distinct-request', ticket: '', failureKind: 'worker-exit', workerIds: [second.worker.id] } });
    if (change === 'reply Slack') f.store.state.slackDeliveries = [{
        id: 'fixture-slack', requestId: second.reply.id, targetType: 'channel', targetId: '', targetName: '', workspaceId: '', text: '',
        status: 'uncertain', channelId: '', messageTs: '', permalink: '', sessionId: '', createdAt: when(25), updatedAt: when(25), error: '',
    }];
    if (change === 'unsettled effect') f.store.putEffect({
        id: 'pending-history-effect', work: { projectId: f.store.project.id, kind: 'conversation', id: second.reply.id },
        attemptId: second.worker.id, operation: 'fixture-effect', target: 'fixture-provider', authorization: 'fixture',
        expectedState: null, payload: null, status: 'uncertain', createdAt: when(22), dispatchedAt: when(22),
        verifiedAt: '', receipt: null, error: '', elapsedMs: null,
    });
    await attempt(f, change === 'replaced claim');
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'ownership' });
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)?.status).toBe('open');
    expect(f.execute).not.toHaveBeenCalled();
});
