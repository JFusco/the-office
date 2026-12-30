import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, CREATED, HEAD, REPOSITORY } from '../support/fake-github';
import { linkedPickup } from '../../../../server/delivery/intake/linked-pickup';
import { anotherTrackerOwnsPR } from '../../../../server/delivery/intake/dependency-bots/dependabot-tracker-progress';
import { HOLDS, FEATURE_PLANNING } from '../../../../server/office/config';
import { closeAssessment, latestAssessment } from '../../../../server/features/handoff/disposition-store';
import { promotionBase, type PromotionBefore, type PromotionTarget } from '../../../../server/delivery/intake/backlog-promotion-ledger';
import { githubIssueInventory } from '../../../../server/scheduling/github-issue-inventory';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { AssignedIssue, DependabotAdoption, EffectIntent } from '../../../../src/shared';

afterEach(cleanupFakes);
afterEach(() => { delete HOLDS['GH-5']; delete FEATURE_PLANNING['cms-field-vocabulary']; });

const PIN_COURIER = { login: 'pin-courier[bot]', id: 351979519, type: 'Bot' };

/** Synthetic bot PR #121 that still qualifies as the bot's own: its branch, base, repository and GitHub-verified bot commits. */
function botPull(f: ReturnType<typeof fakeGitHub>, bot?: DependabotAdoption['bot']) {
    const pin = bot === 'pin-courier';
    f.state.prs.push({ number: 121, html_url: `https://github.com/${REPOSITORY}/pull/121`, state: 'open', draft: false, merged_at: null,
        user: pin ? PIN_COURIER : { login: 'dependabot[bot]', type: 'Bot' }, title: 'chore(deps): bump synthetic', body: 'Synthetic update\n\nCloses #5\n',
        head: { sha: HEAD, ref: pin ? 'renovate/synthetic' : 'dependabot/npm_and_yarn/synthetic', repo: { full_name: REPOSITORY } },
        base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } } });
    f.state.prCommits[121] = pin
        ? [{ sha: 'c'.repeat(40), author: PIN_COURIER, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } }]
        : ['dependabot[bot]'];
}

/**
 * Under triage, a synthetic Office tracker #5 for bot PR #121 whose card GitHub's link workflow moved to In progress:
 * no triage promotion, no job. Calls linked pickup the way discovery does.
 */
function tracker(bot?: DependabotAdoption['bot']) {
    const f = fakeGitHub(), state = f.store.state.coordination!;
    state.enabled = true;
    state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
    f.state.cards[0].status = 'progress';
    botPull(f, bot);
    const pull = f.state.prs[0];
    const closing = { headRefOid: HEAD };
    const execute: typeof f.execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (args[1] !== 'graphql' || !options?.input || !JSON.parse(options.input).query.includes('OfficePickupClosingIssues')) return result;
        const response = JSON.parse(result);
        Object.assign(response.data.repository.pullRequest, {
            state: 'OPEN', headRefOid: closing.headRefOid, baseRefOid: pull.base.sha, headRefName: pull.head.ref, baseRefName: pull.base.ref,
        });
        return JSON.stringify(response);
    };
    const delivery = new GitHubDelivery(f.store, f.engine, execute);
    const record: DependabotAdoption = { id: 'adoption', status: 'adopted', issue: 5, pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`,
        title: 'chore(deps): bump synthetic', detail: '', at: CREATED, ...(bot && { bot }) };
    state.adoptions = [record];
    const issue: AssignedIssue = { key: 'GH-5', url: f.issueUrl, summary: '[Task] Merge update #121', assignee: 'JFusco', assignees: ['JFusco'],
        status: 'open', statusId: '', updated: CREATED, type: 'GitHub issue', subtask: false, pickupStatus: 'In progress',
        pickupBoard: { project: 'project', item: 'issue-card', field: 'status', option: 'progress', revision: JSON.stringify(['value-issue-card', CREATED]) } };
    const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
    const observed = (...links: string[]) => ({ head: HEAD, branch: 'synthetic', base: 'main', nativeLinks: new Set(links.length ? links : [f.issueUrl]) });
    const route = (key = 'GH-5', native = true, links = observed(), issues = [issue]) =>
        linkedPickup(context, delivery, issues, new Set())(key, 121, native, links);
    const writes = () => [...f.state.mutations, ...f.state.calls.filter(call => /mutation|--method POST|-X (POST|PATCH|PUT|DELETE)/.test(call))];
    return { f, state, record, issue, context, observed, route, writes, pull, closing };
}

test.each(['adopted', 'refused'] as const)('linked pickup respects an earlier %s major with an admission even when listed last', async status => {
    const x = tracker('pin-courier');
    x.record.majorBranch = x.pull.head.ref = 'renovate/office-major-next';
    x.record.majorAdmission = { order: 2 };
    x.f.state.prCommits[121] = [{ sha: HEAD, author: PIN_COURIER, committer: { login: 'web-flow' },
        commit: { verification: { verified: true }, message: 'Office-Update-Type: major' } }];
    const earlier: DependabotAdoption = { ...x.record, status, pr: 120, issue: 4, id: 'prior', majorAdmission: { order: 1 },
        majorBranch: 'renovate/office-major-first', url: `https://github.com/${REPOSITORY}/pull/120` };
    x.state.adoptions!.push(earlier);
    const route = () => x.route('GH-5', true, { ...x.observed(), branch: x.pull.head.ref });
    expect(await route()).toBe(false);
    expect(x.state.jobs ?? []).toHaveLength(0);
    earlier.status = 'withdrawn';
    expect(await route()).toBe(true);
    expect(x.state.jobs).toHaveLength(1);
    expect(x.writes()).toEqual([]);
});

