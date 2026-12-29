import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { projectOutbox, syncOutbox } from '../../../../server/conversations/outbox';
import { projectById } from '../../../../server/office/projects';
import { ProjectWork } from '../../../../src/work/ProjectWork';
import { GitHubPanel } from '../../../../src/work/GitHubPanel';
import { ServiceHealthPanel } from '../../../../src/health/ServiceHealthPanel';
import { Outbox } from '../../../../src/conversations/Outbox';
import { providerNotice } from '../../../../src/work/ProviderObservation';
import { outboxSummary } from '../../../../src/conversations/outbox-summary';

test('health, work, Outbox and badge show the same stale inventory without a duplicate question', () => {
    const snapshot = initialSnapshot();
    snapshot.project = projectById('brain');
    snapshot.github = { status: 'blocked', issues: [], runs: [], prs: [], observedAt: '2026-11-24T14:10:00Z', error: 'Request timed out.' };
    snapshot.outbox = projectOutbox(snapshot, new Date('2026-11-24T14:11:00Z'));
    const observation = providerNotice(snapshot)!;
    const health = (project: string) => renderToStaticMarkup(createElement(ServiceHealthPanel, { project, observation }));
    const work = renderToStaticMarkup(createElement(GitHubPanel, { snapshot, busy: false, act: () => {} }));
    const outbox = renderToStaticMarkup(createElement(Outbox, { snapshot, sendMessage: async () => {} }));
    const board = renderToStaticMarkup(createElement(ProjectWork, { snapshot, onOpen: () => {} }));
    for (const html of [work, health('brain'), outbox, board]) {
        expect(html).toContain('GitHub timed out');
        expect(html).toContain('Last successful check Nov 24, 2026 at 9:10:00 AM EST.');
        expect(html).not.toContain('Restore the GitHub connection');
    }
    expect(outboxSummary(snapshot).count).toBe(0);
    expect(health('other')).not.toContain('GitHub timed out');
    const original = snapshot.project;
    snapshot.github.error = 'HTTP 401 Bad credentials';
    syncOutbox(snapshot);
    const credential = structuredClone(providerNotice(snapshot)!);
    expect(credential.status).toBe('open');
    expect(outboxSummary(snapshot).count).toBe(1);
    Object.assign(snapshot.github, { status: 'idle', error: '', observedAt: '2026-11-24T14:12:00Z' });
    for (const project of [projectById('cms-field-vocabulary'), { ...original, repository: 'different/repository' }]) {
        snapshot.project = project;
        expect(projectOutbox(snapshot).some(item => item.id === 'github')).toBe(false);
        syncOutbox(snapshot);
        expect(snapshot.outbox.find(item => item.id === 'github')).toEqual(credential);
        expect(providerNotice(snapshot)).toBeUndefined();
        expect(outboxSummary(snapshot).count).toBe(0);
        expect(renderToStaticMarkup(createElement(Outbox, { snapshot, sendMessage: async () => {} }))).not.toContain(credential.title);
    }
    snapshot.project = original;
    expect(providerNotice(snapshot)).toEqual(credential);
});
