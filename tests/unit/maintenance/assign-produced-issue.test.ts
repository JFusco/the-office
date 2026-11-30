import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../delivery/support/fake-github';
import { assignProducedIssue } from '../../../server/maintenance/assign-produced-issue';
import { assignmentIntent } from '../../../server/github/assign-unowned-issue';
afterEach(cleanupFakes);

test.each(['matched', 'foreign author', 'wrong marker', 'wrong receipt', 'uncertain receipt'] as const)(
    'a newly created maintenance issue requires its original creation evidence: %s', async reason => {
        const f = fakeGitHub(), marker = 'Office maintenance proposal run-1 step 3';
        Object.assign(f.state.issue, { assignees: [], body: reason === 'wrong marker' ? marker + '1' : marker,
            user: { login: reason === 'foreign author' ? 'UnrelatedAuthor' : 'JFusco' } });
        const receipt = { id: 'creation', action: 'create-issue', target: reason === 'wrong receipt' ? 'other' : f.state.issue.html_url,
            verified: true, uncertain: reason === 'uncertain receipt', detail: 'Created' };
        const result = assignProducedIssue(f.store, f.execute, { number: 5, human: 'Receiver', marker, receipts: [receipt], current: () => true });
        if (reason === 'matched') {
            await expect(result).resolves.toEqual(['Receiver']);
            expect(f.store.getEffect(assignmentIntent(f.store, 5))).toMatchObject({ status: 'verified', payload: { assignees: ['Receiver'] } });
        } else {
            await expect(result).rejects.toThrow();
            expect(f.store.getEffect(assignmentIntent(f.store, 5))).toBeFalsy();
            expect(f.state.issue.assignees).toEqual([]);
        }
    });
