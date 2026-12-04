import { afterEach, expect, test } from 'vitest';
import { assignmentIntent } from '../../../../../server/github/assign-unowned-issue';
import { cleanupFakes, REPOSITORY } from '../../support/fake-github';
import { dependabotTrackerFixture, TRACKER_HEAD } from '../../support/dependabot-tracker-fixture';
import type { AssignedIssue, TicketJob } from '../../../../../src/shared';

afterEach(cleanupFakes);

test('admits the audited tracker once through ordinary discovery without writing to GitHub', async () => {
    const f = dependabotTrackerFixture(), receipts = f.effects();
    await f.discover();
    const job = f.delivery.jobs[0];
    expect(job).toMatchObject({ key: 'GH-240', pr: 239, existingPR: true, automaticStatus: 'In progress',
        admittedAssignees: ['JFusco'], branch: f.pull.head.ref, admission: { kind: 'linked-pr', reference: f.pull.html_url } });
    await f.discover();
    expect(f.linked).toEqual(new Set(['GH-240']));
    expect(f.effects()).toEqual(receipts);
    expect(f.externalWrites).toEqual([]);
    expect(f.reads.filter(read => read === 'DependabotTrackerTimeline')).toHaveLength(1);
    expect(f.reopen().delivery.jobs.map(candidate => candidate.id)).toEqual([job.id]);
});

test.each(['author', 'changed-route', 'head', 'count', 'foreign-commit', 'native-link', 'two-native-links', 'two-bound-links', 'changed-bound-page', 'owner', 'marker', 'hold', 'competing-job', 'competing-adoption'])('refuses %s evidence without falling through to assignment', async reason => {
    const f = dependabotTrackerFixture();
    if (reason === 'author') f.pull.user.login = 'someone-else';
    if (reason === 'changed-route') f.hook.before = path => { if (path.endsWith('/pulls/239')) f.pull.head.ref += '-changed'; };
    if (reason === 'head') f.links.boundHead = 'a'.repeat(40);
    if (reason === 'count') f.comparison.total_commits = 2;
    if (reason === 'foreign-commit') f.comparison.commits[0].author.login = 'someone-else';
    if (reason === 'native-link') f.links.boundRefs = [];
    if (reason === 'two-native-links') f.links.refs.push({ number: 241, url: `https://github.com/${REPOSITORY}/issues/241` });
    if (reason === 'two-bound-links') f.links.boundRefs.push({ number: 241, url: `https://github.com/${REPOSITORY}/issues/241` });
    if (reason === 'changed-bound-page') f.links.boundSecondPageHead = 'e'.repeat(40);
    if (reason === 'owner') f.issue.assignees = [{ login: 'someone-else' }];
    if (reason === 'marker') f.issue.body = '<!-- office-dependabot-pr:235 -->';
    if (reason === 'hold') f.hook.before = path => { if (path === 'DependabotTrackerTimeline') f.store.state.paused = true; };
    if (reason === 'competing-job') f.hook.before = path => {
        if (path === 'DependabotTrackerTimeline') f.delivery.jobs.push({ id: 'prior', key: 'GH-241', pr: 239, status: 'cancelled' } as TicketJob);
    };
    if (reason === 'competing-adoption') f.state.adoptions!.push({ ...f.adoption, id: 'second', issue: 241 });
    const receipts = f.effects();
    await f.discover();
    expect(f.delivery.jobs.filter(job => job.key === 'GH-240')).toEqual([]);
    expect(f.linked.has('GH-240')).toBe(true);
    if (reason === 'two-bound-links' || reason === 'changed-bound-page') {
        expect(f.timelineQueries).toHaveLength(0);
        expect(f.reads.filter(read => read === 'OfficePickupClosingIssues')).toHaveLength(reason === 'changed-bound-page' ? 3 : 2);
    }
    expect(f.externalWrites).toEqual([]);
    expect(f.effects()).toEqual(receipts);
});

test.each(['prepared', 'dispatching', 'uncertain', 'rejected'] as const)('respects the existing %s assignment intent without sending it', async status => {
    const f = dependabotTrackerFixture();
    f.store.putEffect({ ...f.cardReceipt, id: assignmentIntent(f.store, 240), work: { projectId: f.store.project.id, kind: 'issue', id: '240' },
        operation: 'github-issue-assign', target: f.issueUrl, payload: { assignees: ['JFusco'] }, status, dispatchedAt: '', verifiedAt: '', writer: undefined });
    const effects = f.effects();
    await f.discover();
    expect(f.delivery.jobs).toHaveLength(status === 'rejected' ? 1 : 0);
    expect(f.effects()).toEqual(effects);
    expect(f.externalWrites).toEqual([]);
});

