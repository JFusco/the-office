import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { projectOutbox } from '../../../server/conversations/outbox';
import { legacyPRInventoryCountError } from '../../../server/github/pr-inventory-error';
import type { HumanAction } from '../../../src/shared';

afterEach(cleanupFakes);

test.each([
    ['Error: HTTP 401', 'Restore the GitHub connection'],
    ['Error: Bad credentials', 'Restore the GitHub connection'],
    ['Error: error connecting to api.github.com', 'Check GitHub connectivity'],
    ['Error: HTTP 403', 'GitHub observation is unavailable'],
    ['Error: HTTP 403 API rate limit exceeded', 'GitHub observation is unavailable'],
    ['Error: request timeout', 'GitHub observation is unavailable'],
    ['Error: unexpected response', 'GitHub observation is unavailable'],
])('projects %s as %s and preserves the recorded reason', (error, title) => {
    const { store } = fakeGitHub();
    store.state.github = { status: 'blocked', error, observedAt: '', issues: [], prs: [], runs: [] };
    expect(projectOutbox(store.state).find(action => action.id === 'github')).toMatchObject({ title, detail: error, nextAction: expect.any(String) });
});

test('resolved legacy history gains historical action copy with its original timestamps', () => {
    const { store } = fakeGitHub();
    const history: HumanAction = { id: 'github', status: 'resolved', title: 'Restore the GitHub connection', role: 'pm',
        detail: legacyPRInventoryCountError, ticket: '', url: '', createdAt: '2026-12-03T21:32:44.395Z', updatedAt: '2026-12-03T21:34:04.515Z' };
    store.state.outbox = [history];
    expect(projectOutbox(store.state).find(action => action.id === 'github')).toEqual({
        ...history, title: 'GitHub PR inventory recovered', nextAction: 'A normal GitHub poll published a verified snapshot.',
    });
    expect(history.title).toBe('Restore the GitHub connection');
});

test('an IT project-progress follow-up keeps ownership of the active source error', () => {
    const { store } = fakeGitHub();
    store.state.github = { status: 'blocked', observationFailure: 'pr-inventory', error: legacyPRInventoryCountError, observedAt: '', issues: [], prs: [], runs: [] };
    store.state.it = { reports: [{ followUps: [{ id: 'project-progress', owner: 'IT' }] }] } as typeof store.state.it;
    expect(projectOutbox(store.state).find(action => action.id === 'github')).toBeUndefined();
});
