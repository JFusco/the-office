import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test, vi } from 'vitest';
import { createFixtureState } from '../../../browser/fixtures/office-data';
import { TicketDetail } from '../../../../src/work/TicketDetail';
import { TicketTimeline } from '../../../../src/work/timeline/TicketTimeline';
import type { TicketJob } from '../../../../src/shared';

test('a reused Azure pull request number does not link to another repository', () => {
    const { cec } = createFixtureState().snapshots;
    const pr = cec.azure.prs[0], ticket = { ...cec.tickets[0], prId: pr.id };
    pr.url = 'https://example.test/azure/inventory/42';
    const render = () => renderToStaticMarkup(createElement(TicketDetail, { snapshot: cec, ticket, act: vi.fn(), onOpen: vi.fn() }));
    expect(render()).toContain(pr.url);
    cec.azure.inventoryOrigin = { project: cec.project!.id, repository: 'example/replaced' };
    expect(render()).not.toContain(pr.url);
});

test('the GitHub ticket lane comes only from matching or historical inventory', () => {
    const { brain } = createFixtureState().snapshots;
    const ticket = brain.tickets[0];
    const project = brain.project!;
    const github = brain.github!;
    github.board = { title: 'Board', url: '', description: '', readme: '', observedAt: '', lanes: [], items: [], error: 'Board timed out' };
    const render = () => renderToStaticMarkup(createElement(TicketDetail, { snapshot: brain, ticket, act: vi.fn(), onOpen: vi.fn() }));
    github.inventoryOrigin = { project: project.id, repository: 'other/repository' };
    expect(render()).not.toContain('Project lane:');
    github.inventoryOrigin.repository = project.repository;
    expect(render()).toContain('Project lane:');
    expect(render()).toContain('last observation unavailable or stale');
    delete github.inventoryOrigin;
    expect(render()).toContain('Project lane:');
});

function drawer(detail: string, instruction?: string, source: 'queue' | 'scheduler' | 'local' = 'queue') {
    const { brain } = createFixtureState().snapshots;
    const ticket = brain.tickets[0];
    const job = { id: 'stop', key: ticket.key, stage: 'implement', status: 'blocked', pr: 0, prUrl: '', head: '', worktree: '', branch: '',
        steps: [], detail, requestedAt: '2026-11-10',
        ...(instruction && { parked: { published: true, reason: detail, instruction } }) } as unknown as TicketJob;
    brain.coordination = { ...brain.coordination!, jobs: [job] };
    brain.teamQueue = source === 'local' ? [] : [{ project: brain.project!.id, projectName: 'Brain', job }];
    brain.progression = source === 'scheduler' ? [{ work: { projectId: brain.project!.id, kind: 'delivery', id: job.id },
        stage: job.stage, rank: 0, enqueuedAt: job.requestedAt,
        eligibility: { state: 'blocked', reason: 'Blocked: Push refused.', owner: 'Morgan', nextCheckAt: null } }] : [];
    const timeline = renderToStaticMarkup(createElement(TicketTimeline, { snapshot: brain, ticket, job, reduced: true }));
    const detailView = renderToStaticMarkup(createElement(TicketDetail, { snapshot: brain, ticket, job, act: vi.fn(), onOpen: vi.fn() }));
    return { timeline, detailView, both: timeline + detailView };
}

test('a stopped GitHub ticket states its cause once in the drawer, then one Next line naming the owner', () => {
    const { timeline, both } = drawer('Error: Push refused.');
    expect(both.split('Push refused.').length - 1).toBe(1);
    expect(both).not.toContain('Error: Push refused.');
    expect(timeline.indexOf('Next owner: Morgan')).toBeGreaterThan(timeline.indexOf('Push refused.'));
    expect(timeline).not.toContain('Next up');
});

test('delivery evidence the timeline does not show stays in the Office delivery section', () => {
    const evidence = 'Run log: ' + 'step publish exited with status one after the registry refused the tarball '.repeat(8).trim() + '.';
    const { both, detailView } = drawer('Error: Push refused.\n' + evidence);
    expect(both.split('Push refused.').length - 1).toBe(1);
    expect(detailView).toContain('Evidence &amp; session details');
    expect(detailView).toContain('step publish exited');
});

test.each(['scheduler', 'queue', 'local'] as const)('the drawer shows each stopped-delivery sentence once from the %s snapshot', source => {
    const instruction = 'Inspect the saved job receipt.';
    const evidence = 'Run log: ' + 'the provider refused the package after the publish step tried to upload it '.repeat(8).trim() + '.';
    const { timeline, detailView, both } = drawer('Error: Push refused. ' + instruction + '\n' + evidence, instruction, source);
    expect(both.split('Push refused.')).toHaveLength(2);
    expect(both.split(instruction)).toHaveLength(2);
    expect(timeline).toContain('Next: Morgan · ' + instruction);
    expect(detailView).toContain(evidence);
});

test('the current intake cause stays above its next owner and the dated intake outcome remains', () => {
    const { brain } = createFixtureState().snapshots;
    const ticket = brain.tickets[0];
    const endedAt = '2026-10-28T15:49:00Z';
    const cause = 'Ownership visibility is unavailable. No source work started.';
    brain.teamQueue = [];
    brain.pmQueue = [];
    brain.events = [];
    brain.coordination = { ...brain.coordination!, jobs: [],
        listener: { ...brain.coordination!.listener, reviews: [{ id: 'ended', key: ticket.key, summary: ticket.summary,
            url: ticket.url, status: 'blocked', owner: 'Morgan', detail: cause, queuedAt: '', startedAt: '', endedAt }] } };
    const timeline = renderToStaticMarkup(createElement(TicketTimeline, { snapshot: brain, ticket, reduced: true }));
    expect(timeline.split(cause)).toHaveLength(2);
    expect(timeline.indexOf('Next owner: Morgan')).toBeGreaterThan(timeline.indexOf(cause));
    expect(timeline).toMatch(new RegExp('Intake · blocked</span><time datetime="' + endedAt + '"', 'i'));
});
