import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD, REPOSITORY } from '../delivery/support/fake-github';
import { Coordinator } from '../../../server/scheduling/coordination';
import { noticeState } from '../../../server/conversations/notifications';
import { currentGitHubSource } from '../../../server/github/call-scope';
import { trackingMarker } from '../../../server/delivery/intake/dependabot/tracking-issue';
import { promotionBase, promotionIntent } from '../../../server/delivery/intake/backlog-promotion-ledger';
import { FEATURE_PLANNING } from '../../../server/office/config';
import { latestAssessment } from '../../../server/features/handoff/disposition-store';
import { scheduledCaptures } from '../../../server/features/handoff/scheduled-captures';
import { storeEvidence } from '../../../server/features/handoff/evidence-artifacts';
import { blankEvidence } from '../../../server/features/handoff/evidence-contract';
afterEach(cleanupFakes);

const LIST = `repos/${REPOSITORY}/pulls?state=open&per_page=100`, ASSIGNED = `repos/${REPOSITORY}/issues?state=open&assignee=JFusco&per_page=100`;
const ALL_OPEN = `repos/${REPOSITORY}/issues?state=open&per_page=100`;
const ready = { key: 'GH-5', summary: 'Restore', url: `https://github.com/${REPOSITORY}/issues/5`, assignee: 'JFusco', status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false, pickupStatus: 'Ready' };
const pull = (number: number, extra: Record<string, any>) => ({ number, html_url: `https://github.com/${REPOSITORY}/pull/${number}`, state: 'open', draft: false, merged_at: null,
    user: { login: 'someone' }, title: `PR ${number}`, body: '', head: { sha: HEAD, ref: `branch-${number}`, repo: { full_name: REPOSITORY } }, base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } }, ...extra });

/**
 * A hands-off poll over the shared GitHub double, with the open-PR list split across two pages and every call
 * recorded with the source it ran under. `options.pages` replaces the page split; `options.alerts` answers the alert list.
 * `options.realAssignments` keeps the Coordinator's own assignment and board read, answering the assigned-issue list
 * in two pages from the double's issue; `options.failOnce` makes the first `gh api` read of a matching path fail.
 */
function poll(options: { pages?: (open: any[]) => unknown; alerts?: any[]; noNativeLinks?: boolean; realAssignments?: boolean; failOnce?: RegExp; repository?: string } = {}) {
    const repository = options.repository ?? REPOSITORY;
    const f = fakeGitHub(5, { repository }), calls: { source: string; line: string }[] = [];
    let failed = false;
    const execute = async (program: string, args: string[], rest: any) => {
        calls.push({ source: currentGitHubSource(), line: `${program} ${args.join(' ')}${String(rest?.input || '').includes('mutation') ? ' mutation' : ''}` });
        if (program === 'gh' && options.failOnce?.test(args[1] || '') && !failed) { failed = true; throw new Error('gh exited 1: HTTP 502'); }
        if (program === 'gh' && args[1] === `repos/${repository}/issues?state=open&per_page=100`) return JSON.stringify([[f.state.issue].filter(issue => issue.state === 'open'), []]);
        if (program === 'gh' && args[1] === `repos/${repository}/issues?state=open&assignee=JFusco&per_page=100`)
            return JSON.stringify([[f.state.issue].filter(issue => issue.state === 'open' && issue.assignees?.some((a: any) => a.login === 'JFusco')), []]);
        if (program === 'gh' && args[1] === `repos/${repository}/pulls?state=open&per_page=100`) {
            const open = f.state.prs.filter(p => p.state === 'open');
            return JSON.stringify(options.pages ? options.pages(open) : [open.slice(0, 1), open.slice(1)]);
        }
        if (program === 'gh' && args[1]?.includes('dependabot/alerts?') && options.alerts) return JSON.stringify([options.alerts]);
        if (program === 'gh' && options.noNativeLinks && String(rest?.input || '').includes('OfficePickupClosingIssues')) {
            const { pr } = JSON.parse(rest.input).variables;
            return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, pullRequest: { number: pr, url: `https://github.com/${REPOSITORY}/pull/${pr}`,
                closingIssuesReferences: { nodes: [], pageInfo: { hasNextPage: false } } } } } });
        }
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'view' && options.noNativeLinks) return JSON.stringify({ closingIssuesReferences: [] });
        return (f.execute as any)(program, args, rest);
    };
    const c = new Coordinator(f.store, f.engine, execute as any);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    if (!options.realAssignments) c.readAssignments = async () => [ready];
    f.engine.agents.run = async () => { throw new Error('No model run expected'); };
    const traversals = () => calls.filter(call => call.line === `gh api ${LIST} --paginate --slurp`).length;
    const writes = () => calls.filter(call => /POST|PATCH|DELETE|mutation/.test(call.line));
    return { f, c, calls, traversals, writes };
}