test.each(['issue read', 'assignee evidence', 'commit comparison', 'status timeline'] as const)('isolates an unavailable %s from other linked PRs and deduplicates the reason', async surface => {
    const f = dependabotTrackerFixture();
    const paths = { 'issue read': '/issues/240', 'commit comparison': '/compare/', 'status timeline': 'DependabotTrackerTimeline' };
    if (surface === 'assignee evidence') delete f.issue.assignees;
    else f.hook.before = read => { if (read.includes(paths[surface])) throw new Error('injected provider failure'); };
    f.remote.prs.push({ ...f.pull, number: 300, html_url: `https://github.com/${REPOSITORY}/pull/300`, body: 'Closes #241', head: { ...f.pull.head, sha: 'e'.repeat(40) } });
    f.assigned.push({ key: 'GH-241', url: `https://github.com/${REPOSITORY}/issues/241`, assignees: ['JFusco'], pickupStatus: 'Ready' } as AssignedIssue);
    const effects = f.effects();
    await f.discover();
    await f.discover();
    expect(f.delivery.jobs.map(job => job.key)).toEqual(['GH-241']);
    expect(f.linked.has('GH-240')).toBe(true);
    const holds = f.store.state.events.filter(event => event.kind === 'dependabot-tracker-progress-held');
    expect(holds).toHaveLength(1);
    if (surface === 'assignee evidence') expect(holds[0].message).toContain('Issue assignment');
    expect(f.effects()).toEqual(effects);
    expect(f.externalWrites).toEqual([]);
});

test('a cancelled job on the same PR and an invalid proof cannot admit from the configured In progress pickup lane', async () => {
    const f = dependabotTrackerFixture();
    f.context.pickup.status = 'In progress';
    f.delivery.jobs.push({ id: 'prior', key: 'GH-241', pr: 239, status: 'cancelled' } as TicketJob);
    expect(await f.permit('GH-240', 239, true, { head: TRACKER_HEAD, branch: f.pull.head.ref, base: f.pull.base.ref, nativeLinks: new Set([f.issueUrl]) })).toBe(false);
    expect(f.delivery.jobs.map(job => job.key)).toEqual(['GH-241']);
    expect(f.externalWrites).toEqual([]);
});


test.each(['complete', 'incomplete', 'foreign'])('requires %s immutable comparison pages for a Dependabot head', async scenario => {
    const f = dependabotTrackerFixture(), last = f.comparison.commits[0];
    f.pull.commits = 101;
    f.comparison.total_commits = f.comparison.ahead_by = 101;
    f.comparison.commits = Array.from({ length: 100 }, (_, index) => ({ ...last, sha: (index + 1).toString(16).padStart(40, '0') }));
    f.comparisonPages.set(2, { ...f.comparison, commits: scenario === 'incomplete' ? [] : [last] });
    if (scenario === 'foreign') f.comparison.commits[0] = { ...f.comparison.commits[0], author: { login: 'other-user' } };
    await f.discover();
    expect(f.delivery.jobs).toHaveLength(scenario === 'complete' ? 1 : 0);
    expect(f.reads.filter(path => path.includes('/compare/')).map(path => path.slice(-6))).toEqual(['page=1', 'page=2']);
    expect(f.externalWrites).toEqual([]);
});


test.each(['tracker first', 'additional issue first'])('a later native link keeps the retained tracker as sole PR owner (%s)', async order => {
    const f = dependabotTrackerFixture(), receipts = f.effects();
    await f.discover();
    const original = f.delivery.jobs[0].id;
    const other = { key: 'GH-241', url: `https://github.com/${REPOSITORY}/issues/241`, assignee: 'JFusco', assignees: ['JFusco'], pickupStatus: 'Ready' } as AssignedIssue;
    f.links.refs.push({ number: 241, url: other.url });
    if (order === 'tracker first') f.assigned.push(other);
    else f.assigned.unshift(other);
    await f.discover();
    await f.discover();
    expect(f.linked.has('GH-241')).toBe(true);
    expect(f.delivery.jobs.map(job => job.id)).toEqual([original]);
    expect(f.effects()).toEqual(receipts);
    expect(f.externalWrites).toEqual([]);
});

test('queued routing refuses a later native link to another issue for the retained PR', async () => {
    const f = dependabotTrackerFixture();
    await f.discover();
    const original = f.delivery.jobs[0].id, receipts = f.effects();
    f.links.refs.push({ number: 241, url: `https://github.com/${REPOSITORY}/issues/241` });

    const route = () => f.delivery.routeExisting('GH-241', 239, ['JFusco'], () => true);
    expect(await route()).toBe(false);
    expect(await route()).toBe(false);
    expect(f.delivery.jobs.map(job => job.id)).toEqual([original]);
    expect(f.effects()).toEqual(receipts);
    expect(f.externalWrites).toEqual([]);
});