test.each([
    [undefined, ['JFusco', 'synthetic-reviewer']],
    ['pin-courier', ['synthetic-reviewer', 'JFusco']],
] as const)('an adopted %s tracker In progress is admitted once on its adoption with every current owner, and no write', async (bot, owners) => {
    const x = tracker(bot);
    x.issue.assignees = [...owners];
    expect(await x.route()).toBe(true);
    expect(x.state.jobs).toHaveLength(1);
    expect(x.state.jobs![0]).toMatchObject({ key: 'GH-5', pr: 121, existingPR: true, status: 'queued', automaticStatus: 'In progress',
        admission: { kind: 'linked-pr' }, admittedAssignees: [...owners] });
    expect(x.state.jobs![0].triageEffect).toBeUndefined();
    // The next discovery pass routes the PR to the job it already has; it never queues a second one.
    await x.route();
    expect(x.state.jobs).toHaveLength(1);
    expect(x.writes()).toEqual([]);
});

test.each([
    ['a link that is not native', (x: ReturnType<typeof tracker>) => x.route('GH-5', false)],
    ['a PR that closes another issue too', (x: ReturnType<typeof tracker>) => x.route('GH-5', true, x.observed(x.f.issueUrl, x.f.issueUrl.replace('/5', '/7')))],
    ['a PR whose sole native issue is another', (x: ReturnType<typeof tracker>) => x.route('GH-5', true, x.observed(x.f.issueUrl.replace('/5', '/7')))],
    ['an unconfirmed adoption write', (x: ReturnType<typeof tracker>) => {
        const work = { projectId: x.f.store.project.id, kind: 'delivery' as const, id: x.record.id };
        x.f.store.putEffect({ id: 'harness:adoption:pr-body:121:head', work, attemptId: x.record.id, operation: 'github-pr-body',
            target: x.record.url, authorization: 'office-harness', payload: { issue: 5 }, expectedState: {}, status: 'uncertain',
            createdAt: CREATED, dispatchedAt: CREATED, verifiedAt: '', elapsedMs: null, error: '', receipt: null } as EffectIntent);
        return x.route();
    }],
    ...(['Backlog', 'Ready', 'In review', 'Block'] as const).map(lane =>
        [`a card in ${lane}`, (x: ReturnType<typeof tracker>) => { x.issue.pickupStatus = lane; return x.route(); }] as const),
    ['a bot push since discovery', (x: ReturnType<typeof tracker>) => {
        const pull = x.f.state.prs.find(row => row.number === 121)!;
        pull.head.sha = 'e'.repeat(40); pull.body = 'Synthetic update rebased';
        return x.route();
    }],
    ['a closing-link read on a head different from the REST head', (x: ReturnType<typeof tracker>) => {
        x.closing.headRefOid = 'e'.repeat(40);
        return x.route();
    }],
    ['a description edit since discovery that dropped the link', (x: ReturnType<typeof tracker>) => {
        x.f.state.prs.find(row => row.number === 121)!.body = 'Synthetic update';
        return x.route();
    }],
    ['a bot PR turned draft since adoption', (x: ReturnType<typeof tracker>) => { x.f.state.prs.find(row => row.number === 121)!.draft = true; return x.route(); }],
    ['a bot PR with a commit someone else pushed', (x: ReturnType<typeof tracker>) => { x.f.state.prCommits[121] = ['dependabot[bot]', 'synthetic-person']; return x.route(); }],
    ['a Dependabot PR whose live author is someone else', (x: ReturnType<typeof tracker>) => {
        x.pull.user = { login: 'synthetic-person', type: 'User' };
        return x.route();
    }],
    ['a Dependabot PR with no live author', (x: ReturnType<typeof tracker>) => {
        delete x.pull.user;
        return x.route();
    }],
    ['a hold on the tracker', (x: ReturnType<typeof tracker>) => { HOLDS['GH-5'] = 'Synthetic hold'; return x.route(); }],
    ['a paused Office', (x: ReturnType<typeof tracker>) => { x.f.store.state.paused = true; return x.route(); }],
] as const)('linked pickup refuses %s and writes nothing', async (_, refuse) => {
    const x = tracker();
    expect(await refuse(x)).toBe(false);
    expect(x.state.jobs ?? []).toEqual([]);
    expect(x.writes()).toEqual([]);
    expect(x.state.adoptions?.find(record => record.id === x.record.id)?.status).toBe('adopted');
});

