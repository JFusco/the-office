import { afterEach, expect, test } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { Coordinator } from '../../../server/scheduling/coordination';
import type { command } from '../../../server/workers/process';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';

afterEach(cleanupFakes);

const reply = { handoffProject: '', reply: 'Done.', notifyRoles: [], goalChanges: [], slackRequests: [], notes: [], question: '', receipts: [] };
const refuse: typeof command = async () => { throw new Error('no provider read is expected'); };

function chatWithTriage() {
    const f = fakeGitHub(101), coordinator = new Coordinator(f.store, f.engine, refuse);
    coordinator.initializeTriage();
    const chat = new Conversations(f.store, f.engine, '/private/tmp');
    chat.archive = () => {};
    return { f, chat };
}

test("Morgan's flat disable reaches the stored triage rule through the chat pump", async () => {
    const { f, chat } = chatWithTriage();
    expect(f.store.state.coordination!.triage!.enabled).toBe(true);
    const message = chat.enqueue({ id: crypto.randomUUID(), role: 'pm', body: 'Turn off automatic triage.' });
    f.engine.agents.followup = async () => ({ ...reply, pickupChange: { enabled: false, assignee: '' } }) as any;
    await chat.pump();
    expect(message.error).toBe('');
    expect(message.status).toBe('answered');
    expect(f.store.state.coordination!.triage).toMatchObject({ enabled: false, assignee: 'JFusco' });
});

test('a teammate cannot change triage with the same reply', async () => {
    const { f, chat } = chatWithTriage();
    const message = chat.enqueue({ id: crypto.randomUUID(), role: 'developer', body: 'Turn off automatic triage.' });
    f.engine.agents.followup = async () => ({ ...reply, pickupChange: { enabled: false, assignee: '' } }) as any;
    await chat.pump();
    expect(message.status).toBe('failed');
    expect(f.store.state.coordination!.triage!.enabled).toBe(true);
});