test('manual GitHub assignment reads retain the historical human default', async () => {
    const x = poll({ realAssignments: true });
    x.f.store.project.id = 'manual-project';
    x.f.state.issue.assignees = [{ login: 'JFusco' }, { login: 'other-human' }];
    expect(await x.c.readAssignments()).toMatchObject([{ key: 'GH-5', assignee: 'JFusco', pickupStatus: 'Ready' }]);
    expect(x.calls).toContainEqual(expect.objectContaining({ line: `gh api ${ASSIGNED} --paginate --slurp` }));

    x.f.state.issue.assignees = [{ login: 'other-human' }];
    expect(await x.c.readAssignments()).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('disabled hands-off pickup retains the human-filtered inventory and cannot start unassigned work', async () => {
    const x = poll({ realAssignments: true });
    x.c.state.pickup = { enabled: false, status: 'Ready' };
    x.f.state.issue.assignees = [];
    expect(await x.c.readAssignments()).toEqual([]);
    expect(x.calls.some(call => call.line.startsWith(`gh api ${ASSIGNED}`))).toBe(true);
    expect(x.calls.some(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toBe(false);
    expect(x.writes()).toEqual([]);
});

test.each(['backlog', 'ready'])('hands-off admission assigns an unowned %s issue once and retains its owners across polls', async lane => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = lane;
    x.f.state.issue.assignees = [];
    x.c.state.humanDefaultAssignee = 'alex';
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    if (lane === 'backlog') {
        expect(x.c.state.jobs).toEqual([]);
        expect(x.c.state.listener.assigned[0].pickupStatus).toBe('Backlog');
        expect(x.f.state.cards[0].status).toBe('ready');
        expect(x.writes().map(write => write.line.includes('mutation') ? 'board' : 'assignment')).toEqual(['assignment', 'board']);
    }
    x.c.state.humanDefaultAssignee = 'sam';
    await x.c.poll();
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.c.state.jobs![0]).toMatchObject({ key: 'GH-5', admittedAssignees: ['alex'], status: 'queued', automaticStatus: 'Ready' });
    expect(x.calls.filter(c => c.line.includes('/issues/5/assignees --method POST'))).toHaveLength(1);
});

test('hands-off Backlog preserves every existing human and admits only from a later Ready read', async () => {
    const x = poll({ realAssignments: true });
    x.c.state.humanDefaultAssignee = 'elsewhere';
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [{ login: 'alice' }, { login: 'bob' }];
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    await x.c.poll();
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs).toMatchObject([{ automaticStatus: 'Ready', admittedAssignees: ['alice','bob'], key: 'GH-5' }]);
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.f.state.issue.assignees).toEqual([{ login: 'alice' }, { login: 'bob' }]);
    expect(x.writes().map(write => write.line.includes('mutation'))).toEqual([true]);
});

