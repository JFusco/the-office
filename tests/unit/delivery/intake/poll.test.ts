import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../support/fake-github';
import { HOLDS } from '../../../../server/office/config';
import { Coordinator } from '../../../../server/scheduling/coordination';
afterEach(cleanupFakes);

const ready = { key: 'GH-5', summary: 'Restore', url: 'https://github.com/JFusco/cms-field-vocabulary/issues/5', assignee: 'JFusco', status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false, pickupStatus: 'Ready' };
function coordinator(f: ReturnType<typeof fakeGitHub>) {
    const c = new Coordinator(f.store, f.engine, f.execute as any);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    c.readAssignments = async () => [ready];
    let modelCalls = 0;
    f.engine.agents.run = async () => { modelCalls++; throw new Error('No intake worker expected'); };
    return { c, modelCalls: () => modelCalls };
}
test('a Ready issue with a linked open PR is routed to that PR, not a second implementation', async () => {
    const f = fakeGitHub(), { c, modelCalls } = coordinator(f);
    f.state.prs.push({ number: 119, html_url: 'https://github.com/JFusco/cms-field-vocabulary/pull/119', state: 'open', draft: false, body: 'Closes #5', head: { sha: HEAD, ref: 'codex/5-x' }, base: { ref: 'main', sha: BASE, repo: { full_name: 'JFusco/cms-field-vocabulary' } } });
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.listener.error).toBe('');
    expect(c.state.jobs).toHaveLength(1);
    expect(c.state.jobs![0]).toMatchObject({ key: 'GH-5', pr: 119, stage: 'prepare-pr', existingPR: true });
    expect(modelCalls()).toBe(0);
});
test('a failed PR inventory admits nothing and records the listener error', async () => {
    const f = fakeGitHub(), { c } = coordinator(f);
    f.state.fail = (program, args) => program === 'gh' && args[1]?.includes('/pulls?state=open') ? 'HTTP 502' : false;
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.jobs).toHaveLength(0);
    expect(c.state.listener.error).toContain('HTTP 502');
});
test('a queued manual Start is admitted deterministically by pump without a worker', async () => {
    const f = fakeGitHub(), { c, modelCalls } = coordinator(f);
    c.readAssignments = async () => [{ ...ready, pickupStatus: 'Block' }];
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.jobs).toHaveLength(0);
    c.requestWork('GH-5');
    await c.pump();
    expect(c.state.listener.reviews.at(-1)).toMatchObject({ status: 'ready', workRequested: 'manual' });
    expect(c.state.jobs).toMatchObject([{ key: 'GH-5', stage: 'implement' }]);
    expect(modelCalls()).toBe(0);
});
test('a PR hold added while a queued manual request reads its native link blocks assignment and delivery', async () => {
    const f = fakeGitHub(), { c } = coordinator(f);
    c.readAssignments = async () => [{ ...ready, pickupStatus: 'Block' }];
    await c.poll();
    c.requestWork('GH-5');
    const repo = f.store.project.repository;
    f.state.prs.push({ number: 119, html_url: `https://github.com/${repo}/pull/119`, state: 'open', body: 'Closes #5',
        head: { sha: HEAD, ref: 'codex/5-x' }, base: { ref: 'main', repo: { full_name: repo } } });
    const execute = c.execute;
    vi.spyOn(c, 'execute').mockImplementation(async (bin, args, options) => {
        if (options?.input?.includes('OfficePickupClosingIssues')) HOLDS['GH-119'] = 'Human hold';
        return execute(bin, args, options);
    });
    try {
        await c.pump();
        expect(c.state.jobs).toHaveLength(0);
        expect(f.state.mutations).toHaveLength(0);
    } finally { delete HOLDS['GH-119']; }
});

