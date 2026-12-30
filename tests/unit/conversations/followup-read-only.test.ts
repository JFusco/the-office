import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { projectById } from '../../../server/office/projects';
import { followupReadOnly } from '../../../server/conversations/followup-read-only';
import type { Role, TeamMessage } from '../../../src/shared';

const stores: Store[] = [], roots: string[] = [];
afterEach(() => { stores.splice(0).forEach(store => store.close()); roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })); vi.restoreAllMocks(); });

function fixture(projectId: string) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-followup-read-only-')); roots.push(root);
    const store = new Store(':memory:', projectById(projectId), root); stores.push(store);
    return store;
}
function message(patch: Partial<TeamMessage> = {}): TeamMessage {
    return { id: 'm1', requestId: 'm1', from: 'human', to: 'pm', ticket: '', actionId: '', body: 'How is delivery going?', status: 'queued', createdAt: '', sessionId: '', error: '', recheck: false, recipients: [], receipts: [], ...patch };
}
const fileIssue = 'Please create a GitHub issue for the flaky login check';

test.each<[string, Role, Partial<TeamMessage>, string, boolean]>([
    ['IT', 'it', { body: fileIssue }, '', true],
    ['Harper', 'knowledge', { body: fileIssue }, '', true],
    ['the CTO', 'cto', { body: fileIssue }, '', true],
    ['a CTO goal-evidence request to Morgan', 'pm', { from: 'cto', body: 'Avery requests evidence' }, '', true],
    ['an IT report to Morgan', 'pm', { from: 'it', body: fileIssue }, '', true],
    ["a human question that does not ask to file", 'pm', {}, '', true],
    ['a human request to file one issue', 'pm', { body: fileIssue }, '', false],
    ['the same request handed to another role', 'developer', { body: fileIssue }, '', true],
    ["the same request under Morgan's hand-off brief", 'pm', { body: fileIssue }, 'brief', true],
    ['the same request on an outbox action', 'pm', { body: fileIssue, actionId: 'message:orig' }, '', true],
])('GitHub: %s runs read-only=%s', (_name, role, patch, brief, expected) => {
    expect(followupReadOnly(fixture('brain'), role, message(patch), brief)).toBe(expected);
});

test("a hand-off Harper bound to a follow-up runs read-only even where Morgan could otherwise write", () => {
    const store = fixture('brain'), handoff = message({ id: 'h1', requestId: 'h1', from: 'knowledge', to: 'pm', body: fileIssue });
    store.state.knowledge = { ...store.state.knowledge!, followups: [{ handoffId: 'h1' } as never] };
    expect(followupReadOnly(store, 'pm', handoff)).toBe(true);
    const jira = fixture('cec'), ticketed = { ...handoff, ticket: 'CEC-1' };
    jira.state.knowledge = { ...jira.state.knowledge!, followups: [{ handoffIds: ['h1'] } as never] };
    expect(followupReadOnly(jira, 'pm', ticketed)).toBe(true);
});

test.each<[string, Role, string, boolean]>([
    ['Morgan on a ticket', 'pm', 'CEC-1', false],
    ['Morgan with no ticket', 'pm', '', true],
    ['another role on a ticket', 'developer', 'CEC-1', true],
    ['IT on a ticket', 'it', 'CEC-1', true],
    ['the CTO on a ticket', 'cto', 'CEC-1', true],
])('Jira/Azure: %s runs read-only=%s', (_name, role, ticket, expected) => {
    const store = fixture('cec');
    expect(store.project.provider).not.toBe('github');
    expect(followupReadOnly(store, role, message({ ticket }))).toBe(expected);
});

const reply = { handoffProject: '', pickupChange: null, reply: 'Read.', notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [], goalReport: null };

test('the worker returns its original read-only decision when a ticketed Harper handoff loses its binding', async () => {
    const store = fixture('cec'), engine = new Engine(store);
    const handoff = message({ id: 'h1', requestId: 'h1', from: 'knowledge', to: 'pm', ticket: 'CEC-1' });
    store.state.messages = [handoff];
    store.state.knowledge = { ...store.state.knowledge!, followups: [{ handoffIds: [handoff.id] } as never] };
    expect(followupReadOnly(store, 'pm', handoff)).toBe(true);
    const run = vi.spyOn(engine.agents, 'run').mockImplementation(async () => {
        store.state.knowledge!.followups = [];
        return reply as never;
    });
    await expect(engine.agents.followup('pm', handoff)).resolves.toMatchObject({ reply: 'Read.', readOnly: true });
    expect(run.mock.calls[0][3]).toMatchObject({ readOnly: true });
    expect(followupReadOnly(store, 'pm', handoff)).toBe(false);
});

test('the worker runs and returns a write-capable GitHub issue request as writable', async () => {
    const store = fixture('brain'), engine = new Engine(store);
    const human = message({ id: 'm2', requestId: 'm2', body: fileIssue });
    store.state.messages = [human];
    const run = vi.spyOn(engine.agents, 'run').mockResolvedValue(reply as never);
    await expect(engine.agents.followup('pm', human)).resolves.toMatchObject({ readOnly: false });
    expect(run.mock.calls[0][3]).toMatchObject({ readOnly: false });
});

test('the saved answer keeps the worker’s read-only decision even for an unconfirmed receipt', async () => {
    const { Conversations } = await import('../../../server/conversations/conversations');
    const store = fixture('brain'), engine = new Engine(store);
    const chat = new Conversations(store, engine, store.dataRoot);
    const receipt = { id: 'query', action: 'read-state', verified: false, uncertain: true, detail: 'Lookup failed', target: 'issue' };
    vi.spyOn(engine.agents, 'followup').mockResolvedValue({ ...reply, receipts: [receipt], readOnly: true } as never);
    const id = crypto.randomUUID();
    chat.enqueue({ id, body: 'How is delivery going?' });
    await chat.pump();
    expect(store.state.messages.find(m => m.requestId === id && m.from === 'pm')).toMatchObject({
        status: 'answered', followupReadOnly: true, receipts: [receipt],
    });
});
