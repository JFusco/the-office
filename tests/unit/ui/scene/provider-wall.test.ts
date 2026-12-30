import { expect, test } from 'vitest';
import { projectById } from '../../../../server/office/projects';
import { initialSnapshot } from '../../../../server/store/store';
import { providerWall } from '../../../../src/scene/provider-wall';

test('a missing Azure snapshot shows no data while older inventory without an origin is still readable', () => {
    const state = initialSnapshot();
    state.project = projectById('cec');
    const saved = state.azure;
    Reflect.deleteProperty(state, 'azure');
    expect(providerWall(state)).toMatchObject({ status: 'No data', buildCount: 0, prCount: 0 });
    state.azure = { ...saved, observedAt: '2026-11-24T14:10:00Z' };
    expect(providerWall(state).status).toBe('Connected');
});

test('a GitHub warning belongs to the project and repository that reported it', () => {
    const state = initialSnapshot();
    const project = state.project = projectById('brain');
    state.github = { status: 'blocked', error: 'Bad credentials', observedAt: '', issues: [], prs: [], runs: [] };
    expect(providerWall(state).status).toBe('Needs attention');
    state.github.directFailure = { project: project.id, repository: project.repository, id: 'original-check' };
    for (const selected of [projectById('cms-field-vocabulary'), { ...project, repository: 'other/repo' }]) {
        state.project = selected;
        expect(providerWall(state).status).toBe('No data');
    }
    state.project = project;
    expect(providerWall(state).status).toBe('Needs attention');
});
