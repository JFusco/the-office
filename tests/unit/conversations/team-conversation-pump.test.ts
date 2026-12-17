import { afterEach, expect, test, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { Conversations } from '../../../server/conversations/conversations';
import { coordination } from '../../../server/scheduling/coordination';
import { projectById } from '../../../server/office/projects';
import { supersededError } from '../../../server/knowledge/handoff-admission';
import { followupReadOnly } from '../../../server/conversations/followup-read-only';
import type { TeamMessage } from '../../../src/shared';

const stores: Store[] = [], roots: string[] = [];
afterEach(() => { stores.splice(0).forEach(store => store.close()); roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true })); });

const failedRead = { handoffProject: '', pickupChange: null, reply: 'The session inventory read timed out; the dependency is unchanged.', notifyRoles: [], question: '', goalChanges: [], slackRequests: [], notes: [], receipts: [{ id: 'read', action: 'GET', target: 'session bridge', verified: false, uncertain: true, detail: 'Timed out after 15 seconds' }] };
function setup(message: Partial<TeamMessage>, bound: boolean, reply: object = failedRead, project = 'cms-field-vocabulary') {
    const root = mkdtempSync(resolve(tmpdir(), 'office-team-pump-')); roots.push(root);
    const store = new Store(':memory:', projectById(project), root); stores.push(store);
    store.state.coordination = coordination();
    const queued: TeamMessage = { id: 'handoff', requestId: 'handoff', from: 'knowledge', to: 'pm', ticket: '', actionId: 'harper:job:1', body: 'Harper requests READ ONLY diagnosis', status: 'queued', createdAt: '', sessionId: '', recheck: false, error: '', recipients: [], receipts: [], ...message };
    store.state.messages = [queued];
    store.state.knowledge = { ...store.state.knowledge!, followups: bound ? [{ handoffId: queued.id } as never] : [] };
    const engine = new Engine(store), conversations = new Conversations(store, engine, root);
    // The worker's own read-only decision travels back with the reply.
    const agent = vi.spyOn(engine.agents, 'followup').mockImplementation(async (role, m, brief) => ({ ...reply, readOnly: followupReadOnly(store, role, m, brief) }) as never);
    return { queued, conversations, store, agent };
}

test("a failed read in Harper's read-only diagnosis hand-off is an answer, not an unverified write", async () => {
    const { queued, conversations } = setup({}, true);
    await conversations.pump(queued.id);
    expect(queued).toMatchObject({ status: 'answered', error: '' });
});
test("a write request in Harper's diagnosis hand-off still fails beside a failed read", async () => {
    const { queued, conversations } = setup({}, true, { ...failedRead, notes: [{ summary: 's', detail: 'd' }] });
    await conversations.pump(queued.id);
    expect(queued.status).toBe('failed'); expect(queued.error).toContain('read-only diagnosis only');
});
test.each([
    ['a message Harper did not bind to a follow-up', {}, false],
    ['a human question', { from: 'human' as const, actionId: '' }, true],
    ['a CTO request', { from: 'cto' as const, actionId: '' }, false],
    ['an IT report', { from: 'it' as const, actionId: '' }, false],
])('an unverified read in a read-only follow-up is an answer: %s', async (_name, message, bound) => {
    const { queued, conversations } = setup(message, bound);
    await conversations.pump(queued.id);
    expect(queued).toMatchObject({ status: 'answered', error: '' });
});
test('an uncertain read answers the human question without queuing the requested Ellis handoff', async () => {
    const reply = { ...failedRead, notifyRoles: ['it'], receipts: [{ ...failedRead.receipts[0], verified: true }] };
    const { queued, conversations, store, agent } = setup({ from: 'human', actionId: '', body: 'What did the listener observe?' }, false, reply);
    await conversations.pump(queued.id);
    expect(queued).toMatchObject({ status: 'answered', error: '' });
    expect(agent).toHaveBeenCalledOnce();
    expect(store.state.messages.find(item => item.requestId === queued.id && item.from === 'pm')).toMatchObject({
        status: 'answered', body: reply.reply, receipts: reply.receipts, recipients: [],
    });
    expect(store.state.messages.some(item => item.id === `it-handoff:${queued.id}`)).toBe(false);
    expect(store.state.events.some(event => event.kind === 'message-handoff')).toBe(false);
});
test.each([
    ['a human request to file a GitHub issue', { from: 'human' as const, actionId: '', body: 'Please create a GitHub issue for the flaky login check' }, false, 'cms-field-vocabulary', 'A ticket update could not be verified'],
    ["a human request to Morgan on a Jira/Azure ticket", { from: 'human' as const, actionId: '', ticket: 'CEC-1', body: 'Move CEC-1 to review' }, false, 'cec', 'A ticket update could not be verified'],
    ['a conversation read-back Harper bound to a follow-up', { actionId: 'message:orig' }, true, 'cms-field-vocabulary', 'lacks complete verified evidence'],
])('an unverified receipt still fails %s', async (_name, message, bound, project, error) => {
    const { queued, conversations } = setup(message, bound, failedRead, project);
    await conversations.pump(queued.id);
    expect(queued.status).toBe('failed'); expect(queued.error).toContain(error);
});

