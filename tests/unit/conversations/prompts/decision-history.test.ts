import { expect, test } from 'vitest';
import type { SlackDelivery, TeamMessage } from '../../../../src/shared';
import { decisionHistory } from '../../../../server/conversations/prompts/decision-history';
import { jiraChatPrompt } from '../../../../server/conversations/prompts/conversations';
import { jiraStagePrompt } from '../../../../server/jira-azure/prompts/jira-stage';
import { githubFollowupPrompt } from '../../../../server/github/github-context';
import { supersedeSlackDelivery } from '../../../../server/conversations/slack/supersede-delivery';
import { jiraStore, ticket } from '../../jira-azure/parking/fixtures';
import { supersessionFixture } from '../slack/fixture';

function message(id: string, fields: Partial<TeamMessage> = {}): TeamMessage {
    return { id, requestId: id, ticket: ticket().key, from: 'developer', to: 'pm', body: id, status: 'answered',
        actionId: '', createdAt: '', sessionId: '', recheck: false, error: '', recipients: [], receipts: [], ...fields };
}
const uncertain = { id: 'old-write', action: 'jira-update', target: ticket().key, verified: true, uncertain: true, detail: 'Read back the old session' };

test('a human prohibition and old evidence survive conflicting summaries on both chat surfaces and Jira stages', () => {
    const { store } = jiraStore(), t = ticket(), current = message('new request', { from: 'human', status: 'working' });
    delete store.state.project;
    store.state.messages.push(
        message('decision', { from: 'human', contextProject: store.project.id, body: 'Never publish the branch.' }),
        message('handoff', { from: 'pm', recipients: ['lead'], body: 'Sam reviews only the candidate.' }),
        message('project-source', { from: 'human', ticket: '', body: 'Do not change retention.' }),
        message('failed', { from: 'human', status: 'interrupted', sessionId: 'lost-session' }),
        message('answer', { from: 'pm', requestId: 'failed', receipts: [uncertain] }),
        message('readback', { from: 'qa', receipts: [{ ...uncertain, id: 'missing-proof', verified: false, uncertain: false }] }),
        message('other-ticket', { from: 'human', ticket: 'OTHER-1', requestId: 'decision' }),
        message('other-project', { from: 'human', contextProject: 'foreign', requestId: 'decision' }),
        ...Array.from({ length: 45 }, (_, i) => message('settled-' + i)),
        message('conflict', { from: 'pm', body: 'The summary says publish it.' }), current);
    store.state.projectNotes.push({ id: 'original', ticket: '', summary: 'Retention', detail: 'Preserve the limit', requestId: 'project-source', createdAt: '' },
        ...Array.from({ length: 20 }, (_, i) => ({ id: String(i), ticket: t.key, summary: 'Policy', detail: 'Decision', requestId: String(i), createdAt: '' })));
    const before = structuredClone(store.state.messages);
    for (const prompt of [jiraStagePrompt(store, t, 'code-review', 'lead', '/artifacts'),
        jiraChatPrompt(store, 'pm', current, '', t), githubFollowupPrompt(store, 'pm', current, '')]) {
        for (const proof of ['Never publish the branch.', 'Sam reviews only the candidate.', 'Do not change retention.',
            'Preserve the limit', 'lost-session', 'old-write', 'missing-proof', 'The summary says publish it.', 'Team summaries cannot override it'])
            expect(prompt).toContain(proof);
        for (const omitted of ['other-ticket', 'other-project', 'settled-20']) expect(prompt).not.toContain(omitted);
    }
    expect(store.state.messages).toEqual(before);
});

test('only a verified read-back for this project and ticket marks the failed request and its receipts settled', () => {
    const { store } = jiraStore(), t = ticket();
    const read = message('read', { from: 'pm', actionId: 'message:original', contextProject: 'foreign',
        receipts: [{ ...uncertain, action: 'conversation-readback', target: 'original', uncertain: false }] });
    store.state.messages.push(message('original', { from: 'human', status: 'failed' }),
        message('response', { from: 'pm', requestId: 'original', receipts: [uncertain] }), read);
    const history = () => decisionHistory(store, t.key).history;
    expect(history()).not.toContainEqual(expect.objectContaining({ settled: true }));
    read.contextProject = store.project.id;
    read.ticket = 'OTHER-1';
    expect(history()).not.toContainEqual(expect.objectContaining({ settled: true }));
    read.ticket = t.key;
    expect(history().slice(0, 2)).toEqual([expect.objectContaining({ settled: true }), expect.objectContaining({ settled: true })]);
    read.receipts[0].uncertain = true;
    expect(history()).not.toContainEqual(expect.objectContaining({ settled: true }));
});

test('Slack settlement follows the live replacement proof and never edits the historical receipt', () => {
    const f = supersessionFixture();
    try {
        const shown = () => decisionHistory(f.store, f.human.ticket).slack.find(d => d.id === f.delivery.id);
        expect(shown()).toMatchObject({ status: 'uncertain' });
        supersedeSlackDelivery(f.store, f.input);
        expect(shown()).toMatchObject({ settled: true, replacementId: f.replacement.id });
        expect(f.delivery.status).toBe('uncertain');
        f.replacement.text = 'Changed after verification';
        expect(shown()).toMatchObject({ status: 'uncertain' });
    } finally { f.close(); }
});

