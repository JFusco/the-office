import { realpathSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { BoardUpdate, Finding, SlackDelivery, TicketJob } from '../../../../src/shared';
import { supersedeSlackDelivery } from '../../../../server/conversations/slack/supersede-delivery';
import { caseContext } from '../../../../server/overlord/investigation/case-context';
import { savedEvidence } from '../../../../server/overlord/investigation/saved-evidence';
import { sourceHistory } from '../../../../server/overlord/investigation/source-history';
import { leads, sourceFacts } from '../../../../server/overlord/investigation/sources';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { coordination } from '../../../../server/scheduling/coordination';
import { passingResult } from '../../delivery/support/marker-records';
import { ticket } from '../../jira-azure/parking/fixtures';
import { stopped } from '../recovery-fixture';

test('a replacement reconciles only its own Jira receipts, even in archived updates and QA history', () => {
    const { store } = stopped();
    const replaced = { id: 'prior', verified: false, uncertain: true };
    const originalResult = { receipts: [replaced] };
    const ticket = {
        implementationContinuation: { originalResult },
        results: { implement: { outcome: 'passed', receipts: [replaced] } },
        progressUpdates: [{ stage: 'preview', result: { receipts: [replaced, { ...replaced, id: 'preview' }] } }],
        qaHistory: [{ stage: 'qa', result: { receipts: [replaced, { ...replaced, id: 'qa' }] } }],
    };
    const read = () => sourceHistory(store, undefined, undefined, ticket as never);
    expect(read().receipts.map(r => r.receipt.id)).toEqual(['preview', 'qa']);
    expect(read().settlement).toContain('SETTLED HISTORY');
    ticket.results.implement.outcome = 'blocked';
    expect(read().receipts.map(r => r.receipt.id)).toContain('prior');
    expect(replaced.uncertain).toBe(true);
});

test('a correction belongs to the exact conversation, and old maintenance steps can still own a receipt', () => {
    const { store, blocked } = stopped('conversation');
    const original = store.state.messages.find(m => m.id === blocked[0].work.id)!;
    const correction = { ...original, id: 'correction', from: 'human' as const, body: 'Use native read-back.' };
    store.state.messages.push(correction, { ...correction, id: 'other', requestId: 'different' },
        { ...correction, id: 'outside', contextProject: 'different' });
    expect(sourceHistory(store, undefined, undefined, undefined, original).corrections.map(c => c.id)).toEqual(['correction']);
    const run = { steps: [
        { stage: 'handoff', result: { receipts: [{ id: 'unsettled', verified: false, uncertain: false }] } },
        { stage: 'follow-up', result: { receipts: [{ id: 'settled', verified: true, uncertain: false }] } },
    ] };
    expect(sourceHistory(store, undefined, run as never).receipts.map(r => r.receipt.id)).toEqual(['unsettled']);
});

test('a failed conversation carries the matching PM receipt into case context until verified read-back', () => {
    const { store, blocked, dir, commit } = stopped('conversation');
    const original = store.state.messages.find(m => m.id === blocked[0].work.id)!;
    Object.assign(original, { status: 'failed', ticket: 'ABC-10', contextProject: store.project.id });
    const receipt = { id: 'write', action: 'jira-update', target: original.ticket,
        verified: false, uncertain: true, detail: 'Read back the attempted correction' };
    const answer = { ...original, id: 'pm-answer', from: 'pm' as const, to: 'pm' as const,
        status: 'answered' as const, receipts: [receipt, { ...receipt, id: 'verified', verified: true, uncertain: false }] };
    const read = () => leads(store, blocked, [], () => 'clear');
    const start = read()[0];
    store.state.messages.push(
        { ...answer, id: 'unrelated', requestId: 'different' },
        { ...answer, id: 'other-ticket', ticket: 'ABC-20' },
        { ...answer, id: 'other-project', contextProject: 'different' },
    );
    expect(read()[0].evidence).toBe(start.evidence);
    store.state.messages.push(answer);
    const added = read()[0];
    expect(added.episode).toBe(start.episode);
    expect(added.evidence).not.toBe(start.evidence);
    receipt.detail = 'Read back the revised receipt';
    expect(read()[0].evidence).not.toBe(added.evidence);

    const entry = reserve(candidates(store, read)[0], commit)!;
    const root = realpathSync(dir);
    const log = savedEvidence(root, root, store.project.repository, entry);
    try {
        const facts = sourceFacts(store, entry.work, entry);
        expect(JSON.parse(caseContext(store, entry, facts, log)).receipts).toEqual([{ stage: 'conversation', receipt }]);
        const readback = { ...answer, id: 'readback', actionId: 'message:' + original.id, requestId: 'reconciliation',
            receipts: [{ ...receipt, id: 'proof', action: 'conversation-readback', target: original.id,
                verified: true, uncertain: false }] };
        store.state.messages.push({ ...readback, contextProject: 'different' });
        expect(sourceFacts(store, entry.work, entry).history.receipts).toHaveLength(1);
        store.state.messages.push(readback);
        expect(sourceFacts(store, entry.work, entry).history.receipts).toEqual([]);
    } finally { log.close(); }
});

test('stored board read-back changes investigation evidence even without a matching stage receipt', () => {
    const { store, blocked, dir, commit } = stopped();
    const job: TicketJob = { id: 'job', key: 'GH-1', stage: 'review', status: 'blocked', pr: 1, prUrl: '', head: 'b'.repeat(40),
        branch: '', worktree: '', detail: 'Needs review', requestedAt: '', steps: [] };
    store.state.coordination = { ...coordination(), jobs: [job] };
    blocked[0].work = { ...blocked[0].work, kind: 'delivery', id: job.id };
    const read = () => leads(store, blocked, [], () => 'clear');
    const initial = read()[0];
    const move: BoardUpdate = { stage: 'implement', head: 'a'.repeat(40), project: 'board', item: 'card', field: 'lane',
        option: 'ready', target: 'Ready', at: 'yesterday', status: 'pending', uncertainEffect: 'card-effect', detail: 'Move started' };
    job.boardUpdates = [{ ...move, item: 'verified-card', status: 'verified' }];
    expect(read()[0].evidence).toBe(initial.evidence);
    job.boardUpdates.push(move);
    const pending = read()[0];
    expect(pending.evidence).not.toBe(initial.evidence);
    Object.assign(move, { status: 'uncertain', readBack: { outcome: 'not-at-target', observed: 'review', at: 'today' } });
    expect(read()[0].evidence).not.toBe(pending.evidence);
    const before = structuredClone(job);
    const entry = reserve(candidates(store, read)[0], commit)!;
    const root = realpathSync(dir);
    const log = savedEvidence(root, root, store.project.repository, entry);
    try {
        const facts = sourceFacts(store, entry.work, entry);
        expect(JSON.parse(caseContext(store, entry, facts, log)).boardUpdates).toEqual([move]);
        expect(facts.history.receipts).toEqual([]);
        expect(job).toEqual(before);
        job.stage = 'validate';
        const finding: Finding = { id: 'fix-me', status: 'verified', summary: 'Reviewed', expected: 'ok', actual: 'ok', attempts: 1 };
        job.steps = [{ stage: 'review', result: passingResult(job.head, { findings: [finding] }) }];
        job.repairCycle = { owner: 'developer', attempts: 1, findingAttempts: {}, sourceStage: 'review',
            sourceHead: job.head, pendingFindingIds: [finding.id], phase: 'verify' };
        const held = read()[0].evidence;
        const pending = sourceFacts(store, entry.work, entry);
        expect(JSON.parse(caseContext(store, entry, pending, log)).pendingFindingIds).toEqual([finding.id]);
        job.repairCycle.pendingFindingIds = [];
        expect(read()[0].evidence).not.toBe(held);
        expect(sourceHistory(store, job).pendingFindingIds).toBeUndefined();
        expect(finding.status).toBe('verified');
    } finally { log.close(); }
});

test.each(['GH-1', ''])('Slack delivery and read-back use live replacement proof for ticket %s', ticketKey => {
    const { store, blocked, dir, commit } = stopped('conversation');
    const original = store.state.messages.find(m => m.id === blocked[0].work.id)!;
    Object.assign(original, { from: 'human', ticket: ticketKey, contextProject: store.project.id,
        error: 'Slack delivery could not be confirmed' });
    const delivery: SlackDelivery = {
        id: 'original-delivery', requestId: original.id, status: 'uncertain', targetType: 'person', targetId: 'U123',
        targetName: 'Synthetic recipient', workspaceId: 'T123', text: 'Original message', channelId: 'D123',
        messageTs: '1794103200.000000', permalink: 'https://fixture.slack.com/archives/D123/p1794103200000000',
        sessionId: 'saved-session', createdAt: '2026-11-08T02:00:00Z', updatedAt: '2026-11-08T02:01:00Z',
        rereadRevision: 'previous-release', error: 'Read-back incomplete',
    };
    const ts = (Date.parse('2026-11-08T02:20:00Z') / 1000).toFixed(6);
    const replacement: SlackDelivery = { ...delivery, id: 'new-delivery', requestId: 'new-request', status: 'confirmed',
        createdAt: '2026-11-08T02:19:00Z', messageTs: ts, permalink: `https://fixture.slack.com/archives/D123/p${ts.replace('.', '')}`,
        text: 'Independent follow-up' };
    store.state.messages.push({ ...original, id: replacement.requestId, requestId: replacement.requestId, status: 'answered',
        ticket: 'GH-1', body: 'Separate follow-up for ' + delivery.id });
    const readback = { ...original, id: 'follow-up', requestId: 'follow-up', actionId: 'message:' + original.id };
    store.state.messages.push(readback);
    const follow = () => sourceHistory(store, undefined, undefined, undefined, readback).slackDeliveries;
    store.state.slackDeliveries = [replacement, { ...delivery, id: 'unrelated', requestId: 'unrelated-request' }];
    const read = () => leads(store, blocked, [], () => 'clear');
    const history = () => sourceHistory(store, undefined, undefined, undefined, original);
    const initial = read()[0];
    expect(history().slackDeliveries).toBeUndefined();
    store.state.slackDeliveries.push(delivery);
    expect(read()[0].evidence).not.toBe(initial.evidence);
    const entry = reserve(candidates(store, read)[0], commit)!;
    const root = realpathSync(dir);
    const log = savedEvidence(root, root, store.project.repository, entry);
    try {
        const facts = sourceFacts(store, entry.work, entry);
        const context = JSON.parse(caseContext(store, entry, facts, log));
        expect(context.receipts).toEqual([]);
        expect(context.slackDeliveries).toEqual([expect.objectContaining({
            id: delivery.id, requestId: delivery.requestId, status: 'uncertain', channelId: delivery.channelId,
            messageTs: delivery.messageTs, permalink: delivery.permalink, sessionId: delivery.sessionId,
            rereadRevision: delivery.rereadRevision,
        })]);
        expect(follow()).toEqual(context.slackDeliveries);
        const origin = blocked[0].work.id;
        blocked[0].work.id = readback.id;
        const readbackBefore = read()[0].evidence;
        delivery.sessionId = 'different-session';
        expect(read()[0].evidence).not.toBe(readbackBefore);
        expect(follow()).toEqual([expect.objectContaining({ id: delivery.id, sessionId: 'different-session' })]);
        blocked[0].work.id = origin;
        delivery.status = 'confirmed';
        expect(follow()).toBeUndefined();
        expect(history().slackDeliveries).toBeUndefined();
        delivery.status = 'uncertain';
        supersedeSlackDelivery(store, { originalDeliveryId: delivery.id, replacementDeliveryId: replacement.id, reason: 'Verified follow-up' });
        expect(history().slackDeliveries).toBeUndefined();
        expect(follow()).toBeUndefined();
        replacement.text = 'Changed after verification';
        expect(follow()).toEqual([expect.objectContaining({ id: delivery.id })]);
        expect(history().slackDeliveries).toEqual([expect.objectContaining({ id: delivery.id, status: 'uncertain' })]);
    } finally { log.close(); }
});

test('a foreign Slack confirmation leaves the local failed read-back receipt in investigation history', () => {
    const { store } = stopped('conversation');
    const [readback] = store.state.messages;
    const original = { ...readback, id: 'slack-original', requestId: 'slack-original', contextProject: 'foreign' };
    const receipt = { id: 'slack-readback-receipt', action: 'conversation-readback', target: original.id,
        verified: false, uncertain: true, detail: 'Read-back incomplete' };
    Object.assign(readback, { actionId: 'message:' + original.id, contextProject: store.project.id,
        error: 'Slack read-back did not match', receipts: [receipt] });
    const delivery: SlackDelivery = {
        id: 'slack-delivery', requestId: original.id, status: 'uncertain', targetType: 'person', targetId: 'U123',
        targetName: 'Fixture', workspaceId: 'T123', text: 'Synthetic only', channelId: '', messageTs: '',
        permalink: '', sessionId: '', createdAt: '', updatedAt: '', error: '',
    };
    store.state.messages.push(original);
    store.state.slackDeliveries = [delivery];
    const history = () => sourceHistory(store, undefined, undefined, undefined, readback);

    expect(history().slackDeliveries).toBeUndefined();
    delivery.status = 'confirmed';
    expect(history().slackDeliveries).toBeUndefined();
    expect(history().receipts).toEqual([{ stage: 'conversation', receipt }]);

    original.contextProject = store.project.id;
    expect(history().receipts).toEqual([]);
});

test('a recorded verification does not erase an independent retest obligation', () => {
    const { store, blocked, dir, commit } = stopped();
    const t = ticket();
    const owed: Finding = { id: 'REVIEW-001', summary: 'Confirm paging', expected: 'Next page', actual: 'Stops early', status: 'verified', attempts: 1 };
    t.stage = 'retest';
    t.findings = [owed, { ...owed, id: 'REVIEW-002' }];
    t.repairCycle = { owner: 'developer', findingAttempts: {}, attempts: 1, pendingFindingIds: [owed.id],
        sourceStage: 'code-review', sourceHead: t.commit, phase: 'verify' };
    store.state.tickets = [t];
    blocked[0].work = { ...blocked[0].work, kind: 'delivery', id: 'ticket:' + t.key };
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    const root = realpathSync(dir);
    const log = savedEvidence(root, root, store.project.repository, entry);
    try {
        const before = structuredClone(t);
        const facts = sourceFacts(store, entry.work, entry);
        const context = JSON.parse(caseContext(store, entry, facts, log));
        expect(context.retestFindingIds).toEqual([owed.id]);
        expect(context.findings).toEqual([]);
        expect(t).toEqual(before);
        t.repairCycle.pendingFindingIds = [];
        expect(read()[0].evidence).not.toBe(entry.evidence);
        expect(sourceFacts(store, entry.work, entry).history.retestFindingIds).toBeUndefined();
        t.repairCycle.pendingFindingIds = [owed.id];
        t.stage = 'publish';
        expect(sourceFacts(store, entry.work, entry).history.retestFindingIds).toBeUndefined();
    } finally { log.close(); }
});
