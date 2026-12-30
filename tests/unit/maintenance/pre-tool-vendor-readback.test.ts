import { queueConversationReadback } from '../../../server/conversations/conversation-recovery';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { harperFolder, runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { maintenanceBlockedId } from '../../../server/knowledge/maintenance-triggers';
import { recordTrigger } from '../../../server/knowledge/record-trigger';
import { learningDigest } from '../../../server/knowledge/learning-events';
import { freezeLearningPacket } from '../../../server/knowledge/learning-packet';
import { retrospectiveFacts } from '../../../server/knowledge/retrospective-facts';
import { maintenanceSubject } from '../../../server/knowledge/maintenance-subject';
import { afterEach, expect, test, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { resolve } from 'node:path';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { Conversations } from '../../../server/conversations/conversations';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { investigationEvidence } from '../../../server/it/investigations/evidence';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import * as ordinaryReadback from '../../../server/maintenance/maintenance-readback';
import { reconcilePreToolVendorReview } from '../../../server/maintenance/pre-tool-vendor-readback';
import { requiresVendorReadback, vendorReadbackAction } from '../../../server/maintenance/vendor-readback-action';
import { type ITInvestigation } from '../../../src/contracts/it-investigations';
import { VENDOR_READBACK_DONE, VENDOR_READBACK_PENDING, VENDOR_REJECTION_DIAGNOSTIC, vendorRejectionWorker } from '../../../src/contracts/vendor-review-readback';
import { conversationRecheck } from '../../../src/conversations/recheck';
import { GitHubPanel } from '../../../src/work/GitHubPanel';
import type { MaintenanceRun, OfficeSnapshot } from '../../../src/shared';
import { fingerprint } from '../../../server/incidents/fingerprint';
import { normalizeCause } from '../../../server/incidents/normalize-cause';
import { stoppedWork } from '../../../server/incidents/sources/stopped-work';
import { artifact } from '../../../server/store/readback-evidence';
import * as process from '../../../server/workers/process';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import type { Engine } from '../../../server/scheduling/engine';
import { observe } from '../incidents/incident-fixture';
import { vendorReadbackFixture, when } from './vendor-readback-fixture';

const fixtures: ReturnType<typeof vendorReadbackFixture>[] = [];
afterEach(() => { vi.restoreAllMocks(); for (const fixture of fixtures.splice(0)) fixture.close(); });

function fixture() {
    const f = vendorReadbackFixture();
    fixtures.push(f);
    vi.spyOn(process, 'processGroupAlive').mockReturnValue(false);
    return f;
}

function update(f: ReturnType<typeof fixture>, message = f.request()) {
    return f.owned(message, () => reconcilePreToolVendorReview(f.store, f.currentRun(), message, f.execute as typeof process.command, f.nativeRoot));
}

function maintenanceDrawer(state: OfficeSnapshot, latest: MaintenanceRun, outbox = state.outbox) {
    return renderToStaticMarkup(createElement(GitHubPanel, {
        snapshot: { ...state, coordination: undefined, outbox, maintenance: { ...state.maintenance!, runs: [latest] } },
        act: () => {}, busy: false,
    }));
}

test('the normal Morgan conversation settles both earlier comments once across restart and retains the original failure and checkpoint', async () => {
    const f = fixture(), initial = structuredClone(f.currentRun()), raw = f.originalError();
    const originalCheckpoint = structuredClone(f.store.state.coordination!.checkpoints[0]);
    const agents = { active: new Map(), followup: vi.fn(), run: vi.fn() };
    function client() {
        const maintenance = new GitHubMaintenance(f.store, agents as never, f.execute as typeof process.command);
        vi.spyOn(maintenance, 'reconcileVendorMessage').mockImplementation((run, message) =>
            reconcilePreToolVendorReview(f.store, run, message, f.execute as typeof process.command, f.nativeRoot));
        const engine = { agents, ctoAgents: { active: new Set() }, busy: false, maintenance } as unknown as Engine;
        return new Conversations(f.store, engine, f.store.dataRoot);
    }
    const first = client();
    expect(() => first.enqueue({ id: crypto.randomUUID(), role: 'lead', body: 'Check this maintenance run',
        actionId: 'maintenance:' + f.currentRun().id })).toThrow('Ask Morgan to check this from the original maintenance item.');
    expect(f.execute).not.toHaveBeenCalled();
    const message = f.request('queued');
    await f.owned(message, () => first.pump(message.id));
    expect(f.execute.mock.calls.map(([bin, args]) => [bin, ...(bin === 'gh' ? args.slice(3) : [])])).toEqual([
        ['python3'], ['gh', '--method', 'GET', 'repos/Synthetic/Example/issues/comments/200'],
        ['gh', '--method', 'GET', 'repos/Synthetic/Example/issues/comments/201'],
    ]);
    expect(f.currentRun()).toMatchObject({ status: 'reconciled', stage: initial.stage, error: initial.error, steps: initial.steps,
        vendorReadback: { originalStatus: 'blocked', checkpointId: initial.checkpointId, requestId: message.id, actionId: message.actionId } });
    expect(f.store.state.coordination!.checkpoints[0]).toEqual(originalCheckpoint);
    expect(f.store.state.workLog?.find(row => row.id === f.vendor.worker.id)?.status).toBe('failed');
    expect(f.originalError()).toBe(raw);
    f.reopen();
    const retry = client();
    const original = retry.enqueue({ id: message.id, role: 'pm', body: message.body, recheck: true, actionId: message.actionId });
    await retry.pump(original.id);
    expect(f.execute).toHaveBeenCalledTimes(3);
    expect(agents.run).not.toHaveBeenCalled();
    expect(agents.followup).not.toHaveBeenCalled();
    expect(currentOutbox(f.store).find(action => action.id === message.actionId)).toMatchObject({ status: 'resolved', detail: VENDOR_READBACK_DONE });
    expect(f.store.state.messages.filter(row => row.requestId === message.id && row.id !== message.id)).toMatchObject([{ body: VENDOR_READBACK_DONE }]);
    const drawer = maintenanceDrawer(f.store.state, f.currentRun(), []);
    expect(drawer).toContain(VENDOR_READBACK_DONE);
    expect(drawer).not.toContain('reconciled');
});

test.each(['no terminal error', 'contradictory result', 'absent process proof', 'prior effect changed', 'prior effect missing', 'incomplete transcript', 'active IT diagnosis', 'replaced claim', 'in-flight artifact changed'] as const)('%s stays open with a bounded reason', async change => {
    const f = fixture(), original = structuredClone(f.currentRun());
    if (change === 'no terminal error') f.putVendor({ error: null });
    if (change === 'contradictory result') f.vendor.put('result.json', {});
    if (change === 'absent process proof') vi.mocked(process.processGroupAlive).mockReturnValue(true);
    if (change === 'incomplete transcript') writeFileSync(f.followUp.nativePath, readFileSync(f.followUp.nativePath, 'utf8').trim());
    if (change === 'active IT diagnosis') f.store.state.it = { status: 'monitoring', checkedAt: '', nextCheckAt: '', reports: [], recoveries: {}, services: [], investigations: [diagnosis(f)] };
    if (change === 'prior effect changed' || change === 'prior effect missing') {
        f.execute.mockImplementationOnce(async () => JSON.stringify(f.rows.map(({ issue, body, target }) => ({ issue, body, target }))))
            .mockImplementationOnce(async () => change === 'prior effect changed' ? JSON.stringify({ ...f.rows[0].comment, updated_at: when(15) }) : '{}');
    }
    const message = f.request();
    if (change === 'replaced claim' || change === 'in-flight artifact changed') {
        f.execute.mockImplementationOnce(async () => {
            if (change === 'replaced claim') f.store.finishClaim(f.store.activeClaims()[0].id, 'interrupted');
            else f.vendor.put('error.json', { error: 'Private altered data' });
            return JSON.stringify(f.rows.map(({ issue, body, target }) => ({ issue, body, target })));
        });
    }
    await update(f, message);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', error: original.error, steps: original.steps });
    expect(f.currentRun().vendorReadback).toBeUndefined();
    expect(f.currentRun().vendorReadbackRefusal).toBeTruthy();
    const action = currentOutbox(f.store).find(action => action.id === message.actionId);
    expect(action?.status).toBe('open');
    expect(action?.detail).not.toContain(f.error);
    expect(action?.detail).not.toContain('Private altered data');
    if (['no terminal error', 'contradictory result', 'absent process proof', 'incomplete transcript', 'active IT diagnosis'].includes(change)) expect(f.execute).not.toHaveBeenCalled();
    else expect(f.execute.mock.calls.length).toBeLessThan(3);
});

function diagnosis(f: ReturnType<typeof fixture>): ITInvestigation {
    return { id: 'it-vendor', source: { kind: 'worker', id: f.vendor.worker.id, requestId: f.currentRun().id, ticket: '', failureKind: 'worker-exit',
        workerIds: [f.vendor.worker.id] }, status: 'queued', createdAt: when(20), updatedAt: when(25), attempts: 0, nextAt: '', lastError: '' };
}

test('Ellis receives bounded typed evidence from both sources while the saved diagnostic remains intact', () => {
    const f = fixture();
    const raw = f.originalError();
    const packet = investigationEvidence(f.store, diagnosis(f));
    expect(packet.evidence).toEqual(expect.arrayContaining([
        expect.objectContaining({ ref: 'worker:worker-vendor-review', facts: expect.objectContaining({ failure: expect.objectContaining({ detail: VENDOR_REJECTION_DIAGNOSTIC, dispatched: true }) }) }),
        expect.objectContaining({ ref: 'artifact:worker-vendor-review/error.json', facts: expect.objectContaining({ error: VENDOR_REJECTION_DIAGNOSTIC, sha256: expect.stringMatching(/^[a-f0-9]{64}$/) }) }),
    ]));
    expect(JSON.stringify(packet)).not.toContain('syntheticField');
    expect(f.originalError()).toBe(raw);
    expect(f.store.state.workLog?.[1].failure?.detail).toBe(f.error);
});

test('the original run cannot enter the ordinary model read-back and its interrupted conversation stays with the primary action', async () => {
    const f = fixture(), agents = { run: vi.fn() }, run = f.currentRun(), message = f.request('interrupted');
    const maintenance = new GitHubMaintenance(f.store, agents as never, f.execute as typeof process.command);
    await expect(maintenance.reconcile(run.id)).rejects.toThrow('original Morgan outbox action');
    expect(agents.run).not.toHaveBeenCalled();
    expect(vendorReadbackAction(f.store.state, `checkpoint:${run.checkpointId}`)?.id).toBe(run.id);
    expect(vendorReadbackAction(f.store.state, `message:${message.id}`)?.id).toBe(run.id);
    expect(currentOutbox(f.store).find(row => row.id === `message:${message.id}` && row.status === 'open')).toBeUndefined();
    message.receipts = [{ id: 'uncertain', action: 'independent action', target: 'fixture', detail: 'Independent receipt', uncertain: true, verified: false }];
    expect(currentOutbox(f.store).find(row => row.id === `message:${message.id}`)?.status).toBe('open');
    expect(f.execute).not.toHaveBeenCalled();
});

test('a changed direct wrapper or an extra nested command cannot become a verified follow-up', async () => {
    const f = fixture();
    const rows = readFileSync(f.followUp.nativePath, 'utf8').split('\n');
    const index = rows.findIndex(row => row.includes('custom_tool_call'));
    const command = JSON.parse(rows[index]);
    command.payload.input += '\ntext(await tools.exec_command({cmd:"synthetic extra", max_output_tokens:1}));';
    rows[index] = JSON.stringify(command);
    writeFileSync(f.followUp.nativePath, rows.join('\n'));
    await update(f);
    expect(f.currentRun().vendorReadbackRefusal).toBe('follow-up-proof');
    expect(f.execute).not.toHaveBeenCalled();
});

test('an independent checkpoint reason or Slack write remains visible alongside the scoped run', () => {
    const f = fixture(), message = f.request('interrupted');
    const checkpoint = f.store.state.coordination!.checkpoints[0];
    checkpoint.detail = 'Independent checkpoint dependency';
    f.store.state.slackDeliveries = [{ id: 'independent-slack', requestId: message.id, status: 'uncertain', error: 'Slack evidence missing', targetName: 'Fixture' }] as typeof f.store.state.slackDeliveries;
    const actions = currentOutbox(f.store);
    expect(actions.find(row => row.id === `checkpoint:${checkpoint.id}`)).toMatchObject({ status: 'open', detail: checkpoint.detail });
    expect(actions.find(row => row.id === `message:${message.id}`)).toMatchObject({ status: 'open', title: 'Slack hasn’t confirmed the message' });
});

test.each(['retained', 'missing', 'conflicting'] as const)('a saved investigation-backed Harper handoff with a %s worker cannot dispatch', async retained => {
    const f = fixture(), run = f.currentRun(), entry = diagnosis(f);
    f.store.state.it = { status: 'monitoring', checkedAt: '', nextCheckAt: '', reports: [], recoveries: {}, services: [], investigations: [entry] };
    expect(f.store.state.knowledge).toBeDefined();
    f.store.state.knowledge!.followups = [{
        id: 'investigation:it-vendor', source: { kind: 'investigation', id: entry.id },
        handoffId: 'saved-handoff', key: '', fingerprint: 'fixture', owner: 'Morgan', nextAction: 'Original history',
        evidence: [], disposition: 'needs-input', createdAt: when(20), updatedAt: when(20), history: [],
    }];
    const message = f.request('queued');
    Object.assign(message, { id: 'saved-handoff', requestId: 'saved-handoff', from: 'knowledge', actionId: 'harper:investigation:it-vendor' });
    const agents = { active: new Set(), followup: vi.fn(), run: vi.fn() };
    const engine = { agents, ctoAgents: { active: new Set() }, busy: false } as unknown as Engine;
    const client = new Conversations(f.store, engine, f.store.dataRoot);
    if (retained === 'missing') f.store.state.workLog = [f.followUp.worker];
    if (retained === 'conflicting') f.store.state.workLog = [f.followUp.worker, { ...f.vendor.worker, requestId: 'foreign-request' }];
    expect(vendorReadbackAction(f.store.state, message.actionId, message.id)?.id).toBe(run.id);
    expect(vendorReadbackAction(f.store.state, message.actionId, 'different-handoff')).toBeUndefined();
    entry.source.id = f.followUp.worker.id;
    entry.source.workerIds.push(f.followUp.worker.id);
    expect(vendorReadbackAction(f.store.state, message.actionId, message.id)).toBeUndefined();
    entry.source.id = f.vendor.worker.id;
    await f.owned(message, () => client.pump(message.id));
    expect(message.status).toBe('answered');
    expect(f.execute).not.toHaveBeenCalled();
    expect(agents.followup).not.toHaveBeenCalled();
    expect(agents.run).not.toHaveBeenCalled();
    expect(f.store.state.it.investigations?.[0]).toEqual(entry);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', error: f.error });
});

test.each(['receipt before reads', 'receipt during read', 'stopping worker'] as const)('a related %s keeps the run open under its original action', async kind => {
    const f = fixture();
    const old = f.request('interrupted');
    const uncertain = () => {
        f.store.state.messages.push({
            ...old, id: 'older-reply', from: 'pm', status: 'answered',
            receipts: [{ id: 'independent-old-receipt', action: 'independent-old-action', target: 'fixture',
                detail: 'Synthetic effect is unconfirmed', verified: false, uncertain: true }],
        });
    };
    if (kind === 'receipt before reads') uncertain();
    if (kind === 'receipt during read') {
        const parser = f.rows.map(({ issue, body, target }) => ({ issue, body, target }));
        f.execute.mockResolvedValueOnce(JSON.stringify(parser)).mockImplementationOnce(async () => {
            uncertain();
            return JSON.stringify(f.rows[0].comment);
        });
    }
    if (kind === 'stopping worker') f.store.state.workLog!.push({
        ...f.vendor.worker, id: 'stopping-reader', sessionId: 'stopping-reader', stage: 'maintenance-readback',
        requestId: old.id, claimId: undefined, status: 'stopping',
    });
    await update(f);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'ownership' });
    expect(f.execute).toHaveBeenCalledTimes(kind === 'receipt during read' ? 2 : 0);
});

