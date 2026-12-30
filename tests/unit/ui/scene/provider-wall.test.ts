import { expect, test } from 'vitest';
import { projectById } from '../../../../server/office/projects';
import { initialSnapshot } from '../../../../server/store/store';
import { providerWall } from '../../../../src/scene/provider-wall';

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
