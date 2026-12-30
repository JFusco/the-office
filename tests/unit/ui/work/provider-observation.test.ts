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
import { AzureOperations } from '../../../../src/work/AzureOperations';
import { ServiceHealthPanel } from '../../../../src/health/ServiceHealthPanel';
import { Outbox } from '../../../../src/conversations/Outbox';
import { providerNotice } from '../../../../src/work/ProviderObservation';
import { outboxSummary } from '../../../../src/conversations/outbox-summary';
import { conversationRecheck } from '../../../../src/conversations/recheck';
import { coordination } from '../../../../server/scheduling/coordination';
import { Mailbox } from '../../../../src/work/Mailbox';
import { boardReadFailure } from '../../../../server/github/board-read-failure';
import { createFixtureState } from '../../../browser/fixtures/office-data';
import type { HarnessRequest, ITFollowUp, StageResult } from '../../../../src/shared';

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
    snapshot.intake.lastChecked = observedAt;
    const mailbox = () => renderToStaticMarkup(createElement(Mailbox, { snapshot, busy: false, act: () => {}, onSelect: () => {} }));
    const matching = () => {
        expect(mailbox()).toContain('Last checked');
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
        expect(mailbox()).not.toContain('Last checked');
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

test.each(['active', 'completed'] as const)('an Azure %s PR only drives a decision for matching or historical inventory', status => {
    const { cec: snapshot } = createFixtureState().snapshots;
    const ticket = snapshot.tickets[0], pr = snapshot.azure.prs[0], build = snapshot.azure.builds[0];
    const at = new Date('2026-11-24T14:11:00Z');
    const project = snapshot.project!;
    snapshot.tickets = [ticket];
    snapshot.outbox = [];
    snapshot.coordination = coordination();
    Object.assign(ticket, { stage: 'ready-for-staging', activity: 'waiting', blocker: '', prId: pr.id,
        results: { 'ready-for-staging': { outcome: 'passed' } as StageResult } });
    Object.assign(pr, { status, mergeCommit: 'merge-commit' });
    Object.assign(build, { commit: pr.mergeCommit, result: 'failed' });
    snapshot.azure.error = '';
    const decisions = () => {
        snapshot.outbox = projectOutbox(snapshot, at);
        return snapshot.outbox.filter(row => row.status === 'open' && /^(merge|deployment):/.test(row.id)).map(row => row.id);
    };
    snapshot.azure.inventoryOrigin = { project: project.id, repository: 'other/azure' };
    expect(decisions()).toEqual([]);
    const baseline = outboxSummary(snapshot).count;
    const id = (status === 'active' ? 'merge:' : 'deployment:') + ticket.key;
    snapshot.azure.inventoryOrigin.repository = project.repository;
    expect(decisions()).toEqual([id]);
    expect(outboxSummary(snapshot).count).toBe(baseline + 1);
    delete snapshot.azure.inventoryOrigin;
    expect(decisions()).toEqual([id]);
    expect(outboxSummary(snapshot).count).toBe(baseline + 1);
});

test.each([
    ['HTTP 403', false], ['HTTP 403: token missing a project scope', true], ['HTTP 403: rate limit exceeded', false],
] as const)('board diagnostic "%s" only advises credential refresh when supported', (error, advice) => {
    const snapshot = initialSnapshot(), project = snapshot.project = projectById('brain');
    const observedAt = '2026-11-24T14:10:00Z', savedError = boardReadFailure(new Error(error));
    snapshot.github = { status: 'idle', error: '', observedAt, issues: [], prs: [], runs: [],
        board: { title: 'Board', url: '', description: '', readme: '', lanes: [], items: [], observedAt, error: savedError } };
    snapshot.outbox = projectOutbox(snapshot, new Date('2026-11-24T14:11:00Z'));
    const observation = providerNotice(snapshot)!;
    for (const html of [
        renderToStaticMarkup(createElement(ServiceHealthPanel, { project: project.id, observation })),
        renderToStaticMarkup(createElement(GitHubPanel, { snapshot, busy: false, act: () => {} })),
        renderToStaticMarkup(createElement(Outbox, { snapshot, initialId: 'github', sendMessage: async () => {} })),
    ]) {
        expect(html).toContain('HTTP 403');
        expect(html.includes('gh auth refresh')).toBe(advice);
        if (error.includes('rate limit')) expect(html).toContain('rate limit to clear');
    }
    expect(snapshot.github.board!.error).toBe(savedError);
});

test('a replacement credential failure does not inherit the prior IT summary', () => {
    const snapshot = initialSnapshot(), project = snapshot.project = projectById('brain');
    const now = new Date(), at = now.toISOString();
    snapshot.github = { status: 'blocked', error: 'HTTP 401 Bad credentials', observedAt: '', issues: [], prs: [], runs: [],
        directFailure: { project: project.id, repository: project.repository, id: 'replacement' } };
    const followUp: ITFollowUp = { id: 'project-progress', owner: 'Morgan', detail: 'Original follow-up' };
    snapshot.it = { projectId: project.id, checkedAt: at, nextCheckAt: '', status: 'needs-attention', services: [],
        followUps: [followUp], recoveries: { 'project-progress': { attempts: 3, nextAt: '', status: 'needs-human', detail: 'Old timeout' } },
        reports: [{ id: 'previous', at, status: 'needs-attention', summary: 'Previous diagnostics', actions: [], followUps: [followUp], notified: [], fingerprint: '' }] };
    snapshot.outbox = projectOutbox(snapshot, now);
    const observation = providerNotice(snapshot)!;
    const render = (value: typeof observation) => renderToStaticMarkup(createElement(ServiceHealthPanel, { project: project.id, liveIT: snapshot.it, observation: value }));
    expect(observation.observation).toMatchObject({ needsYou: true });
    expect(render(observation)).toContain('Restore the GitHub connection');
    expect(render(observation)).not.toMatch(/Ellis and Morgan own|No login action is requested from you/);
    expect(render(observation)).toContain('Previous diagnostics');
    expect(render({ ...observation, observation: { ...observation.observation!, owner: 'Morgan', needsYou: false } })).toContain('Team follow-up');
});

test('an Azure timeout on a new repository keeps the older inventory with its own repository', () => {
    const snapshot = initialSnapshot();
    const a = projectById('cec'), b = { ...a, repository: 'example/other-azure' };
    snapshot.project = b;
    const observedAt = '2026-11-24T14:10:00Z';
    snapshot.serverTime = '2026-11-24T14:11:00Z';
    snapshot.coordination = coordination();
    snapshot.coordination.listener.reviews = [{ key: 'CEC-1', summary: 'Office work', status: 'queued', detail: '', queuedAt: observedAt }] as
        typeof snapshot.coordination.listener.reviews;
    snapshot.azure = { ...snapshot.azure,
        observedAt, inventoryOrigin: { project: a.id, repository: a.repository },
        readOrigin: { project: b.id, repository: b.repository }, error: 'Azure timed out',
        builds: [{ id: 7, name: 'Old build', branch: 'main', status: 'completed', timingError: 'Old timing error',
            stages: [], result: 'succeeded', commit: '', url: '' }],
        prs: [{ id: 9, title: 'Old pull request', status: 'active', source: 'example', target: 'main', policies: [],
            draft: false, mergeCommit: '', commit: '', url: '' }],
        deployed: [{ environment: 'Old deployment', observedAt, image: '', revision: '', url: '' }],
    };
    syncOutbox(snapshot);
    const work = () => renderToStaticMarkup(createElement(AzureOperations, {
        snapshot, busy: false, act: () => {}, selection: { kind: 'azure' }, onClose: () => {},
        onSelect: () => {}, sendMessage: async () => {}, reduced: false, onOpenProject: () => {},
    }));
    const board = () => renderToStaticMarkup(createElement(ProjectWork, { snapshot, onOpen: () => {} }));
    const team = () => renderToStaticMarkup(createElement(TeamUpdates, { snapshot, onOpen: () => {} }));
    expect(providerWall(snapshot)).toMatchObject({ buildCount: 0, prCount: 0 });
    expect(work()).not.toMatch(/Old build|Old pull request|Old deployment|Old timing error/);
    expect(board()).toContain('0 open PRs');
    expect(team()).toContain('No successful check is recorded.');
    expect(providerNotice(snapshot)?.observation).toMatchObject({ observedAt: '', repository: b.repository });
    expect(providerNotice(snapshot)?.observation?.pendingTimings).toBeUndefined();
    snapshot.outbox = [];
    expect(team()).toContain('Project progress not yet verified');
    snapshot.project = a;
    expect(providerWall(snapshot)).toMatchObject({ status: 'Connected', buildCount: 1, prCount: 1 });
    expect(work()).toContain('Old build');
    expect(work()).toContain('Old pull request');
    expect(work()).toContain('Old deployment');
    expect(board()).toContain('1 open PRs');
    expect(team()).toContain('Project progress checked');
});

test('Azure only shows credentials and recent read outcomes for the originating repository', () => {
    const snapshot = initialSnapshot();
    const a = snapshot.project = projectById('cec');
    const b = { ...a, repository: 'example/other-azure' };
    const error = 'HTTP 401 Azure credentials expired';
    const request = (project: typeof a, id: string, outcome: 'fresh' | 'failed'): HarnessRequest => ({
        action: 'refresh', status: 'completed', lane: 'operations', key: '', head: '', detail: '', id,
        requestedAt: '2026-11-24T14:10:00Z', providerRefresh: { project: project.id, provider: 'azure', repository: project.repository },
        observation: { outcome, request: id, claim: id, prior: null, observedAt: outcome === 'fresh' ? '2026-11-24T14:12:00Z' : null },
    });
    snapshot.coordination = coordination();
    snapshot.coordination.requests = [request(a, 'failed-a', 'failed')];
    Object.assign(snapshot.azure, { status: 'blocked', error, failedRefreshId: 'failed-a' });
    snapshot.outbox = projectOutbox(snapshot, new Date('2026-11-24T14:11:00Z'));
    const saved = structuredClone(providerNotice(snapshot)!);
    const health = () => renderToStaticMarkup(createElement(ServiceHealthPanel, { project: a.id, observation: providerNotice(snapshot) }));
    const work = () => renderToStaticMarkup(createElement(AzureOperations, {
        snapshot, busy: false, act: () => {}, selection: { kind: 'azure' }, onClose: () => {},
        onSelect: () => {}, sendMessage: async () => {}, reduced: false, onOpenProject: () => {},
    }));
    const outbox = () => renderToStaticMarkup(createElement(Outbox, { snapshot, sendMessage: async () => {} }));
    expect(saved.title).toBe('Restore the Azure connection');
    expect(outboxSummary(snapshot).count).toBe(1);
    for (const html of [work(), health(), outbox()]) expect(html).toContain(saved.title);

    snapshot.project = b;
    syncOutbox(snapshot);
    expect(snapshot.outbox).toContainEqual(saved);
    expect(providerNotice(snapshot)).toBeUndefined();
    expect(outboxSummary(snapshot).count).toBe(0);
    expect(providerWall(snapshot).status).not.toBe('Needs attention');
    for (const html of [work(), health(), outbox()]) {
        expect(html).not.toContain(saved.title);
        expect(html).not.toContain(error);
    }

    snapshot.project = a;
    expect(providerNotice(snapshot)).toEqual(saved);
    snapshot.project = b;
    delete snapshot.azure.failedRefreshId;
    snapshot.azure.readOrigin = { project: b.id, repository: b.repository };
    expect(providerWall(snapshot).status).toBe('Needs attention');
    expect(work()).toContain(error);
    syncOutbox(snapshot);
    expect(providerNotice(snapshot)?.observation?.repository).toBe(b.repository);

    const fresh = request(b, 'fresh-b', 'fresh');
    snapshot.coordination.requests.push(fresh);
    Object.assign(snapshot.azure, { status: 'idle', error: '', observedAt: fresh.observation!.observedAt });
    snapshot.project = a;
    expect(projectOutbox(snapshot, new Date('2026-11-24T14:13:00Z')).find(row => row.id === 'azure')).toEqual(saved);
});