test.each([
    ['run', 'running', false], ['run', 'stopping', false],
    ['checkpoint', 'running', false], ['checkpoint', 'stopping', false],
    ['run', 'running', true], ['run', 'stopping', true],
] as const)('a %s-keyed %s worker blocks settlement (appears during first read: %s)', async (key, status, duringRead) => {
    const f = fixture(), run = f.currentRun(), message = f.request();
    const addReader = () => {
        f.store.state.workLog!.push({
            ...f.vendor.worker, id: 'competing-reader', sessionId: 'competing-reader', stage: 'maintenance-readback',
            requestId: key === 'run' ? run.id : run.checkpointId!, claimId: undefined, endedAt: '', status,
        });
    };
    if (duringRead) {
        const parser = f.rows.map(({ issue, body, target }) => ({ issue, body, target }));
        f.execute.mockResolvedValueOnce(JSON.stringify(parser)).mockImplementationOnce(async () => {
            addReader();
            return JSON.stringify(f.rows[0].comment);
        });
    } else addReader();
    await update(f, message);
    expect(f.execute).toHaveBeenCalledTimes(duringRead ? 2 : 0);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'ownership' });
    expect(f.currentRun().vendorReadback).toBeUndefined();
    expect(currentOutbox(f.store).find(row => row.id === message.actionId)?.status).toBe('open');
});