test('a return to Backlog after qualification is refused by final provider preflight', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'backlog';
    const initial = x.f.state.backlogHistory();
    x.f.state.backlogHistory = () => {
        if (promotionIntent(x.f.store, 'GH-5').saved?.status !== 'prepared') return initial;
        x.f.state.cards[0].editedAt = '2026-10-31T12:00:02.000Z';
        const returned = { ...initial.nodes[1], createdAt: '2026-10-31T12:00:02.000Z', id: 'returned', previousStatus: 'Ready' };
        const readyMove = { ...returned, id: 'ready', previousStatus: 'Backlog', status: 'Ready' };
        x.f.state.backlogHistory = () => ({ ...initial, nodes: [...initial.nodes, readyMove, returned] });
        return x.f.state.backlogHistory();
    };
    await x.c.poll();
    expect(x.f.store.getEffect(promotionBase(x.f.store, 'GH-5'))).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    await x.c.poll();
    expect(x.f.state.cards[0].status).toBe('backlog');
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('Brain uses the same Ready transition and normal assessment even with saved Triage', async () => {
    const x = poll({ realAssignments: true, repository: 'JFusco/brain' }), { store } = x.f;
    store.project.id = 'brain';
    const previous = FEATURE_PLANNING.brain;
    FEATURE_PLANNING.brain = { assessment: { enabled: true, ordinaryLabels: ['task'] } };
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [];
    const capture = async () => {
        const evidence = blankEvidence('brain', 'GH-5', 'github', x.f.issueUrl);
        evidence.labels = ['task'];
        evidence.coverage = { issue: { state: 'complete' }, comments: { state: 'complete' }, children: { state: 'complete' } };
        return { evidence, reference: storeEvidence(store, evidence) };
    };
    try {
        await x.c.poll();
        const episode = latestAssessment(store, 'GH-5');
        expect(episode).toMatchObject({ disposition: 'pending' });
        const entry = { store, engine: x.f.engine, coordinator: x.c } as any;
        const [held] = scheduledCaptures(entry, capture);
        expect(held.claimEligible?.()).toBe(false);
        await held.execute();
        expect(latestAssessment(store, 'GH-5')?.closedAt).toBeUndefined();
        expect(x.c.state.jobs).toEqual([]);
        await x.c.poll();
        expect(x.c.state.listener.assigned[0]).toMatchObject({ pickupStatus: 'Ready', observedBacklogPromotion: promotionBase(store, 'GH-5') });
        expect(x.c.state.jobs).toEqual([]);
        const [readyCapture] = scheduledCaptures(entry, capture);
        expect(readyCapture.claimEligible?.()).toBe(true);
        await readyCapture.execute();
        expect(latestAssessment(store, 'GH-5')).toMatchObject({ id: episode?.id, outcome: 'ordinary-by-rule' });
        await x.c.poll();
        expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', automaticStatus: 'Ready', admittedAssignees: ['JFusco'] }]);
        expect(x.writes().map(write => write.line.includes('mutation') ? 'board' : 'assignment')).toEqual(['assignment', 'board']);
    } finally {
        if (previous) FEATURE_PLANNING.brain = previous;
        else delete FEATURE_PLANNING.brain;
    }
});

test('an ordinary project still leaves Backlog alone and queues a human-assigned card in its selected lane', async () => {
    const x = poll({ realAssignments: true });
    x.f.store.project.id = 'manual-project';
    x.f.state.lanes.push({ id: 'triage', name: 'Triage' });
    x.c.pickup.status = 'Triage';
    x.f.state.cards[0].status = 'backlog';
    await x.c.poll();
    expect(x.c.state.listener.reviews).toEqual([]);
    x.f.state.cards[0].status = 'triage';
    await x.c.poll();
    expect(x.c.state.listener.reviews).toMatchObject([{ key: 'GH-5', status: 'queued', workRequested: 'automatic' }]);
    expect(x.writes()).toEqual([]);
});

test('an explicitly deferred first Backlog placement gets neither assignment nor Status write', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'backlog';
    x.f.state.issue.assignees = [];
    x.c.state.listener.reviews.push({ id: 'deferred', key: 'GH-5', summary: '', url: x.f.issueUrl,
        queuedAt: '', startedAt: '', endedAt: '', status: 'held', owner: '',
        detail: 'GH-5 is in Backlog. Waiting for Ready or an explicit Start; no team work is queued. Earlier intake is retained in session and retry history.' });
    await x.c.poll();
    expect(x.writes()).toEqual([]);
    expect(x.c.state.jobs).toEqual([]);
});