test('a settled Harper sibling is never claimed or run; the pump takes its eligible neighbour once', async () => {
    const answered = { ...failedRead, reply: 'The listener read is rate limited; the dependency is unchanged.', receipts: [] };
    const { queued: neighbour, conversations, store, agent } = setup({ id: 'neighbour', requestId: 'neighbour' }, true, answered);
    const settled: TeamMessage = { ...neighbour, id: 'settled', requestId: 'settled', status: 'failed', supersededByHandoffId: 'neighbour', error: supersededError('neighbour') };
    store.state.messages.unshift(settled);
    store.state.knowledge!.followups = [{ handoffId: 'neighbour', handoffIds: ['settled', 'neighbour'] } as never];
    const claim = vi.spyOn(store, 'claim');
    await conversations.pump(settled.id);
    expect(claim).not.toHaveBeenCalled(); expect(agent).not.toHaveBeenCalled();
    await conversations.pump();
    expect(agent).toHaveBeenCalledTimes(1); expect(agent.mock.calls[0][1]).toMatchObject({ id: 'neighbour' });
    expect(neighbour.status).toBe('answered');
    expect(settled).toMatchObject({ status: 'failed', supersededByHandoffId: 'neighbour', sessionId: '' });
    await conversations.pump();
    expect(agent).toHaveBeenCalledTimes(1);
});

test('the dedicated IT and CTO handlers own rechecks and direction even with an occupied delivery lane', async () => {
    const reply = { ...failedRead, receipts: [], notifyRoles: [] };
    const { conversations, queued, agent } = setup({ from: 'human', to: 'it', actionId: '', recheck: true }, false, reply);
    const { engine } = conversations;
    const it = vi.spyOn(engine.itAgents, 'followup').mockResolvedValue(reply);
    const cto = vi.spyOn(engine.ctoAgents, 'followup').mockResolvedValue({ ...reply, notifyRoles: ['pm'], handoffProject: 'cms-field-vocabulary' });
    const check = conversations.checkIT = vi.fn(async () => undefined);
    const direction = conversations.enqueue({ id: crypto.randomUUID(), role: 'cto', body: 'Ask Morgan to explain the hold.' });
    engine.busy = true;
    await conversations.pump();
    await conversations.pump();
    expect(it).toHaveBeenCalledExactlyOnceWith('it', queued);
    expect(check).toHaveBeenCalledOnce();
    expect(cto).toHaveBeenCalledExactlyOnceWith('cto', direction);
    expect(agent).not.toHaveBeenCalled();
    expect(engine.busy).toBe(true);
    engine.busy = false;
    await conversations.pump();
    expect(agent).toHaveBeenCalledExactlyOnceWith('pm', expect.objectContaining({ id: `cto-handoff:${direction.id}`, from: 'cto' }));
});