test.each([
    ['run', 'running'], ['run', 'stopping'], ['checkpoint', 'running'], ['checkpoint', 'stopping'],
] as const)('an unclaimed %s-keyed %s worker blocks vendor check admission and dispatch', async (key, status) => {
    const f = fixture(), { store } = f, run = f.currentRun();
    const agents = { active: new Map(), followup: vi.fn(), run: vi.fn() };
    const maintenance = new GitHubMaintenance(store, agents as never, f.execute as typeof process.command);
    const reconcile = vi.spyOn(maintenance, 'reconcileVendorMessage');
    const engine = { agents, ctoAgents: { active: new Set() }, busy: false, maintenance } as unknown as Engine;
    const chat = new Conversations(store, engine, store.dataRoot);
    const topic = { role: 'pm' as const, ticket: '', actionId: `maintenance:${run.id}` };
    const offer = () => conversationRecheck({ ...store.state, outbox: currentOutbox(store) }, topic);
    const input = { ...topic, id: crypto.randomUUID(), recheck: true, body: 'Verify', recheckRevision: offer()!.revision };
    const reader = { ...f.vendor.worker, id: 'competing-reader', requestId: key === 'run' ? run.id : run.checkpointId!,
        stage: 'maintenance-readback', claimId: undefined, endedAt: '', status } as const;
    const workLog = store.state.workLog!;
    workLog.push(reader);
    expect(offer()).toBeUndefined();
    expect(() => chat.enqueue(input)).toThrow('No check is available');
    workLog.pop();
    expect(offer()?.revision).toBe(input.recheckRevision);
    const message = chat.enqueue(input);
    workLog.push(reader);
    await f.owned(message, () => chat.pump(message.id));
    expect(reconcile).not.toHaveBeenCalled();
    expect(f.execute).not.toHaveBeenCalled();
    expect(agents.followup).not.toHaveBeenCalled();
    workLog.pop();
    expect(offer()?.kind).toBe('maintenance');
});