test('a human moving an adopted issue to Block cannot start a linked delivery', async () => {
    const x = poll({ realAssignments: true });
    x.f.state.cards[0].status = 'block';
    x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    x.c.state.adoptions = [{ id: 'adopted', status: 'adopted', issue: 5, pr: 119, url: '', title: '', detail: '', at: '' }];
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('an unrelated body reference cannot start or assign an unowned issue', async () => {
    const x = poll({ realAssignments: true, noNativeLinks: true });
    x.f.state.issue.assignees = [];
    x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    await x.c.poll();
    expect(x.c.state.jobs).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('a write-free poll traverses the open-PR list once for every reader, and they all see page two', async () => {
    const alert = { number: 22, state: 'open', created_at: '2026-01-01T00:00:00Z', dependency: { package: { name: 'eslint', ecosystem: 'npm' } }, security_advisory: { severity: 'low' } };
    const x = poll({ alerts: [alert] });
    // Manual pickup: the cardless Dependabot PR waits for a person, so this poll only reads.
    x.f.store.project.autoAdopt = [];
    // Page one: someone else's PR. Page two: Dependabot's answer to the alert, and the PR that closes #5.
    x.f.state.prs.push(pull(300, {}),
        pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint from 10.3.0 to 10.4.0', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } }),
        pull(119, { body: 'Closes #5', head: { sha: HEAD, ref: 'codex/5-restore', repo: { full_name: REPOSITORY } } }));
    noticeState(x.f.store).policy = { enabled: true, recipients: 'assignee', workspace: 'Verndale', mappings: '', enabledAt: '2026-01-01T00:00:00Z' };
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 119, stage: 'prepare-pr', existingPR: true }]);
    expect(x.f.store.state.coordination!.alertIssues ?? []).toEqual([]);
    expect(x.traversals()).toBe(1);
    // Dependency refresh and merge notices found the routed PR in the inventory: neither read anything.
    expect(x.calls.filter(call => ['dependency-refresh', 'merge-notices'].includes(call.source))).toEqual([]);
    expect(x.writes()).toEqual([]);
});
test.each([
    { name: 'a failed page', pages: (open: any[]) => [open, { message: 'Server Error' }] },
    { name: 'zero pages', pages: () => [] },
    { name: 'an unidentified row', pages: () => [[{}]] },
])('$name admits nothing, withdraws nothing, and does not trigger a second traversal', async ({ pages }) => {
    const x = poll({ pages });
    x.f.state.prs.push(pull(119, { body: 'Closes #5', head: { sha: HEAD, ref: 'codex/5-restore', repo: { full_name: REPOSITORY } } }));
    x.f.store.state.coordination!.adoptions = [{ id: 'refused', pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`, title: 'bump', issue: 0, status: 'refused', detail: 'Refused earlier.', at: '' }];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toContain('incomplete');
    expect(x.c.state.jobs).toEqual([]);
    expect(x.f.store.state.coordination!.adoptions).toMatchObject([{ id: 'refused', status: 'refused' }]);
    expect(x.traversals()).toBe(1);
    expect(x.writes()).toEqual([]);
});
test('a PR-body PATCH makes the next reader traverse the list again, so discovery sees the new closing directive', async () => {
    // Before a PR targets the default branch GitHub reports no closing references: only the body links it.
    const x = poll({ noNativeLinks: true });
    x.c.readAssignments = async () => [{ ...ready, pickupStatus: 'In review' }];
    x.f.state.cards = [{ id: 'pr-card', kind: 'PullRequest', number: 121, status: 'ready' }];
    Object.assign(x.f.state.issue, { body: '', assignees: [] });
    x.f.state.prs.push(pull(300, {}), pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint`', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } }));
    x.f.state.prFiles[121] = ['package.json']; x.f.state.prCommits[121] = ['dependabot[bot]'];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.adoptions).toMatchObject([{ pr: 121, issue: 5, status: 'adopted' }]);
    expect(x.writes().filter(call => call.line.includes('PATCH'))).toHaveLength(1);
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, stage: 'prepare-pr', existingPR: true }]);
    expect(x.traversals()).toBe(2);
});

