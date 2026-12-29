import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { projectOutbox } from '../../../server/conversations/outbox';
import { legacyPRInventoryCountError } from '../../../server/github/pr-inventory-error';
import type { HumanAction } from '../../../src/shared';

afterEach(cleanupFakes);

test.each([
    ['Error: HTTP 401', 'Restore the GitHub connection'],
    ['Error: Bad credentials', 'Restore the GitHub connection'],
    ['Error: error connecting to api.github.com', 'The Office could not reach GitHub'],
    ['Error: HTTP 403', 'GitHub data could not be refreshed'],
    ['Error: HTTP 403 API rate limit exceeded', 'GitHub data could not be refreshed'],
    ['Error: request timeout', 'GitHub timed out'],
    ['Error: unexpected response', 'GitHub data could not be refreshed'],
])('projects %s as %s and preserves the recorded reason', (error, title) => {
    const { store } = fakeGitHub();
    store.state.github = { status: 'blocked', error, observedAt: '', issues: [], prs: [], runs: [] };
    expect(projectOutbox(store.state).find(action => action.id === 'github')).toMatchObject({ title, detail: expect.stringContaining(error), nextAction: expect.any(String) });
});

test('historical resolution with no successful observation makes no claim of recovery', () => {
    const { store } = fakeGitHub();
    const history: HumanAction = { id: 'github', status: 'resolved', title: 'Restore the GitHub connection', role: 'pm',
        detail: legacyPRInventoryCountError, ticket: '', url: '', createdAt: '2026-12-03T21:32:44.395Z', updatedAt: '2026-12-03T21:34:04.515Z' };
    store.state.outbox = [history];
    expect(projectOutbox(store.state).find(action => action.id === 'github')).toMatchObject({
        status: 'watching', title: 'GitHub data is still unverified', observation: { state: 'unknown' },
        nextAction: 'The latest check has no verified result.', updatedAt: history.updatedAt, createdAt: history.createdAt,
    });
    expect(history.title).toBe('Restore the GitHub connection');
});

test('a historical IT report alone cannot hide the active source error or claim retry ownership', () => {
    const { store } = fakeGitHub();
    store.state.github = { status: 'blocked', observationFailure: 'pr-inventory', error: legacyPRInventoryCountError, observedAt: '', issues: [], prs: [], runs: [] };
    store.state.it = { reports: [{ followUps: [{ id: 'project-progress', owner: 'IT' }] }] } as typeof store.state.it;
    const action = projectOutbox(store.state).find(action => action.id === 'github')!;
    expect(action.status).not.toBe('resolved');
    expect(action.nextAction).not.toMatch(/Ellis|Morgan|retry at/);
});