test.each(['cto', 'it', 'knowledge'] as const)('the %s pump processes its exact ordinary claim even with a scoped alias at the head of the array', async role => {
    const f = fixture(), run = f.currentRun(), alias = f.request('queued'), ordinary = f.request('queued');
    alias.to = ordinary.to = role;
    ordinary.actionId = '';
    ordinary.recheck = false;
    ordinary.createdAt = when(28);
    const followup = vi.fn(async () => ({ reply: 'ordinary response', notifyRoles: [], receipts: [], slackRequests: [], goalChanges: [], notes: [] }));
    const agents = { active: new Set(), followup };
    const engine = { busy: false, ctoAgents: agents, knowledgeAgents: agents, itAgents: agents } as unknown as Engine;
    const conversations = new Conversations(f.store, engine, f.store.dataRoot);
    const entry = { store: f.store, engine, conversations };
    const ordinaryWork = scheduledWork(entry, new Map(), new Date(when(31)), role).find(item => item.work.id === ordinary.id)!;
    await ordinaryWork.execute();
    expect(followup.mock.calls).toEqual([[role, ordinary]]);
    expect(ordinary.status).toBe('answered');
    expect(alias.status).toBe('queued');
    const aliasWork = scheduledWork(entry, new Map(), new Date(when(31)), role).find(item => item.work.id === alias.id)!;
    await aliasWork.execute();
    expect(alias.status).toBe('answered');
    expect(followup).toHaveBeenCalledTimes(1);
    expect(f.currentRun()).toMatchObject({ id: run.id, status: 'blocked' });
});

