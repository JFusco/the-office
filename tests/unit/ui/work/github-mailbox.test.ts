import { expect, test } from 'vitest';
import { projectById } from '../../../../server/office/projects';
import { initialSnapshot } from '../../../../server/store/store';
import { pendingGitHubMailbox } from '../../../../src/work/github-mailbox';

test('only a matching inventory observation can replace a held mailbox failure', () => {
    const state = initialSnapshot();
    const project = state.project = projectById('brain');
    state.serverTime = '2026-11-24T14:13:00Z';
    const identity = { project: project.id, repository: project.repository };
    state.intake = { ...state.intake, status: 'blocked', error: 'Timeout',
        githubFailure: { ...identity, since: '2026-11-24T14:10:00Z' } };
    expect(pendingGitHubMailbox(state)).toBe(true);
    const observedAt = '2026-11-24T14:12:00Z';
    state.github = { status: 'idle', error: '', observedAt, runs: [], prs: [], issues: [] };
    state.github.directObservation = { ...identity, observedAt, repository: 'other/project' };
    expect(pendingGitHubMailbox(state)).toBe(true);
    state.github.directObservation = { ...identity, observedAt };
    expect(pendingGitHubMailbox(state)).toBe(false);
    delete state.github.directObservation;
    for (const time of ['invalid', '2026-11-24T14:09:00Z', '2026-11-24T14:15:00Z']) {
        state.github.observedAt = time;
        expect(pendingGitHubMailbox(state)).toBe(true);
    }
    state.github.observedAt = observedAt;
    expect(pendingGitHubMailbox(state)).toBe(false);
});
