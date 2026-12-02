import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { GitHubPanel } from '../../../../src/work/GitHubPanel';

test.each([
    ['delivery-only', 'No daily checkpoint scheduled'],
    ['accessibility-standards', 'Daily · 4:00 PM America/New_York'],
])('the %s maintenance drawer shows its saved schedule alongside the run history', (id, schedule) => {
    const snapshot = initialSnapshot();
    snapshot.project = { id, name: id, provider: 'github', repo: '/fixture', repository: `fixture/${id}`, target: 'main' };
    snapshot.intake.schedule = schedule;
    const html = renderToStaticMarkup(createElement(GitHubPanel, { snapshot, act: () => {}, busy: false }));
    expect(html).toContain(schedule);
    expect(html).toContain('No maintenance runs yet.');
});