const dependabotPull = () => pull(121, { user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint`', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPOSITORY } } });
/** The board's issues and PR cards are the double's; this project's PRs have none, and #5 is not yet a tracking issue. */
function cardless(options: Parameters<typeof poll>[0] = {}) {
    const x = poll({ realAssignments: true, ...options });
    x.f.state.cards = [];
    Object.assign(x.f.state.issue, { title: '', body: '', assignees: [] });
    x.f.state.prs.push(dependabotPull());
    x.f.state.prFiles[121] = ['package.json']; x.f.state.prCommits[121] = ['dependabot[bot]'];
    return x;
}

test('on a readable configured board, a cardless Dependabot PR is adopted by default, once', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.calls.filter(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toHaveLength(1);
    expect(x.c.state.adoptions).toMatchObject([{ pr: 121, issue: 5, status: 'adopted' }]);
    expect(x.f.state.issue.body).toContain(trackingMarker(121));
    expect(x.f.state.prs.find(p => p.number === 121)!.body).toBe('Updates `eslint`\n\nCloses #5\n');
    expect(x.f.state.cards.map(c => [c.kind, c.number, c.status])).toEqual([['Issue', 5, 'review']]);
    const issues = () => x.f.state.mutations.filter(m => m.method === 'POST' && m.target.endsWith('/issues'));
    expect(issues()).toHaveLength(1);
    // The next poll reads the now-assigned tracking issue and routes the PR; it adopts nothing again.
    await x.c.poll(new Date('2026-10-31T12:02:00Z'));
    expect(x.c.state.listener.error).toBe('');
    expect(x.c.state.adoptions).toHaveLength(1);
    expect(issues()).toHaveLength(1);
    expect(x.f.state.cards.filter(c => c.kind === 'PullRequest')).toEqual([]);
    expect(x.c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, stage: 'prepare-pr', existingPR: true }]);
});
test('a board read that returns an error stops the poll before bot intake: no adoption and no write', async () => {
    const x = cardless();
    delete x.f.store.project.autoAdopt;
    const board = x.f.engine.github.board;
    x.f.engine.github.board = async (...args: Parameters<typeof board>) => ({ ...(await board(...args))!, error: 'Project board read failed: HTTP 502' });
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.calls.filter(call => call.line.startsWith(`gh api ${ALL_OPEN}`))).toHaveLength(1);
    expect(x.c.state.listener.error).toContain('Project board read failed: HTTP 502');
    expect(x.calls.filter(call => call.source === 'bot-adoption')).toEqual([]);
    expect(x.c.state.adoptions ?? []).toEqual([]);
    expect(x.f.state.mutations).toEqual([]);
});
test('a failed first qualification read skips only that Dependabot PR; pin-courier is adopted in the same poll', async () => {
    const x = cardless({ failOnce: /\/pulls\/121\/commits\?/ });
    delete x.f.store.project.autoAdopt;
    const pin = { login: 'pin-courier[bot]', id: 351979519 };
    x.f.state.prs.push(pull(314, { user: pin, title: 'chore(deps): bump actions', body: 'Renovate update details', head: { sha: HEAD, ref: 'renovate/actions', repo: { full_name: REPOSITORY } } }));
    x.f.state.prCommits[314] = [{ sha: 'd'.repeat(40), author: pin, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } }];
    await x.c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(x.c.state.listener.error).toBe('');
    const unavailable = x.f.store.state.events.filter(e => e.kind === 'dependabot-unavailable');
    expect(unavailable).toHaveLength(1);
    expect(unavailable[0].message).toContain('Dependabot PR #121 could not be qualified');
    expect(unavailable[0].message).toContain('HTTP 502');
    expect(x.c.state.adoptions).toEqual([expect.objectContaining({ bot: 'pin-courier', pr: 314, issue: 5, status: 'adopted' })]);
    expect(x.f.state.prs.find(p => p.number === 314)!.body).toContain('Closes #5');
    expect(x.f.state.prs.find(p => p.number === 121)!.body).toBe('Updates `eslint`');
    expect(x.f.state.mutations.filter(m => m.target.endsWith('/pulls/121'))).toEqual([]);
});

test.each([false, true])('maintenance owns an unbound issue until handoff, including linked pickup: %s', async linked => {
    const x = poll({ realAssignments: true });
    x.f.state.issue.assignees = [];
    x.f.state.cards[0].status = 'backlog';
    if (linked) x.f.state.prs.push(pull(119, { body: 'Closes #5' }));
    const now = x.f.store.clock.now().toISOString();
    const run: import('../../../src/shared').MaintenanceRun = { id: 'weekly', status: 'working', stage: 'proposal',
        requestedAt: now, startedAt: now, endedAt: '', weekly: true, error: '', steps: [],
        proposalAssignments: [{ step: 0, human: 'Alex', sourceIssue: 0 }] };
    x.f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    await x.c.poll();
    expect(x.c.state.jobs ?? []).toHaveLength(0);
    expect(x.writes()).toEqual([]);
    run.status = 'completed';
    await x.c.poll();
    if (!linked) {
        expect(x.c.state.jobs).toEqual([]);
        await x.c.poll();
    }
    expect(x.c.state.jobs).toHaveLength(1);
    expect(x.c.state.jobs![0].pr).toBe(linked ? 119 : 0);
    expect(x.calls.filter(c => c.line.includes('/issues/5/assignees --method POST'))).toHaveLength(1);
});
