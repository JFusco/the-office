import { afterEach, expect, test } from 'vitest';
import { completedClosure } from '../../../../../server/delivery/recovery/owner-completion/completed-closure';
import { cleanupFakes } from '../../support/fake-github';
import { closedVerdict } from './fixture';

afterEach(cleanupFakes);

test('a completed closure of the job\'s own issue is the decision', async () => {
    const { f, job } = closedVerdict();
    await expect(completedClosure(f.delivery, job)).resolves.toEqual({ issue: f.issueUrl, closedAt: '2026-12-05T21:12:50Z' });
    expect(f.state.mutations).toEqual([]);
});

test.each([
    ['open', { state: 'open', state_reason: null }],
    ['reopened', { state: 'open', state_reason: 'reopened' }],
    ['closed as not planned', { state: 'closed', state_reason: 'not_planned' }],
    ['closed as a duplicate', { state: 'closed', state_reason: 'duplicate' }],
])('an issue that is %s decides nothing', async (_name, state) => {
    const { f, job } = closedVerdict();
    Object.assign(f.state.issue, state);
    await expect(completedClosure(f.delivery, job)).resolves.toBeUndefined();
});

test.each([
    ['another number', { number: 6 }],
    ['another repository', { html_url: 'https://github.com/other/repository/issues/5' }],
    ['a pull request', { pull_request: {} }],
])('a read that returns %s is not this issue', async (_name, fault) => {
    const { f, job } = closedVerdict();
    Object.assign(f.state.issue, fault);
    await expect(completedClosure(f.delivery, job)).rejects.toThrow('Missing canonical issue read-back.');
});