test.each(['blocked result', 'clipped typed failure'] as const)('ordinary read-back retries against the original %s', async kind => {
    const f = fixture(), worker = f.vendor.worker, run = f.currentRun();
    const failure = 'Ordinary vendor stop '.repeat(80).trim();
    run.error = `Error: ${failure}`;
    const result = { ...run.steps[0].result, outcome: 'blocked' as const, receipts: [], blocker: f.error };
    let lastMessage = null;
    if (kind === 'blocked result') {
        worker.status = 'blocked';
        worker.executionStatus = 'completed';
        delete worker.failure;
        unlinkSync(resolve(f.vendor.dir, 'error.json'));
        const original = { ...result, blocker: failure };
        run.steps.push({ role: 'pm', stage: 'vendor-review', result: original, at: when(17) });
        run.endedAt = when(17);
        f.vendor.put('result.json', { session: worker.sessionId, provider: 'codex', result: original });
        f.vendor.put('execution-completion.json', { workerId: worker.id, session: worker.sessionId, provider: 'codex',
            resultSha256: artifact(f.store, resolve(f.vendor.dir, 'result.json')).sha256 });
        lastMessage = JSON.stringify(original);
    } else {
        worker.failure = { category: 'other', dispatched: true, detail: failure.slice(0, 1000) };
        f.vendor.put('error.json', { session: worker.sessionId, provider: 'codex', error: run.error, at: when(15) });
    }
    f.vendor.native([
        { type: 'response_item', timestamp: when(12), payload: { type: 'function_call', name: 'synthetic-read', call_id: 'read', arguments: '{}' } },
        { type: 'response_item', timestamp: when(13), payload: { type: 'function_call_output', call_id: 'read', output: '{}' } },
    ], { last_agent_message: lastMessage });
    const prepare = ordinaryReadback.prepareMaintenanceReadback;
    vi.spyOn(ordinaryReadback, 'prepareMaintenanceReadback').mockImplementation((store, original) =>
        prepare(store, original, { codex: f.nativeRoot, claude: resolve(f.nativeRoot, 'unused') }));
    const agents = { run: vi.fn(async () => result) };
    const reconcile = () => f.owned(f.request(), () =>
        new GitHubMaintenance(f.store, agents as never, f.execute as typeof process.command).reconcile(run.id));
    expect(requiresVendorReadback(f.store.state, run)).toBe(false);
    await reconcile();
    expect(f.currentRun()).toMatchObject({ status: 'blocked', error: f.error });
    f.reopen();
    await reconcile();
    expect(agents.run).toHaveBeenCalledTimes(2);
    expect(f.currentRun().steps.slice(-2).map(step => step.stage)).toEqual(['maintenance-readback', 'maintenance-readback']);
    expect(vendorRejectionWorker(f.store.state, f.store.project, f.store.state.workLog![1])).toBeUndefined();

    f.store.state.workLog![1].sessionId = 'different-session';
    expect(requiresVendorReadback(f.store.state, f.currentRun())).toBe(true);
    await expect(reconcile()).rejects.toThrow('original Morgan outbox action');
    expect(agents.run).toHaveBeenCalledTimes(2);
    expect(f.execute).not.toHaveBeenCalled();
});