test('a pin-courier PR whose commits are not all GitHub-verified pin-courier commits is not admitted', async () => {
    const x = tracker('pin-courier');
    x.f.state.prCommits[121] = [{ sha: 'c'.repeat(40), author: PIN_COURIER, committer: { login: 'web-flow' }, commit: { verification: { verified: false } } }];
    expect(await x.route()).toBe(false);
    expect(x.state.jobs ?? []).toEqual([]);
    expect(x.writes()).toEqual([]);
});

test('a person-filed issue natively linked to the bot PR gets no handoff from the adoption', async () => {
    const x = tracker(), person: AssignedIssue = { ...x.issue, key: 'GH-7', url: x.f.issueUrl.replace('/5', '/7') };
    expect(await x.route('GH-7', true, x.observed(person.url), [person])).toBe(false);
    expect(x.state.jobs ?? []).toEqual([]);
});

/**
 * Synthetic person-filed issue #7, promoted to Ready by triage, natively linked to the same bot PR #121 as tracker #5.
 * The person issue is the fixture's primary issue so its Ready read-back is served; the tracker needs only the PR read.
 */
async function twoOwners() {
    const f = fakeGitHub(7), state = f.store.state.coordination!;
    state.enabled = true;
    state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
    f.state.cards.push({ id: 'tracker-card', kind: 'Issue', number: 5, status: 'progress' });
    botPull(f, 'pin-courier');
    state.adoptions = [{ id: 'adoption', status: 'adopted', bot: 'pin-courier', issue: 5, pr: 121, url: `https://github.com/${REPOSITORY}/pull/121`,
        title: 'chore(deps): bump synthetic', detail: '', at: CREATED }];
    const [person] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const { project, item, field, option, revision } = person.pickupBoard!;
    const id = `${promotionBase(f.store, 'GH-7')}:triage:1:synthetic`;
    f.store.putEffect({ id, work: { projectId: f.store.project.id, kind: 'issue', id: '7' }, attemptId: id, operation: 'github-project-status',
        target: `${project}:${item}`, authorization: 'office-harness', payload: { project, item, field, option, beforeRevision: 'backlog' },
        expectedState: { url: person.url, issue: 'issue-node', owners: ['JFusco'], option: 'backlog', events: ['added'], generation: 1, assignee: 'JFusco' } satisfies PromotionBefore,
        status: 'verified', createdAt: CREATED, dispatchedAt: CREATED, verifiedAt: CREATED, elapsedMs: null, error: '',
        receipt: { mutation: id, item, field, option, revision } } satisfies EffectIntent<PromotionTarget>);
    person.observedBacklogPromotion = id;
    const trackerUrl = f.issueUrl.replace('/7', '/5');
    const tracker: AssignedIssue = { key: 'GH-5', url: trackerUrl, summary: '[Task] Merge update #121', assignee: 'JFusco', assignees: ['JFusco'],
        status: 'open', statusId: '', updated: CREATED, type: 'GitHub issue', subtask: false, pickupStatus: 'In progress',
        pickupBoard: { project: 'project', item: 'tracker-card', field: 'status', option: 'progress', revision: JSON.stringify(['value-tracker-card', CREATED]) } };
    const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
    // The double links PRs only to its primary issue; this read-back serves the tracker as PR #121's native closing issue.
    const delivery = new GitHubDelivery(f.store, f.engine, (async (program: string, args: string[], options?: any) => {
        const body = options?.input && JSON.parse(options.input);
        if (args[1] !== 'graphql' || !body?.query.includes('OfficePickupClosingIssues')) return f.execute(program, args, options);
        const pull = f.state.prs.find(row => row.number === 121)!;
        return JSON.stringify({ data: { repository: { nameWithOwner: REPOSITORY, pullRequest: { number: 121, url: pull.html_url, state: 'OPEN',
            headRefOid: pull.head.sha, baseRefOid: pull.base.sha, headRefName: pull.head.ref, baseRefName: pull.base.ref,
            closingIssuesReferences: { nodes: [{ number: 5, url: trackerUrl }], pageInfo: { hasNextPage: false } } } } } });
    }) as any);
    const route = (row: AssignedIssue) => linkedPickup(context, delivery, [person, tracker], new Set())(row.key, 121, true,
        { head: HEAD, branch: 'renovate/synthetic', base: 'main', nativeLinks: new Set([row.url]) });
    return { f, state, person, tracker, route };
}