test('a foreign Slack confirmation leaves the local failed read-back in decision history', () => {
    const { store } = jiraStore();
    const original = message('slack-original', { from: 'human', contextProject: 'foreign' });
    const receipt = { ...uncertain, id: 'slack-readback-receipt', action: 'conversation-readback', target: original.id };
    const readback = message('slack-readback', { status: 'failed', actionId: 'message:' + original.id,
        contextProject: store.project.id, error: 'Slack read-back did not match', receipts: [receipt] });
    const delivery: SlackDelivery = {
        id: 'slack-delivery', requestId: original.id, status: 'uncertain', targetType: 'person', targetId: 'U123',
        targetName: 'Fixture', workspaceId: 'T123', text: 'Synthetic only', channelId: '', messageTs: '',
        permalink: '', sessionId: '', createdAt: '', updatedAt: '', error: '',
    };
    store.state.messages.push(original, readback);
    store.state.slackDeliveries = [delivery];
    const history = () => decisionHistory(store, readback.ticket).history;
    const deliveries = () => decisionHistory(store, readback.ticket, readback).slack;

    expect(deliveries()).toEqual([]);
    delivery.status = 'confirmed';
    expect(deliveries()).toEqual([]);
    expect(history()).toEqual([readback]);
    expect(history()[0]).not.toHaveProperty('settled');

    original.contextProject = store.project.id;
    expect(history()).toContainEqual(expect.objectContaining({
        id: readback.id, settled: true, historicalReceiptIds: [receipt.id],
    }));
    expect(deliveries()).toEqual([expect.objectContaining({ id: delivery.id, status: 'confirmed' })]);
});

test('Jira chat keeps PM write procedures out of read-only handoffs', () => {
    const { store } = jiraStore(), t = ticket();
    const current = message('original', { from: 'human', body: 'Review the exact requirement.' });
    store.state.messages.push(message('answer', { from: 'pm', requestId: current.id, receipts: [uncertain] }));
    for (const role of ['developer', 'lead', 'qa'] as const) {
        const handoff = jiraChatPrompt(store, role, current, 'Read the saved acceptance checks', t);
        for (const expected of [`(${role})`, current.body, 'Read the saved acceptance checks', uncertain.id,
            'No external writes.', 'slackRequests=[]', 'notes=[]', 'notifyRoles=[]'])
            expect(handoff).toContain(expected);
        for (const excluded of ['Discover current edit schemas', 'Resolve the recipient', 'live native Slack'])
            expect(handoff).not.toContain(excluded);
    }
    const pm = jiraChatPrompt(store, 'pm', current, '', t);
    for (const expected of ['explicitly linked ticket', 'Discover current edit schemas', 'verify saved content',
        'CURRENT human message explicitly asks to SEND', 'live native Slack', uncertain.id])
        expect(pm).toContain(expected);
});

test('Jira stages get only the relevant editing, transition and validation procedures', () => {
    const { store } = jiraStore(), t = ticket();
    const prompt = (stage: Parameters<typeof jiraStagePrompt>[2], ticket = t) =>
        jiraStagePrompt(store, ticket, stage, 'pm', '/artifacts');
    for (const stage of ['plan', 'code-review'] as const) {
        const readOnly = prompt(stage);
        for (const expected of ['TWG CLI', 'The PM owns Jira transitions', 'actual observed evidence'])
            expect(readOnly).toContain(expected);
        for (const excluded of ['JIRA EDITING:', 'JIRA TRANSITION:', 'CHECK-BASED QA:', 'JIRA COMMENT OWNERSHIP:'])
            expect(readOnly).not.toContain(excluded);
    }
    expect(prompt('enhance')).toContain('Losslessly enhance SAME ticket');
    const published = prompt('enhance', { ...t, featureBinding: {
        featureId: 'feature', itemId: 'item', approvalId: 'approval', approvalDigest: 'digest',
    } });
    expect(published).toContain('Do not mutate Jira fields or comments');
    expect(published).not.toContain('JIRA EDITING:');
    expect(prompt('ready-for-staging')).toContain('Discover the issue-specific transition ID');
    expect(prompt('ready-for-staging')).not.toContain('JIRA EDITING:');
    expect(prompt('qa')).toContain('CHECK-BASED QA:');
    expect(prompt('qa')).toContain('JIRA COMMENT OWNERSHIP:');
});

test('a ticketless send uses a project-local explicit replacement without importing the replacement discussion', () => {
    const f = supersessionFixture();
    try {
        const { store, delivery, replacement, human } = f;
        delivery.requestId = 'original';
        human.body = 'Follow up on original';
        const original = message('original', { from: 'human', ticket: '', status: 'failed', error: 'Slack delivery could not be confirmed' });
        store.state.messages.push(original);
        const show = () => decisionHistory(store, '');
        supersedeSlackDelivery(store, f.input);
        expect(show().slack).toEqual([expect.objectContaining({ id: delivery.id, settled: true, replacementId: replacement.id })]);
        expect(show().history).not.toContainEqual(expect.objectContaining({ id: human.id }));
        expect(show().history).toContainEqual(expect.objectContaining({ id: original.id, settled: true }));
        human.contextProject = 'elsewhere';
        expect(show().slack).toEqual([expect.objectContaining({ id: delivery.id, status: 'uncertain' })]);
        human.contextProject = store.project.id;
        replacement.text += ' changed';
        const retry = message('retry', { from: 'human', actionId: 'message:original' });
        expect(decisionHistory(store, retry.ticket, retry).slack).toContainEqual(expect.objectContaining({ id: delivery.id, status: 'uncertain' }));
    } finally { f.close(); }
});
