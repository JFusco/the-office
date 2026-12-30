import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../../server/store/store';
import { projectOutbox, syncOutbox } from '../../../../server/conversations/outbox';
import { projectById } from '../../../../server/office/projects';
import { ProjectWork } from '../../../../src/work/ProjectWork';
import { TeamUpdates } from '../../../../src/work/TeamUpdates';
import { providerWall } from '../../../../src/scene/provider-wall';
import { GitHubPanel } from '../../../../src/work/GitHubPanel';
import { ServiceHealthPanel } from '../../../../src/health/ServiceHealthPanel';
import { Outbox } from '../../../../src/conversations/Outbox';
import { providerNotice } from '../../../../src/work/ProviderObservation';
import { outboxSummary } from '../../../../src/conversations/outbox-summary';
import { conversationRecheck } from '../../../../src/conversations/recheck';
import { coordination } from '../../../../server/scheduling/coordination';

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
    snapshot.coordination = coordination();
    snapshot.github.error = 'HTTP 401 Bad credentials';
    snapshot.github.directFailure = { project: original.id, repository: original.repository, id: 'original-check' };
    syncOutbox(snapshot);
    const credential = structuredClone(providerNotice(snapshot)!);
    const topic = { role: 'pm' as const, ticket: '', actionId: 'github' };
    expect(credential.status).toBe('open');
    expect(outboxSummary(snapshot).count).toBe(1);
    expect(conversationRecheck(snapshot, topic)?.kind).toBe('github');
    for (const project of [projectById('cms-field-vocabulary'), { ...original, repository: 'different/repository' }]) {
        snapshot.project = project;
        expect(projectOutbox(snapshot).some(item => item.id === 'github')).toBe(false);
        syncOutbox(snapshot);
        expect(snapshot.outbox.find(item => item.id === 'github')).toEqual(credential);
        expect(providerNotice(snapshot)).toBeUndefined();
        expect(outboxSummary(snapshot).count).toBe(0);
        expect(conversationRecheck(snapshot, topic)).toBeUndefined();
        const work = renderToStaticMarkup(createElement(GitHubPanel, { snapshot, busy: false, act: () => {} }));
        expect(work).not.toContain('HTTP 401 Bad credentials');
        expect(renderToStaticMarkup(createElement(Outbox, { snapshot, sendMessage: async () => {} }))).not.toContain(credential.title);
    }
    snapshot.project = original;
    expect(providerNotice(snapshot)).toEqual(credential);
    expect(conversationRecheck(snapshot, topic)?.kind).toBe('github');
});

test('work views and the wall withhold a foreign inventory and restore it with its original selection', () => {
    const snapshot = initialSnapshot();
    const project = snapshot.project = projectById('brain');
    const observedAt = '2026-11-24T14:10:00Z';
    snapshot.serverTime = '2026-11-24T14:11:00Z';
    snapshot.github = {
        status: 'idle', observedAt, error: '', issues: [],
        directObservation: { project: project.id, repository: project.repository, observedAt },
        prs: [{ number: 1, title: 'Observed PR', state: 'open', draft: false, author: '', head: '', base: '',
            url: '', mergedAt: '', mergeable: null, reviews: [], checks: [] }],
        runs: [{ id: 1, name: 'Observed run', status: 'completed', conclusion: 'success', head: '', branch: '',
            event: '', attempt: 1, url: '', createdAt: observedAt, updatedAt: observedAt, startedAt: observedAt }],
        board: { title: 'Observed board', url: '', description: '', readme: '', observedAt, error: '',
            lanes: ['Observed lane'], items: [] },
    };
    snapshot.coordination = coordination();
    snapshot.coordination.listener.reviews = [{ key: 'GH-1', summary: 'Office work', status: 'queued', detail: '', queuedAt: observedAt }] as
        typeof snapshot.coordination.listener.reviews;
    const github = () => renderToStaticMarkup(createElement(GitHubPanel, { snapshot, busy: false, act: () => {} }));
    const board = () => renderToStaticMarkup(createElement(ProjectWork, { snapshot, onOpen: () => {} }));
    const team = () => renderToStaticMarkup(createElement(TeamUpdates, { snapshot, onOpen: () => {} }));
    const matching = () => {
        expect(github()).toContain('Observed PR');
        expect(github()).toContain('Observed run');
        expect(github()).toContain('Last observed Nov 24, 2026 at 9:10:00 AM EST');
        expect(board()).toContain('1 open PRs');
        expect(board()).toContain('Observed lane');
        expect(team()).toContain('Project progress checked Nov 24, 2026 at 9:10:00 AM EST');
        expect(providerWall(snapshot)).toMatchObject({ status: 'Connected', buildCount: 1, prCount: 1 });
    };
    matching();
    for (const selection of [projectById('cms-field-vocabulary'), { ...project, repository: 'other/repository' }]) {
        snapshot.project = selection;
        expect(github()).not.toMatch(/Observed PR|Observed run|Last observed/);
        expect(board()).toContain('0 open PRs');
        expect(board()).not.toContain('Observed lane');
        expect(team()).toContain('Project progress not yet verified');
        expect(providerWall(snapshot)).toMatchObject({ status: 'No data', buildCount: 0, prCount: 0 });
    }
    snapshot.project = project;
    matching();
    delete snapshot.github.directObservation;
    matching();
});
