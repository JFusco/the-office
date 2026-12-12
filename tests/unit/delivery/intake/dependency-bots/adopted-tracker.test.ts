import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, CREATED, REPOSITORY } from '../../support/fake-github';
import { adoptedTrackerHandoff, settledTrackerLink } from '../../../../../server/delivery/intake/dependency-bots/adopted-tracker';
import { promotionBase } from '../../../../../server/delivery/intake/backlog-promotion-ledger';
import type { AssignedIssue, DependabotAdoption, EffectIntent, TicketJob } from '../../../../../src/shared';

afterEach(cleanupFakes);

/** A synthetic tracker #5 for bot PR #121 that GitHub's link workflow moved to In progress under triage. */
function tracker(bot?: DependabotAdoption['bot']) {
    const f = fakeGitHub(), state = f.store.state.coordination!;
    state.enabled = true;
    state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
    const record: DependabotAdoption = { id: 'adoption', status: 'adopted', issue: 5, pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`,
        title: 'chore(deps): bump synthetic', detail: '', at: CREATED, ...(bot && { bot }) };
    state.adoptions = [record];
    const issue: AssignedIssue = { key: 'GH-5', url: f.issueUrl, summary: '[Task] Merge update #121', assignee: 'JFusco', assignees: ['JFusco'],
        status: 'open', statusId: '', updated: CREATED, type: 'GitHub issue', subtask: false, pickupStatus: 'In progress',
        pickupBoard: { project: 'project', item: 'issue-card', field: 'status', option: 'progress', revision: JSON.stringify(['value-issue-card', CREATED]) } };
    return { f, state, record, issue, check: (row = issue, pr = 121) => adoptedTrackerHandoff(f.store, row, pr) };
}

function effect(id: string, work: EffectIntent['work'], status: EffectIntent['status'], attemptId = id): EffectIntent {
    return { id, work, attemptId, operation: 'github-project-status', target: 'project:issue-card', authorization: 'office-harness',
        payload: {}, expectedState: {}, status, createdAt: CREATED, dispatchedAt: status === 'prepared' ? '' : CREATED,
        verifiedAt: status === 'verified' ? CREATED : '', elapsedMs: null, error: '', receipt: null };
}

test.each([undefined, 'pin-courier'] as const)('the one adopted %s tracker In progress with a human owner is its own handoff', bot => {
    const x = tracker(bot);
    expect(x.check()).toBe(true);
});

test.each([
    ['triage is off', (x: ReturnType<typeof tracker>) => { delete x.state.triage; }],
    ['triage is disabled', (x: ReturnType<typeof tracker>) => { x.state.triage!.enabled = false; }],
    ['the card is in Backlog', (x: ReturnType<typeof tracker>) => { x.issue.pickupStatus = 'Backlog'; }],
    ['the card is in Ready', (x: ReturnType<typeof tracker>) => { x.issue.pickupStatus = 'Ready'; }],
    ['the card is in In review', (x: ReturnType<typeof tracker>) => { x.issue.pickupStatus = 'In review'; }],
    ['the card is in Block', (x: ReturnType<typeof tracker>) => { x.issue.pickupStatus = 'Block'; }],
    ['the card has no verified board value', (x: ReturnType<typeof tracker>) => { delete x.issue.pickupBoard; }],
    ['the issue has no assignee', (x: ReturnType<typeof tracker>) => { x.issue.assignees = []; }],
    ['the adoption is wiki-sync', (x: ReturnType<typeof tracker>) => { x.record.bot = 'wiki-sync'; }],
    ...(['adopting', 'refused', 'blocked', 'withdrawn'] as const).map(status =>
        [`the adoption is ${status}`, (x: ReturnType<typeof tracker>) => { x.record.status = status; }] as const),
    ['a second record names the PR', (x: ReturnType<typeof tracker>) => { x.state.adoptions!.push({ ...x.record, id: 'other', issue: 6 }); }],
    ['a second record names the issue', (x: ReturnType<typeof tracker>) => { x.state.adoptions!.push({ ...x.record, id: 'other', pr: 122 }); }],
    ['the record names no issue yet', (x: ReturnType<typeof tracker>) => { x.record.issue = 0; }],
    ['a cancelled job delivered the issue', (x: ReturnType<typeof tracker>) => { x.state.jobs = [{ key: 'GH-5', pr: 0, status: 'cancelled' } as TicketJob]; }],
    ['a completed job delivered the PR under another key', (x: ReturnType<typeof tracker>) => { x.state.jobs = [{ key: 'GH-9', pr: 121, status: 'completed' } as TicketJob]; }],
    ['a triage promotion of the issue is unconfirmed', (x: ReturnType<typeof tracker>) => {
        const id = `${promotionBase(x.f.store, 'GH-5')}:triage:1:placement`;
        x.f.store.putEffect(effect(id, { projectId: x.f.store.project.id, kind: 'issue', id: '5' }, 'uncertain'));
    }],
    ['a triage promotion of the issue is being written', (x: ReturnType<typeof tracker>) => {
        x.f.store.putEffect(effect(promotionBase(x.f.store, 'GH-5'), { projectId: x.f.store.project.id, kind: 'issue', id: '5' }, 'dispatching'));
    }],
] as const)('no handoff when %s', (_, change) => {
    const x = tracker();
    expect(x.check()).toBe(true);
    change(x);
    expect(x.check()).toBe(false);
});

test('a person-filed issue linked to the bot PR, or a person PR linking the tracker, is not the adopted pair', () => {
    const x = tracker();
    expect(x.check({ ...x.issue, key: 'GH-7', url: x.f.issueUrl.replace('/5', '/7') })).toBe(false);
    expect(x.check(x.issue, 130)).toBe(false);
    expect(x.check(x.issue, 0)).toBe(false);
});

test('a settled triage promotion of another issue, or a verified one, does not withhold the handoff', () => {
    const x = tracker(), project = x.f.store.project.id;
    x.f.store.putEffect(effect(promotionBase(x.f.store, 'GH-6'), { projectId: project, kind: 'issue', id: '6' }, 'uncertain'));
    x.f.store.putEffect(effect(`${promotionBase(x.f.store, 'GH-5')}:retry-1`, { projectId: project, kind: 'issue', id: '5' }, 'verified'));
    expect(x.check()).toBe(true);
});

test('admission also needs the tracker as the PR sole native closing issue and no unconfirmed adoption write', () => {
    const x = tracker(), links = (...urls: string[]) => new Set(urls);
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl))).toBe(true);
    expect(settledTrackerLink(x.f.store, x.issue, 121, undefined)).toBe(false);
    expect(settledTrackerLink(x.f.store, x.issue, 121, links())).toBe(false);
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl, x.f.issueUrl.replace('/5', '/7')))).toBe(false);
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl.replace('/5', '/7')))).toBe(false);
    const work = { projectId: x.f.store.project.id, kind: 'delivery' as const, id: x.record.id };
    x.f.store.putEffect({ ...effect('harness:adoption:pr-body:121:head', work, 'uncertain', x.record.id), operation: 'github-pr-body' });
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl))).toBe(false);
    x.f.store.updateEffect('harness:adoption:pr-body:121:head', 'uncertain', row => { row.status = 'verified'; });
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl))).toBe(true);
    x.issue.pickupStatus = 'Ready';
    expect(settledTrackerLink(x.f.store, x.issue, 121, links(x.f.issueUrl))).toBe(false);
});
