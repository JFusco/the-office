import { expect, test } from 'vitest';
import { coordination } from '../../../../server/scheduling/coordination';
import { actionContext, bindAction } from '../../../../server/overlord/investigation/outbox-evidence';
import { canRecheck, disposition } from '../../../../server/overlord/investigation/outbox-outcome';
import { observed } from '../../../../server/overlord/investigation/outcome';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { stopped } from '../recovery-fixture';

test('digest needs a distinct saved disposition for every original proposal, including one no longer shown', () => {
    const { store } = stopped();
    const knowledge = store.state.knowledge!;
    const proposals = [{ id: 'one', statement: 'One', status: 'proposed' }, { id: 'two', statement: 'Two', status: 'proposed' }];
    knowledge.officeProposals = proposals as never;
    const action = currentOutbox(store).find(a => a.id === 'lesson-digest')!;
    const binding = bindAction(store, action);
    expect(binding.decisions).toHaveLength(2);
    const check = () => disposition(store, action.id, binding);
    expect(check()).toBe(false);
    proposals[0].status = 'accepted';
    const second = proposals.pop()!;
    expect(check()).toBe(false);
    proposals.push({ ...second, status: 'declined' });
    expect(check()).toBe(true);
    expect(disposition(store, 'unknown-action', binding)).toBe(false);
});

test('time proof matches the stored day, its revision and the current publication', () => {
    const { store } = stopped();
    const day = { id: 'day', key: 'T-1', status: 'uncertain', seconds: 30, revision: 2 };
    const publication = { projectId: store.project.id, key: day.key, status: 'verified', covered: [{ ...day }] };
    const ledger = store.state.coordination = coordination();
    ledger.time = { entries: [day], publications: [publication] } as never;
    const action = { id: 'time:day', title: 'Time', ticket: day.key, detail: '' };
    const binding = bindAction(store, action as never);
    const check = () => disposition(store, action.id, binding);
    expect(check()).toBe(false);
    day.status = 'posted';
    expect(check()).toBe(true);
    publication.status = 'uncertain';
    expect(check()).toBe(false);
    publication.status = 'verified';
    expect(canRecheck(store, action.id, binding)).toBe(true);
    expect(canRecheck(store, 'unknown', binding)).toBe(false);
    day.revision++;
    publication.covered[0].revision++;
    expect(canRecheck(store, action.id, binding)).toBe(false);
    expect(check()).toBe(false);
});

test('question context omits conversation text, and a message needs an exact verified receipt', () => {
    const { store } = stopped();
    const message = { ...store.state.messages[0], id: 'request', from: 'human' as const, question: 'Secret question' };
    store.state.messages = [message];
    const action = currentOutbox(store).find(a => a.id === 'question:request')!;
    expect(actionContext(store, action.id, bindAction(store, action))).toMatchObject({ status: 'open', detail: undefined });
    const receipt = { action: 'conversation-readback', target: 'other', verified: true, uncertain: false };
    store.state.messages.push({ ...message, id: 'reply', from: 'pm', status: 'answered', actionId: 'message:request', receipts: [receipt] } as never);
    const check = () => disposition(store, 'message:request');
    expect(check()).toBe(false);
    receipt.target = message.id;
    receipt.uncertain = true;
    expect(check()).toBe(false);
    receipt.uncertain = false;
    expect(check()).toBe(true);
});

test('provider observations must be fresh and complete and skipped cleanup is not a success', () => {
    const { store } = stopped();
    const c = store.state.coordination = coordination();
    c.listener.lastCheckedAt = store.clock.now().toISOString();
    const before = new Date(Date.parse(c.listener.lastCheckedAt) - 100).toISOString();
    expect(observed(store.state, 'assignment-listener', c.listener.lastCheckedAt)).toBe(false);
    expect(observed(store.state, 'assignment-listener', before)).toBe(true);
    c.listener.deferredUntil = c.listener.lastCheckedAt;
    expect(observed(store.state, 'assignment-listener', before)).toBe(false);
    const job = { id: 'job', candidateCleanup: { status: 'skipped' } };
    c.jobs = [job as never];
    expect(disposition(store, 'candidate-cleanup:job')).toBe(false);
    job.candidateCleanup.status = 'done';
    expect(disposition(store, 'candidate-cleanup:job')).toBe(true);
});