test('the server keeps Morgan’s original recheck available when the worker evidence is missing', async () => {
    const f = fixture(), run = f.currentRun();
    f.store.state.workLog = [];
    const action = currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)!;
    expect(action).toMatchObject({ status: 'open', maintenanceReadback: 'original-vendor', role: 'pm' });
    const client = new Conversations(f.store, {} as Engine, f.store.dataRoot);
    const message = client.enqueue({ id: 'a9af8662-8cec-4a0b-bccb-0060c03fc2a3', role: 'pm', body: 'Verify', actionId: action.id, recheck: true });
    message.status = 'working';
    await update(f, message);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'vendor-proof' });
    const stopped = f.currentRun();
    const drawer = (latest = stopped) => maintenanceDrawer(f.store.state, latest, [action]);
    const original = drawer();
    expect(original).toContain('The original vendor review’s rejection or termination evidence could not be verified.');
    expect(original).not.toMatch(/missing source evidence|second consecutive|Invalid schema/);
    const ordinary = { ...stopped, id: 'ordinary-review', vendorReadbackRefusal: undefined };
    expect(drawer(ordinary)).toContain('The vendor review stopped before it finished.');
    expect(drawer({ ...ordinary, error: 'Error: The source coverage is incomplete.' })).toContain('Morgan checks the missing source evidence.');

    const check: MaintenanceRun['steps'][number] = {
        role: 'pm', stage: 'maintenance-readback', at: when(17),
        result: { outcome: 'passed', summary: 'Original effects accounted for.', ledger: '', blocker: '', receipts: [], candidates: [] },
    };
    const checked: MaintenanceRun = { ...ordinary, status: 'reconciled', error: 'Saved diagnostic.', steps: [check] };
    const saved = structuredClone(checked);
    const checkedDrawer = drawer(checked);
    expect(checkedDrawer).toContain('Original changes checked · maintenance unfinished');
    expect(checkedDrawer).toContain('Original maintenance check');
    expect(checkedDrawer).toContain('The original changes were verified.');
    expect(checkedDrawer).toContain('Saved diagnostic.');
    expect(checkedDrawer).not.toMatch(/reconciled|maintenance-readback|Original effects accounted for/);
    expect(checked).toEqual(saved);

    const retirement = { kind: 'incomplete-history', at: when(18), requestId: 'retire', recordSha256: '', reason: 'Incomplete' } as const;
    expect(drawer({ ...checked, retirement })).toContain('Retired as incomplete history');
    const completed = drawer({
        ...checked, status: 'completed', retirement,
        nativeCompletion: { completedAt: when(18), verifiedAt: when(19), historicalEvidence: 'incomplete' },
        steps: [...checked.steps, { ...check, stage: 'checkpoint-completion-readback' }],
    });
    expect(completed).toContain('Completed · historical evidence incomplete');
    expect(completed).toContain('Maintenance completion check');
    expect(completed).not.toMatch(/Retired as incomplete history|checkpoint-completion-readback/);
    expect(f.execute).not.toHaveBeenCalled();
});

test('Harper’s scoped frozen retry omits a clipped original reason and preserves the stored packet', async () => {
    const f = fixture(), run = f.currentRun(), knowledge = f.store.state.knowledge!, id = maintenanceBlockedId(run);
    knowledge.enabled = true;
    const suffix = 'This part of the saved diagnostic extends beyond old display limits. '.repeat(30);
    run.error = f.error.replace('syntheticField', 'SYNTHETIC_PRIVATE_DIAGNOSTIC') + ' ' + suffix;
    const clipped = `${run.error.slice(0, 500)}…`;
    recordTrigger(f.store, { id, jobId: run.id, key: 'Synthetic maintenance', subject: 'maintenance', trigger: 'blocked',
        event: { stage: run.stage, head: '', steps: run.steps.length, reason: clipped } });
    const pending = knowledge.pending.find(row => row.id === id)!;
    const folder = harperFolder(f.store, learningDigest(id));
    freezeLearningPacket(f.store, pending, folder, () => retrospectiveFacts(f.store, maintenanceSubject(f.store, run), pending));
    const path = resolve(folder, 'facts.json'), before = readFileSync(path, 'utf8'), digest = pending.packetDigest;
    expect(JSON.parse(before)).toMatchObject({
        trigger: { event: { reason: clipped } },
        job: { detail: `${run.error.slice(0, 1500)}…` },
        maintenance: { error: `${run.error.slice(0, 1000)}…` },
    });
    const prompts: string[] = [];
    await runRetrospective(f.store, (async (prompt: string) => {
        prompts.push(prompt);
        throw new Error('Synthetic provider interruption');
    }) as KnowledgeRunner, id);
    expect(prompts).toHaveLength(1);
    expect(prompts[0]).not.toContain('SYNTHETIC_PRIVATE_DIAGNOSTIC');
    expect(prompts[0]).toContain(VENDOR_READBACK_PENDING);
    expect(readFileSync(path, 'utf8')).toBe(before);
    expect(pending.event.reason).toBe(clipped);
    expect(pending.packetDigest).toBe(digest);
});