test('a promoted person issue linked to a free bot PR is admitted from Ready', async () => {
    const x = await twoOwners();
    expect(await x.route(x.person)).toBe(true);
    expect(x.state.jobs).toMatchObject([{ key: 'GH-7', pr: 121, automaticStatus: 'Ready', admission: { kind: 'linked-pr' } }]);
});

test('once a promoted person issue holds the bot PR, the adopted tracker gets no handoff', async () => {
    const x = await twoOwners();
    expect(await x.route(x.person)).toBe(true);
    expect(await x.route(x.tracker)).toBe(false);
    expect(x.state.jobs!.map(job => job.key)).toEqual(['GH-7']);
});

test('once the adopted pin-courier tracker holds the bot PR, a promoted person issue cannot take it', async () => {
    const x = await twoOwners();
    expect(await x.route(x.tracker)).toBe(true);
    expect(anotherTrackerOwnsPR(x.state, 'GH-7', 121)).toBe(true);
    expect(anotherTrackerOwnsPR(x.state, 'GH-5', 121)).toBe(false);
    expect(await x.route(x.person)).toBe(false);
    expect(x.state.jobs!.map(job => job.key)).toEqual(['GH-5']);
});

test('with feature assessment on, the tracker waits for its assessment and is admitted once it closes', async () => {
    const x = tracker();
    FEATURE_PLANNING['cms-field-vocabulary'] = { assessment: { enabled: true } };
    expect(await x.route()).toBe(false);
    const episode = latestAssessment(x.f.store, 'GH-5');
    expect(episode).toMatchObject({ disposition: 'pending' });
    expect(x.state.jobs ?? []).toEqual([]);
    closeAssessment(x.f.store, episode!, 'ordinary-by-model');
    expect(await x.route()).toBe(true);
    expect(x.state.jobs).toMatchObject([{ key: 'GH-5', pr: 121, automaticStatus: 'In progress' }]);
    expect(x.writes()).toEqual([]);
});
