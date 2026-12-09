import { afterEach, expect, test, vi } from 'vitest';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { Conversations } from '../../../server/conversations/conversations';
import { saveGoal } from '../../../server/leadership/goals';
import { projectById } from '../../../server/office/projects';
import { goalEvidenceFingerprint, permitsGoalEvidenceReturn, queueGoalEvidenceRequest } from '../../../server/leadership/goal-reporting';
import { answersGoalEvidenceRequest } from '../../../server/leadership/goal-evidence-answer';
import { collectCTOFacts } from '../../../server/leadership/cto-collector';
import type { TeamMessage } from '../../../src/shared';

const stores: Store[] = [];
afterEach(() => { stores.splice(0).forEach(store => store.close()); vi.restoreAllMocks(); });
function setup() {
    const store = new Store(':memory:', projectById('brain')); stores.push(store);
    const engine = new Engine(store), chat = new Conversations(store, engine, '/private/tmp');
    chat.archive = () => {};
    const goal = saveGoal(store, { id: crypto.randomUUID(), expectedUpdatedAt: '', project: store.project.name,
        title: 'Goal with human scope', detail: 'Entire feature acceptance', priority: 2, status: 'active' });
    const request = queueGoalEvidenceRequest(store, 'review-1', { projectId: 'brain', goals: [{ goalId: goal.id, expectedUpdatedAt: goal.updatedAt }],
        inputFingerprint: goalEvidenceFingerprint(store), questions: ['Which current PR covers this goal; what remains?'] });
    return { store, engine, chat, goal, request };
}
const reads = [
    { id: 'r1', action: 'read-delivery-jobs', target: 'jobs', verified: true, uncertain: false, detail: 'Read' },
    { id: 'r2', action: 'read-unsettled-effect-ledgers', target: 'effects', verified: true, uncertain: true, detail: 'An Effect is still unsettled' },
    { id: 'r3', action: 'read-session', target: 'session', verified: false, uncertain: true, detail: 'Session incomplete' },
];
function evidence(goalId: string) {
    return { handoffProject: '', pickupChange: null, reply: 'PR 12 covers the goal; hosted acceptance remains.', notifyRoles: ['cto'], goalChanges: [], slackRequests: [], notes: [], question: '',
        receipts: reads, goalReport: { projectId: 'brain', goalIds: [goalId], summary: 'PR 12 merged; hosted acceptance remains.' } };
}
function answerTo(request: TeamMessage, goalId: string, patch: Partial<TeamMessage> = {}): TeamMessage {
    return { ...request, id: crypto.randomUUID(), from: 'pm', to: 'pm', body: 'Saved answer', status: 'answered', recipients: ['cto'], receipts: reads, recheck: false, error: '', question: '',
        goalReport: { projectId: 'brain', goalIds: [goalId], summary: 'Saved summary' }, ...patch };
}
const NOTICE = 'Morgan marked 2 of the 3 observations behind this report as uncertain or unverified. ';

test('a read-only goal-evidence answer with uncertain reads is answered, forwarded with its uncertainty and collected', async () => {
    const { store, engine, chat, request } = setup();
    // The real follow-up decides the run is read-only; only the model run is replaced.
    const run = vi.spyOn(engine.agents, 'run').mockResolvedValue(evidence(request.goalEvidenceRequest!.goalIds[0]) as never);
    await chat.pump(request.id);
    expect(run.mock.calls[0][3]).toMatchObject({ readOnly: true });
    expect(request).toMatchObject({ status: 'answered', error: '' });
    const answer = store.state.messages.find(item => item.requestId === request.id && item.id !== request.id && item.from === 'pm' && item.to === 'pm')!;
    expect(answer.receipts).toEqual(reads);
    const forwarded = store.state.messages.filter(item => item.id === `pm-report:${request.id}`);
    expect(forwarded).toHaveLength(1);
    expect(forwarded[0]).toMatchObject({ from: 'pm', to: 'cto', status: 'queued', receipts: [], goalEvidenceReturn: { requestId: request.id, answerId: answer.id } });
    expect(forwarded[0].body.startsWith(`${NOTICE}Goal evidence returned by Morgan in Brain: PR 12 merged`)).toBe(true);

    const collected = collectCTOFacts([{ store, engine } as never], '2026-12-09T22:00:00Z').projects[0].deliveryUpdates;
    expect(collected.find(item => item.id === answer.id)).toMatchObject({ body: `${NOTICE}PR 12 covers the goal; hosted acceptance remains.` });
});

test('uncertain PM evidence answers a qualified human CTO handoff locally', async () => {
    const { store, engine, chat, goal } = setup();
    const human = chat.enqueue({ id: crypto.randomUUID(), role: 'cto', body: 'Ask Morgan for the evidence for this goal.' });
    const reply = { ...evidence(goal.id), receipts: [reads[1]] };
    vi.spyOn(engine.ctoAgents, 'followup').mockResolvedValue({
        ...reply, reply: 'Morgan will collect the evidence.', notifyRoles: ['pm'], receipts: [reads[0]], goalReport: null,
    });
    await chat.pumpCTO(human.id);
    const handoff = store.state.messages.find(item => item.id === `cto-handoff:${human.id}`)!;
    expect(permitsGoalEvidenceReturn(store, handoff)).toBe(true);

    vi.spyOn(engine.agents, 'run').mockResolvedValue(reply as never);
    await chat.pump(handoff.id);

    expect(handoff).toMatchObject({ status: 'answered', error: '' });
    expect(store.state.messages.find(item => item.requestId === handoff.id && item.from === 'pm')).toMatchObject({
        status: 'answered', body: reply.reply, receipts: reply.receipts, recipients: [], goalReport: reply.goalReport,
    });
    expect(store.state.messages.some(item => item.id === `pm-report:${handoff.id}`)).toBe(false);
    expect(store.state.leadershipReports ?? []).toHaveLength(0);
    expect(store.state.events.some(event => event.kind === 'message-handoff' && event.role === 'cto')).toBe(false);
});