test('a Dependabot PR moved to Ready is adopted on the poll, then routed to Sam on the next one', async () => {
    const f = fakeGitHub(), { c, modelCalls } = coordinator(f), repo = 'JFusco/cms-field-vocabulary';
    c.readAssignments = async () => [];
    f.state.cards = [{ id: 'pr-card', kind: 'PullRequest', number: 121, status: 'ready' }];
    Object.assign(f.state.issue, { body: '', assignees: [] });
    f.state.prs.push({ number: 121, html_url: `https://github.com/${repo}/pull/121`, state: 'open', draft: false, user: { login: 'dependabot[bot]' }, title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint`', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: repo } }, base: { ref: 'main', sha: BASE, repo: { full_name: repo } } });
    f.state.prFiles[121] = ['package.json', 'pnpm-lock.yaml'];f.state.prCommits[121] = ['dependabot[bot]'];
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.listener.error).toBe('');
    expect(c.state.adoptions).toMatchObject([{ pr: 121, issue: 5, status: 'adopted' }]);
    c.readAssignments = async () => [{ ...ready, pickupStatus: 'In review' }];
    await c.poll(new Date('2026-10-31T12:02:00Z'));
    expect(c.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, stage: 'prepare-pr', existingPR: true }]);
    expect(modelCalls()).toBe(0);
});

test('a poll closes a stopped review whose issue is no longer assigned, and leaves one the Office is delivering', async () => {
    const f = fakeGitHub(), { c, modelCalls } = coordinator(f);
    const stopped = (key: string) => ({ id: key, key, summary: '', url: '', queuedAt: '2026-10-28T13:00:00Z', startedAt: '', endedAt: '', status: 'owned' as const, detail: 'Ownership unverified.', owner: '' });
    c.state.listener.reviews.push(stopped('GH-7'), stopped('GH-8'));
    c.state.jobs = [{ id: 'job', key: 'GH-8', status: 'completed' } as any];
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    const status = (key: string) => c.state.listener.reviews.find(review => review.key === key)!.status;
    expect([status('GH-7'), status('GH-8')]).toEqual(['cancelled', 'owned']);
    expect(modelCalls()).toBe(0);
});

test('a dashboard never starts linked or ordinary pickup; the ordinary Ready card still admits during that poll', async () => {
    const f = fakeGitHub(), { c, modelCalls } = coordinator(f);
    const key = 'GH-150', dashboard = { ...ready, key, assignee: '', assignees: [], dashboardDisposition: 'informational' as const,
        url: 'https://github.com/JFusco/cms-field-vocabulary/issues/150' };
    c.readAssignments = async () => [dashboard, ready];
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.listener.error).toBe('');
    expect(c.state.jobs?.map(j => j.key)).toEqual([ready.key]);
    expect(f.store.state.events.some(e => e.kind === 'dashboard-intake-held' && e.ticket === key)).toBe(true);
    c.enqueue({ ...dashboard, assignee: 'Joe', assignees: ['Joe'] }, 'manual');
    c.readAssignments = async () => [{ ...dashboard, assignee: 'Joe', assignees: ['Joe'] }];
    const queued = c.state.listener.reviews.find(review => review.key === key && review.status === 'queued')!;
    await c.pump({ kind: 'intake', id: queued.id });
    expect(queued.status).toBe('held');
    expect(c.state.jobs?.some(job => job.key === key)).toBe(false);
    expect(modelCalls()).toBe(0);
});

test('a failed old dashboard assignment read leaves its intent uncertain while ordinary cards continue', async () => {
    const { assignmentIntent } = await import('../../../../server/github/assign-unowned-issue');
    const f = fakeGitHub(), { c } = coordinator(f), id = assignmentIntent(f.store, 150);
    const url = 'https://github.com/JFusco/cms-field-vocabulary/issues/150';
    f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'issue', id: '150' }, operation: 'github-issue-assign',
        target: url, status: 'uncertain', dispatchedAt: '2026-10-30', payload: { assignees: ['Joe'] } } as any);
    const dashboard = { ...ready, key: 'GH-150', url, dashboardDisposition: 'informational' as const };
    c.readAssignments = async () => [dashboard, ready];
    f.state.fail = (program, args) => program === 'gh' && args[1]?.endsWith('/issues/150') ? 'HTTP 502' : false;
    await c.poll(new Date('2026-10-31T12:01:00Z'));
    expect(c.state.listener.error).toBe('');
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    expect(c.state.jobs?.map(row => row.key)).toEqual([ready.key]);
    expect(f.store.state.events.some(event => event.kind === 'dashboard-readback-held')).toBe(true);
});