test('the scheduler and incidents bound a missing-worker stop and its exact mirror without changing fingerprints', () => {
    const f = fixture(), run = f.currentRun(), checkpoint = f.store.state.coordination!.checkpoints[0];
    f.store.state.workLog = [];
    run.status = checkpoint.status = 'interrupted';
    const independent = { ...checkpoint, id: 'independent-checkpoint', detail: 'Independent checkpoint stop' };
    f.store.state.coordination!.checkpoints.push(independent);
    const entry = { store: f.store, engine: {} as Engine, conversations: {} as Conversations };
    const now = new Date(when(31)), queue = scheduledWork(entry, new Map(), now);
    const maintenance = queue.find(item => item.work.id === run.id), mirror = queue.find(item => item.work.id === checkpoint.id);
    expect(maintenance?.eligibility).toMatchObject({ state: 'blocked', cause: 'interrupted', reason: VENDOR_READBACK_PENDING });
    expect(mirror?.eligibility).toMatchObject({ state: 'blocked', cause: 'interrupted', reason: VENDOR_READBACK_PENDING });
    const candidates = stoppedWork(observe(f.store, queue, now));
    for (const id of [run.id, checkpoint.id]) {
        const candidate = candidates.find(row => row.subject.id === id)!;
        expect(candidate).toMatchObject({ cause: { kind: 'interrupted', text: normalizeCause(VENDOR_READBACK_PENDING) }, evidence: VENDOR_READBACK_PENDING });
        expect(candidate.originalFingerprint).toBe(fingerprint({ ...candidate.cause, text: normalizeCause(f.error) }, candidate.subject));
    }
    const separate = candidates.find(row => row.subject.id === independent.id)!;
    expect(separate.evidence).toBe(independent.detail);
    expect(separate.originalFingerprint).toBeUndefined();
    expect(JSON.stringify(candidates)).not.toContain('syntheticField');
});

test.each(['id', 'claimId', 'sessionId'] as const)('an original worker %s shared by a foreign request keeps the same scoped action open', async key => {
    const f = fixture(), worker = f.vendor.worker, run = f.currentRun();
    run.error = 'Error: an ordinary provider failure';
    f.store.state.coordination!.checkpoints[0].detail = run.error;
    worker.failure = { category: 'other', dispatched: true, detail: 'an ordinary provider failure' };
    expect(requiresVendorReadback(f.store.state, run)).toBe(false);
    f.store.state.workLog!.push({
        ...worker, id: 'different-worker', claimId: 'different-claim', sessionId: 'different-session',
        requestId: 'foreign-request', [key]: worker[key],
    });
    expect(requiresVendorReadback(f.store.state, run)).toBe(true);
    const agents = { run: vi.fn() };
    await expect(new GitHubMaintenance(f.store, agents as never).reconcile(run.id)).rejects.toThrow('original Morgan outbox action');
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)).toMatchObject({ status: 'open', maintenanceReadback: 'original-vendor' });
    await update(f);
    expect(f.currentRun()).toMatchObject({ status: 'blocked', vendorReadbackRefusal: 'vendor-proof' });
    expect(agents.run).not.toHaveBeenCalled();
    expect(f.execute).not.toHaveBeenCalled();
});

