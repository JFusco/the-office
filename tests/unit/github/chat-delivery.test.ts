import { expect, test } from 'vitest';
import { githubFollowupPrompt } from '../../../server/github/github-context';
import { chatDelivery } from '../../../server/github/chat-delivery';
import type { BoardUpdate, TeamMessage, TicketJob } from '../../../src/shared';
import { decision } from '../jira-azure/parking/fixtures';
import { fixture } from '../features/test-store';

test('GitHub chat keeps an old unsettled step and distinguishes the authorized head from the live candidate', () => {
    const f = fixture();
    try {
        const job: TicketJob = { id: 'job', key: 'GH-1', stage: 'review', status: 'blocked', pr: 1, prUrl: '', head: 'b'.repeat(40),
            mergeAuthorization: { head: 'a'.repeat(40), at: 'yesterday' }, mergeApprovalRequired: true,
            branch: '', worktree: '', detail: 'Needs review', requestedAt: '', steps: [
                { stage: 'review', result: decision('', { receipts: [{ id: 'old-write', action: 'publish', target: 'issue', verified: false, uncertain: false, detail: 'missing' }] }) },
                { stage: 'review', result: decision('', { findings: [{ id: 'F1', summary: 'unsettled', expected: 'A', actual: 'B', status: 'open', attempts: 1 }] }) },
                { stage: 'review', result: decision('', { outcome: 'passed', summary: 'settled discussion' }) },
                { stage: 'review', result: decision('', { commit: 'b'.repeat(40) }) }] };
        f.store.state.coordination!.jobs = [job];
        const move: BoardUpdate = { stage: 'implement', head: 'a'.repeat(40), project: 'project', item: 'card', field: 'lane',
            option: 'ready', target: 'Ready', at: 'yesterday', status: 'uncertain', uncertainEffect: 'card-effect',
            detail: 'Move requires reconciliation', readBack: { outcome: 'not-at-target', observed: 'review', at: 'today' } };
        const pending: BoardUpdate = { ...move, item: 'pending-card', status: 'pending', readBack: undefined, uncertainEffect: undefined };
        job.boardUpdates = [move, pending, { ...move, item: 'closed-card', status: 'verified' }];
        const before = structuredClone(job);
        const message = { id: 'current', ticket: job.key, actionId: '', from: 'human', body: 'Can this be merged?' } as TeamMessage;
        const prompt = githubFollowupPrompt(f.store, 'pm', message, '');
        expect(prompt).toContain(JSON.stringify(chatDelivery(job)));
        expect(chatDelivery(job).boardUpdates).toEqual([move, pending]);
        for (const value of [job.head, job.mergeAuthorization!.head, '"mergeApprovalRequired":true', 'old-write', 'F1']) expect(prompt).toContain(value);
        expect(prompt).not.toContain('settled discussion');
        expect(prompt).not.toContain('closed-card');
        expect(prompt).toContain('read-only for external services');
        expect(job).toEqual(before);
    } finally { f.close(); }
});
