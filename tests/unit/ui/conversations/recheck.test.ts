import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { coordination } from '../../../../server/scheduling/coordination';
import { Outbox } from '../../../../src/conversations/Outbox';
import { conversationRecheck } from '../../../../src/conversations/recheck';
import type { OfficeSnapshot, TeamMessage, Ticket } from '../../../../src/shared';

function snapshot(id: string, ticket = 'GH-12') {
    const state = initialSnapshot() as OfficeSnapshot;
    state.project = { id: 'example', provider: 'github', repository: 'team/test' } as OfficeSnapshot['project'];
    state.coordination = coordination();
    state.tickets = [{ key: ticket, results: {}, stage: 'mailbox' } as Ticket];
    state.outbox = [{ id, title: 'Needs follow-up', detail: 'Open', ticket, role: 'pm', status: 'open',
        createdAt: '', updatedAt: 'today', url: '' }];
    return state;
}
const render = (state: OfficeSnapshot, initialId?: string) => renderToStaticMarkup(createElement(Outbox,
    { snapshot: state, initialId, sendMessage: async () => { throw Error('No dispatch in render'); } }));

test.each(['ticket-job:job', 'time:hours', 'merge-notice:dm', 'dependabot:123', 'assignment:job',
    'candidate-cleanup:job', 'ownership-capability', 'reservation:hold', 'merge-approval:job'])(
    '%s keeps plain conversation available and never presents an old queued question as recovery', id => {
        const state = snapshot(id);
        const topic = { actionId: id, role: 'pm' as const, ticket: 'GH-12' };
        expect(conversationRecheck(state, topic)).toBeUndefined();
        expect(conversationRecheck(state, { ...topic, actionId: '' })).toBeUndefined();
        const detail = render(state, id);
        expect(detail).toContain('Send reply');
        expect(detail).not.toMatch(/Send (?:&amp;|and)|Verify original|Rechecking verifies/);
        for (const recheck of [true, false]) {
            state.messages = [{ from: 'human', to: 'pm', actionId: id, ticket: topic.ticket, status: 'queued', recheck } as TeamMessage];
            expect(render(state)).not.toContain('Team handling:');
        }
    });

test('a check is available only for the current open inventory and its owner, until a request is outstanding', () => {
    const state = snapshot('github', '');
    state.github = { status: 'blocked', error: 'No inventory', observedAt: 'yesterday', prs: [], issues: [], runs: [] };
    expect(render(state, 'github')).toContain('Send and refresh GitHub inventory');
    const topic = { role: 'pm' as const, actionId: 'github', ticket: '' };
    expect(conversationRecheck(state, { ...topic, role: 'qa' })).toBeUndefined();
    state.coordination!.requests = [{ action: 'refresh', status: 'working', lane: 'operations' } as never];
    expect(conversationRecheck(state, topic)).toBeUndefined();
    state.coordination!.requests = [];
    state.outbox[0].status = 'resolved';
    expect(conversationRecheck(state, topic)).toBeUndefined();
});

test.each(['queued', 'working'])('a %s operations refresh competes with the GitHub mailbox only', status => {
    const state = snapshot('intake', '');
    const topic = { role: 'pm' as const, ticket: '', actionId: 'intake' };
    Object.assign(state.intake, { status: 'blocked', error: 'Mailbox did not respond' });
    expect(conversationRecheck(state, topic)?.kind).toBe('intake');
    const { id: project, provider, repository } = state.project!;
    const refresh = { action: 'refresh', status, lane: 'operations', providerRefresh: { project, provider, repository } };
    state.coordination!.requests = [refresh as never];
    expect(conversationRecheck(state, topic)).toBeUndefined();
    expect(render(state, 'intake')).not.toContain('Send and check mailbox');
    refresh.providerRefresh.project = 'another-project';
    expect(conversationRecheck(state, topic)?.kind).toBe('intake');
    state.project!.provider = refresh.providerRefresh.provider = 'azure';
    refresh.providerRefresh.project = project;
    expect(conversationRecheck(state, topic)?.kind).toBe('intake');
});

test('a pending GitHub mailbox check blocks a separate inventory recheck', () => {
    const state = snapshot('github', '');
    const topic = { role: 'pm' as const, ticket: '', actionId: 'github' };
    state.github = { status: 'blocked', error: 'No inventory', observedAt: 'yesterday', prs: [], issues: [], runs: [] };
    expect(conversationRecheck(state, topic)?.kind).toBe('github');
    state.pendingMail = { requestedAt: 'today', scheduled: false };
    expect(conversationRecheck(state, topic)).toBeUndefined();
    expect(render(state, 'github')).not.toContain('Send and refresh GitHub inventory');
});

test('an exhausted maintenance run can be discussed without offering another attempt', () => {
    const state = snapshot('maintenance:run', '');
    state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [
        { id: 'run', status: 'blocked', stage: 'follow-up', error: 'Blocked', steps: [], readbackRetry: { exhausted: true } } as never,
    ] };
    expect(render(state, 'maintenance:run')).not.toContain('Verify original run');
    delete state.maintenance.runs[0].readbackRetry;
    expect(render(state, 'maintenance:run')).not.toContain('Verify original run');
    state.workLog = [{ id: 'worker', requestId: 'run', stage: 'follow-up', status: 'blocked', endedAt: 'today',
        lane: 'delivery', sessionId: 'original', claimId: 'first' } as never];
    expect(render(state, 'maintenance:run')).toContain('Verify original run');
});

test('only the current Slack verification can show as pending and it never offers an ordinary reply', () => {
    const actionId = 'message:send', state = snapshot(actionId);
    state.slackDeliveries = [{ id: 'delivery', requestId: 'send', status: 'uncertain', updatedAt: 'first' } as never];
    const topic = { role: 'pm' as const, ticket: 'GH-12', actionId };
    const revision = conversationRecheck(state, topic)!.revision;
    const detail = render(state, actionId);
    expect(detail).toContain('Verify original Slack delivery');
    expect(detail).not.toContain('Send reply');
    const reader: TeamMessage = { id: 'reader', requestId: 'reader', actionId, ticket: topic.ticket, from: 'human', to: 'pm', recheck: true,
        body: 'Check once', recipients: [], receipts: [], sessionId: '', error: '', createdAt: '2026-11-08T03:00:00Z',
        status: 'queued', recheckTarget: { kind: 'slack', requestedRevision: revision, proof: 'fixture' } };
    state.messages.push(reader);
    expect(render(state)).toContain('Team handling:');
    expect(render(state, actionId)).toContain('Verification requested');
    state.slackDeliveries[0].updatedAt = 'second';
    expect(render(state, actionId)).toContain('Verification unavailable');
    expect(render(state)).not.toContain('Team handling:');
    expect(conversationRecheck(state, topic)).toBeUndefined();
});