test.each([
    ['blocked', false], ['blocked', true], ['reroute', false], ['reroute', true],
] as const)('an ordinary %s without its worker cannot dispatch from the outbox (recheck=%s)', async (outcome, recheck) => {
    const f = fixture(), run = f.currentRun();
    f.store.state.workLog = [f.followUp.worker];
    const blocker = 'The provider returned HTTP 403 for an ordinary read.';
    run.error = 'Vendor review blocked';
    run.steps.push({ role: 'pm', stage: 'vendor-review', at: when(17), result: {
        ...run.steps[0].result, outcome, blocker, receipts: [],
    } });
    f.store.state.maintenance!.runs.push({ ...structuredClone(run), id: 'previous-ordinary-run',
        requestedAt: new Date(Date.parse(when(0)) - 86400000).toISOString() });
    expect(requiresVendorReadback(f.store.state, run)).toBe(false);
    const action = currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)!;
    expect(action.status).toBe('open');
    expect(action.maintenanceReadback).toBeUndefined();
    const agents = { active: new Set(), followup: vi.fn(), run: vi.fn() };
    const maintenance = new GitHubMaintenance(f.store, agents as never, f.execute as typeof process.command);
    await expect(maintenance.reconcile(run.id)).rejects.toThrow('original vendor review worker is unavailable');
    const engine = { agents, ctoAgents: { active: new Set() }, busy: false, maintenance } as unknown as Engine;
    const client = new Conversations(f.store, engine, f.store.dataRoot);
    const input = { id: 'f0f3834c-b8b3-4d06-99f5-eb53dddb2840', role: 'pm', actionId: action.id,
        body: 'Read back this maintenance run.', recheck };
    if (recheck) expect(() => client.enqueue(input)).toThrow('No check is available');
    const message = client.enqueue({ ...input, recheck: false });
    // A legacy queued recheck still receives the local explanation without dispatch.
    message.recheck = recheck;
    await f.owned(message, () => client.pump(message.id));
    expect(message.status).toBe('answered');
    expect(f.store.state.messages.find(row => row.requestId === message.id && row.id !== message.id)?.body)
        .toContain('original vendor review worker is unavailable');
    expect(currentOutbox(f.store).find(row => row.id === action.id)?.status).toBe('open');
    expect(agents.run).not.toHaveBeenCalled();
    expect(agents.followup).not.toHaveBeenCalled();
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['blocked', 'reroute'] as const)('an ordinary %s without its worker cannot dispatch a fresh or saved handoff or checkpoint reply', async outcome => {
    const f = fixture(), run = f.currentRun(), knowledge = f.store.state.knowledge!;
    knowledge.enabled = true;
    f.store.state.workLog = [f.followUp.worker];
    run.error = 'Vendor review stopped on an ordinary provider error';
    run.steps.push({ role: 'pm', stage: 'vendor-review', at: when(17), result: {
        ...run.steps[0].result, outcome, blocker: 'Ordinary HTTP 403', receipts: [],
    } });
    f.store.state.maintenance!.runs.push({ ...structuredClone(run), id: 'previous-ordinary-run',
        requestedAt: new Date(Date.parse(when(0)) - 86400000).toISOString() });
    const checkpoint = f.store.state.coordination!.checkpoints[0];
    const checkpointAction = `checkpoint:${checkpoint.id}`;
    checkpoint.detail = 'Independent checkpoint stop';
    expect(currentOutbox(f.store).find(row => row.id === checkpointAction)).toMatchObject({ status: 'open', detail: checkpoint.detail });
    run.readbackRetry = { attempts: 1, nextAt: when(60), history: [], exhausted: false };
    const primaryAction = `maintenance:${run.id}`;
    expect(currentOutbox(f.store).filter(row => row.status === 'open').map(row => row.id))
        .toEqual(expect.arrayContaining([checkpointAction, primaryAction]));
    checkpoint.detail = run.error;
    const actions = currentOutbox(f.store).filter(row => row.status === 'open');
    expect(actions.find(row => row.id === primaryAction)).toBeDefined();
    expect(actions.find(row => row.id === checkpointAction)).toBeUndefined();
    const queue = scheduledWork({ store: f.store, engine: {} as Engine, conversations: {} as Conversations }, new Map(), new Date(when(61)));
    expect(queue.some(item => item.work.id === `recovery:${run.id}`)).toBe(false);
    const investigation = { ...diagnosis(f), status: 'blocked' as const };
    f.store.state.it = { status: 'monitoring', checkedAt: '', nextCheckAt: '', reports: [], recoveries: {}, services: [], investigations: [investigation] };
    reconcileBlockerFollowups(f.store);
    expect(f.store.state.messages).toEqual([]);
    const runner = vi.fn();
    expect(scheduledRetrospectives(f.store, runner).find(item => item.work.id === maintenanceBlockedId(run))?.eligibility.state).toBe('runnable');
    const handoff = knowledge.followups?.find(row => row.source.kind === 'maintenance' && row.source.id === run.id)!;
    const investigationHandoff = knowledge.followups?.find(row => row.source.kind === 'investigation' && row.source.id === investigation.id)!;
    expect(handoff).toBeDefined();
    expect(investigationHandoff).toBeDefined();
    const agents = { active: new Set(), followup: vi.fn(), run: vi.fn() };
    const engine = { agents, ctoAgents: { active: new Set() }, busy: false } as unknown as Engine;
    const client = new Conversations(f.store, engine, f.store.dataRoot);
    for (const followup of [handoff, investigationHandoff, undefined]) {
        const message = f.request('queued');
        Object.assign(message, { from: followup ? 'knowledge' : 'human',
            actionId: followup ? `harper:${followup.id}` : `checkpoint:${checkpoint.id}`, recheck: false });
        if (followup) followup.handoffId = message.id;
        if (followup === investigationHandoff) {
            investigation.source.id = f.followUp.worker.id;
            investigation.source.workerIds.push(f.followUp.worker.id);
            expect(vendorReadbackAction(f.store.state, message.actionId, message.id, true)).toBeUndefined();
            investigation.source.id = f.vendor.worker.id;
        }
        if (!followup) {
            checkpoint.detail = 'Independent checkpoint stop';
            expect(vendorReadbackAction(f.store.state, message.actionId, message.id, true)).toBeUndefined();
            checkpoint.detail = run.error;
        }
        await f.owned(message, () => client.pump(message.id));
        expect(message.status).toBe('answered');
        expect(f.store.state.messages.find(row => row.requestId === message.id && row.id !== message.id)?.body)
            .toContain('original vendor review worker is unavailable');
        if (followup) {
            const wrapped = f.request('queued');
            Object.assign(wrapped, { actionId: `message:${message.id}`, recheck: false });
            await f.owned(wrapped, () => client.pump(wrapped.id));
            expect(wrapped.status).toBe('answered');
            expect(f.store.state.messages.find(row => row.requestId === wrapped.id && row.id !== wrapped.id)?.body)
                .toContain('original vendor review worker is unavailable');
        }
    }
    expect(currentOutbox(f.store).find(row => row.id === `maintenance:${run.id}`)?.status).toBe('open');
    expect(() => queueConversationReadback(f.store, f.request('interrupted'))).toThrow('original maintenance action');
    expect(agents.run).not.toHaveBeenCalled();
    expect(agents.followup).not.toHaveBeenCalled();
    expect(f.execute).not.toHaveBeenCalled();
});