test.each([
    { receipt: reads[1], notice: 'Morgan marked 1 of the 2 observations behind this report as uncertain or unverified. ' },
    { receipt: { ...reads[1], uncertain: false }, notice: '' },
])('a direct mapped goal report opens with the expected certainty notice (uncertain=$receipt.uncertain)', async ({ receipt, notice }) => {
    const { store, engine, chat, goal } = setup();
    const human = chat.enqueue({ id: crypto.randomUUID(), role: 'pm', body: 'Report the evidence for this goal to Avery.' });
    const run = vi.spyOn(engine.agents, 'run').mockResolvedValue({ ...evidence(goal.id), receipts: [reads[0], receipt] } as never);
    await chat.pump(human.id);

    expect(run.mock.calls[0][3]).toMatchObject({ readOnly: true });
    expect(human).toMatchObject({ status: 'answered', error: '' });
    const forwarded = store.state.messages.find(item => item.id === `pm-report:${human.id}`);
    expect(forwarded).toMatchObject({ from: 'pm', to: 'cto', status: 'queued', receipts: [] });
    expect(forwarded?.body.startsWith(`${notice}Goal update for Brain: PR 12 merged`)).toBe(true);
});

test('the collector excludes both uncertain answers when the same code-owned request has two completed PM answers', () => {
    const { store, engine, request, goal } = setup();
    request.status = 'answered';
    const answer = answerTo(request, goal.id);
    store.state.messages.push(answer);
    const collected = () => collectCTOFacts([{ store, engine } as never], '2026-12-09T22:00:00Z').projects[0].deliveryUpdates;
    expect(collected().find(item => item.id === answer.id)).toMatchObject({ body: `${NOTICE}${answer.body}` });

    const other = answerTo(request, goal.id);
    store.state.messages.push(other);
    expect(collected().filter(item => item.id === answer.id || item.id === other.id)).toHaveLength(0);
});

test('an answer saved before its goal-evidence request failed is not collected', () => {
    const { store, engine, request, goal } = setup();
    Object.assign(request, { status: 'failed', error: 'A ticket update could not be verified.' });
    const answer = answerTo(request, goal.id);
    store.state.messages.push(answer);
    expect(answersGoalEvidenceRequest(store, answer)).toBe(false);
    expect(collectCTOFacts([{ store, engine } as never], '2026-12-09T22:00:00Z').projects[0].deliveryUpdates.map(item => item.id)).not.toContain(answer.id);
});

test('certain delivery updates are collected unchanged and uncertain ones outside an evidence answer stay out', () => {
    const { store, engine } = setup();
    const base = { requestId: 'x', ticket: '', actionId: '', status: 'answered' as const, createdAt: '', sessionId: '', error: '', recheck: false, recipients: [], question: '' };
    store.state.messages.push({ ...base, id: 'certain', from: 'pm', to: 'pm', body: 'Certain update', receipts: [reads[0]] },
        { ...base, id: 'uncertain', from: 'developer', to: 'pm', body: 'Uncertain update', receipts: reads });
    const collected = collectCTOFacts([{ store, engine } as never], '2026-12-09T22:00:00Z').projects[0].deliveryUpdates;
    expect(collected.find(item => item.id === 'certain')?.body).toBe('Certain update');
    expect(collected.map(item => item.id)).not.toContain('uncertain');
});

test('only a completed, owning-project goal-evidence request with a matching mapped report qualifies its answer', () => {
    const { store, request, goal } = setup();
    const answer = answerTo(request, goal.id);
    const qualifies = (candidate: TeamMessage = answer) => {
        store.state.messages = [request, candidate];
        return answersGoalEvidenceRequest(store, candidate);
    };
    request.status = 'answered';
    expect(qualifies()).toBe(true);
    // The answer itself
    expect(qualifies({ ...answer, from: 'developer' })).toBe(false);
    expect(qualifies({ ...answer, error: 'failed' })).toBe(false);
    expect(qualifies({ ...answer, status: 'failed' })).toBe(false);
    expect(answersGoalEvidenceRequest(store, request)).toBe(false);
    expect(qualifies({ ...answer, goalReport: undefined })).toBe(false);
    expect(qualifies({ ...answer, goalReport: { projectId: 'brain', goalIds: ['unmapped-goal'], summary: 's' } })).toBe(false);
    // Its request, read by id
    expect(qualifies({ ...answer, requestId: 'missing' })).toBe(false);
    request.status = 'working';
    expect(qualifies()).toBe(false);
    request.status = 'answered'; request.contextProject = 'cec';
    expect(qualifies()).toBe(false);
    request.contextProject = 'brain'; request.goalEvidenceRequest = { ...request.goalEvidenceRequest!, projectId: 'cec' };
    expect(qualifies()).toBe(false);
    const asked = { ...request.goalEvidenceRequest!, projectId: 'brain' };
    request.goalEvidenceRequest = undefined;
    expect(qualifies()).toBe(false);
    request.goalEvidenceRequest = asked; request.id = 'goal-evidence:other';
    expect(qualifies({ ...answer, requestId: request.id })).toBe(false);
});
