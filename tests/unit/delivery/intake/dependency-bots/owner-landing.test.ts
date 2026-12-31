import { settleMajors, verifyMajorTurn } from '../../../../../server/delivery/intake/dependency-bots/settle-major';
import { afterEach, expect, test, vi } from 'vitest';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../../support/fake-github';
import { inspectionOverrides } from '../../../../../server/delivery/closeout/covered-alert/inspection-env';
import { landingIntegration } from '../../../../../server/delivery/intake/dependency-bots/landing-integration';
import { ownerLanding } from '../../../../../server/delivery/intake/dependency-bots/owner-landing';
import { observeReservations } from '../../../../../server/delivery/intake/dependency-bots/observe-reservations';
import { command } from '../../../../../server/workers/process';
import type { DependabotAdoption, EffectIntent, TicketJob } from '../../../../../src/shared';

afterEach(cleanupFakes);
const merge = 'e'.repeat(40), tip = 'd'.repeat(40), tree = 'f'.repeat(40), at = '2026-10-10T00:00:00Z';

function fixture({ job = true, head = HEAD, count = 2 } = {}) {
    const f = fakeGitHub(), { store } = f, branch = 'renovate/office-major-example';
    const url = `https://github.com/${REPOSITORY}/pull/31`, repo = { full_name: REPOSITORY };
    const a: DependabotAdoption = { bot: 'pin-courier', id: 'adopt', pr: 31, issue: 5, url, title: '',
        at, status: 'adopted', majorBranch: branch, detail: '' };
    store.state.coordination!.adoptions = [a];
    const handoff = (overrides: Partial<TicketJob> = {}) =>
        f.candidate({ pr: 31, key: 'GH-5', prUrl: url, branch, existingPR: true, status: 'cancelled', worktree: '', ...overrides });
    if (job) handoff();
    const pull = { number: 31, html_url: url, node_id: 'PR1', state: 'closed', merged: true, merged_at: at, closed_at: at,
        merge_commit_sha: merge, merged_by: { login: 'JFusco', type: 'User' }, user: { login: 'pin-courier[bot]', id: 351979519 },
        base: { repo, ref: 'main' }, head: { repo, ref: branch, sha: head } };
    const tracker = { ...f.state.issue, node_id: 'I1', state: 'closed', state_reason: 'completed', closed_at: at,
        user: { login: 'JFusco' }, body: '<!-- office-pin-courier-pr:31 -->' };
    const event: any = { __typename: 'ClosedEvent', id: 'E1', createdAt: at, closer: { __typename: 'PullRequest', number: 31,
        id: 'PR1', repository: { nameWithOwner: REPOSITORY }, merged: true, mergedAt: at, baseRefName: 'main',
        headRefName: branch, headRefOid: head, mergeCommit: { oid: merge } } };
    const links = { nodes: [{ number: 5, url: f.issueUrl }], pageInfo: { hasNextPage: false } };
    const data = { repository: { nameWithOwner: REPOSITORY, issue: { id: 'I1', number: 5, state: 'CLOSED', stateReason: 'COMPLETED',
        closedAt: at, timelineItems: { nodes: [event] } }, pullRequest: { id: 'PR1', state: 'MERGED', url, headRefOid: head, closingIssuesReferences: links } } };
    const runs = Array.from({ length: count }, (_, id) => ({ id: id + 1, run_attempt: 1, head_sha: merge, head_branch: 'main', name: 'test',
        event: 'push', status: 'completed', conclusion: 'success' }));
    const page = { workflow_runs: runs, total_count: count };
    const landed = { sha: merge, tree: { sha: tree }, parents: [{ sha: 'a'.repeat(40) }] as { sha?: string }[] };
    const compare = { status: 'ahead', base_commit: { sha: merge }, merge_base_commit: { sha: merge }, ahead_by: 3, behind_by: 0 };
    const endpoints: Record<string, any> = { 'pulls/31': pull, 'issues/5': tracker, 'commits/main': { sha: tip },
        ['compare/' + merge + '...' + tip]: compare, ['git/commits/' + merge]: landed,
        ['actions/runs?head_sha=' + merge + '&per_page=100']: page };
    const api = vi.fn(async (path: string) => endpoints[path]);
    const local = { tree: '' };
    const execute = vi.fn(async (program: string, args: string[], options?: any) => {
        if (program === 'git') return args[0] === 'rev-parse' ? '/synthetic/objects' : local.tree;
        return JSON.stringify(args[1] === 'graphql' ? { data } : await api(args[1].slice(('repos/' + REPOSITORY + '/').length)));
    });
    const read = () => ownerLanding({ store, api, execute }, a, pull, tracker);
    const observe = () => observeReservations(store, execute, []);
    return { delivery: f.delivery, store, read, observe, a, pull, tracker, event, links, runs, page, compare, landed, local, execute, handoff, data, endpoints, api };
}

test.each([true, false])('an owner merge waits for its exact landing then settles once, with job %s', async job => {
    const { delivery, store, execute, a, runs } = fixture({ job, head: BASE });
    store.state.coordination!.enabled = true;
    Object.assign(delivery, { execute });
    runs[0].conclusion = 'failure';
    await settleMajors(delivery);
    expect(a.majorSettlement).toBeUndefined();
    expect(a.majorFollowup).toContain('failed');
    runs[0].conclusion = 'success';
    await settleMajors(delivery);
    expect(a.majorSettlement?.proof, a.majorFollowup).toMatchObject({ outcome: 'merged', head: BASE, landing: { status: 'passed' } });
    const original = structuredClone(a.majorSettlement);
    await settleMajors(delivery);
    expect(a.majorSettlement).toEqual(original);
    expect(store.state.coordination?.notices?.entries ?? []).toEqual([]);
    expect(execute.mock.calls.every(([, , options]) => options.readOnly)).toBe(true);
});

test.each([
    { head: BASE, count: 3 }, { head: BASE, count: 2 }, { head: HEAD, count: 2 }, { head: BASE, count: 2, job: false },
])('the four landing shapes pass with missing historical objects and an advanced target $count', async options => {
    const { read, store, execute } = fixture(options);
    const before = structuredClone(store.state);
    expect(await read()).toMatchObject({ status: 'passed', proof: { head: options.head, merge, event: 'E1', integration: { tip, tree } } });
    expect(execute.mock.calls.every(([, , options]) => options.readOnly)).toBe(true);
    expect(store.state).toEqual(before);
});

test('a manual reclosure requires an independent native link and cannot override a different closer or reopen', async () => {
    const { event, links, read, observe, a } = fixture();
    event.closer.number++;
    expect((await read()).status).toBe('closure');
    event.closer = null;
    expect((await read()).status).toBe('passed');
    const matching = links.nodes.splice(0);
    links.pageInfo.hasNextPage = true;
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'unavailable' }, reason: 'wait' });
    links.pageInfo.hasNextPage = false;
    expect((await read()).status).toBe('closure');
    links.nodes = matching;
    expect((await read()).status).toBe('passed');
    event.__typename = 'ReopenedEvent';
    expect((await read()).status).toBe('closure');
});

test('a clean integration disagreement, wrong target, owner or uncertain Office dispatch stays visible', async () => {
    const { read, local, pull, compare, store, a, observe } = fixture();
    local.tree = BASE;
    expect((await read()).status).toBe('conflict');
    local.tree = tree;
    expect((await read()).status).toBe('passed');
    const ahead = compare.ahead_by;
    Reflect.deleteProperty(compare, 'ahead_by');
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'unavailable' }, reason: 'wait' });
    compare.ahead_by = ahead;
    expect((await read()).status).toBe('passed');
    compare.behind_by = 1;
    expect((await read()).status).toBe('target');
    compare.behind_by = 0;
    pull.base.ref = 'wrong';
    expect((await read()).status).toBe('identity');
    pull.base.ref = 'main';
    pull.merged_by.login = 'someone';
    expect((await read()).status).toBe('identity');
    pull.merged_by.login = 'JFusco';
    store.putEffect({ id: 'old', operation: 'github-merge', target: a.url, status: 'uncertain',
        work: { projectId: store.project.id, kind: 'delivery', id: 'old' }, dispatchedAt: at } as EffectIntent);
    expect((await read()).status).toBe('office');
});

test('a two-parent landing distinguishes an unreadable second parent from a contradictory one', async () => {
    const { read, landed } = fixture();
    landed.parents.push({});
    expect(await read()).toEqual({ status: 'unavailable' });
    landed.parents = [{}, { sha: BASE }];
    expect(await read()).toMatchObject({ status: 'conflict', proof: { integration: { conflict: true } } });
    landed.parents = [{}];
    expect((await read()).status).toBe('passed');
});

test('a rejected tracker read waits with the saved merge identity and a fresh read recovers', async () => {
    const { a, execute, observe } = fixture();
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('passed');
    execute.mockRejectedValueOnce(new Error('tracker unavailable'));
    await observe();
    expect(execute.mock.lastCall?.[1][1]).toBe(`repos/${REPOSITORY}/issues/5`);
    expect(a.reservationObservation).toMatchObject({ pull: 'merged', head: HEAD, merge, tracker: 'closed',
        landing: { status: 'unavailable' }, reason: 'wait', next: expect.stringContaining('next permitted poll') });
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('passed');
});

test('partial target, PR and closure reads wait with the saved merge and recover on the next poll', async () => {
    const { a, observe, endpoints, landed, pull, data, event } = fixture();
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('passed');
    const check = async (status: string, reason: string) => {
        await observe();
        expect(a.reservationObservation).toMatchObject({ pull: 'merged', head: HEAD, merge, landing: { status }, reason });
    };
    for (const [record, field] of [
        [endpoints['commits/main'], 'sha'], [landed, 'sha'], [landed, 'tree'], [endpoints, 'pulls/31'],
        [pull.head, 'sha'], [pull, 'merge_commit_sha'], [data.repository, 'issue'], [data.repository.issue.timelineItems, 'nodes'],
    ] as const) {
        const saved = Reflect.get(record, field);
        Reflect.deleteProperty(record, field);
        await check('unavailable', 'wait');
        Reflect.set(record, field, saved);
        await check('passed', 'wait');
    }
    landed.sha = BASE;
    await check('target', 'evidence');
    landed.sha = merge;
    pull.head.sha = BASE;
    await check('identity', 'evidence');
    pull.head.sha = HEAD;
    const closer = event.closer;
    event.closer = null;
    const nativePull = data.repository.pullRequest;
    Reflect.deleteProperty(data.repository, 'pullRequest');
    await check('unavailable', 'wait');
    data.repository.pullRequest = nativePull;
    await check('passed', 'wait');
    event.closer = closer;
    Reflect.deleteProperty(closer, 'mergeCommit');
    await check('unavailable', 'wait');
    closer.mergeCommit = { oid: merge };
    await check('passed', 'wait');
});

test('a tree mismatch records failed push evidence through a green retry and an Actions outage', async () => {
    const { a, observe, local, runs, endpoints, api } = fixture();
    local.tree = BASE;
    runs[0].conclusion = 'failure';
    const failure = { merge, runs: [{ id: runs[0].id, attempt: 1, conclusion: 'failure' }] };
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'conflict', push: { status: 'failed' } }, failedPush: failure });
    Object.assign(runs[0], { run_attempt: 2, conclusion: 'success' });
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'conflict', push: { status: 'passed' } }, failedPush: failure });
    api.mockImplementation(async path => {
        if (path.startsWith('actions/')) throw Error('Actions unavailable');
        return endpoints[path];
    });
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'conflict', proof: { integration: { conflict: true } } }, failedPush: failure });
    expect(a.reservationObservation?.landing).not.toHaveProperty('push');
    local.tree = tree;
    await observe();
    expect(a.reservationObservation?.landing).toEqual({ status: 'unavailable' });
});

test.each([false, true])('a tree mismatch survives missing Git objects with tracker outage %s', async outage => {
    const { a, execute, observe, local, compare, runs, tracker } = fixture();
    local.tree = BASE;
    await observe();
    expect(a.reservationObservation?.landing).toMatchObject({ status: 'conflict', proof: { integration: { comparison: BASE } } });
    local.tree = '';
    if (outage) {
        execute.mockRejectedValueOnce(new Error('tracker unavailable'));
        await observe();
        expect(a.reservationObservation).toMatchObject({ landing: { status: 'unavailable' },
            integrationConflict: { head: HEAD, merge, integration: { comparison: BASE } } });
    }
    await observe();
    expect(a.reservationObservation).toMatchObject({ reason: 'evidence',
        landing: { status: 'conflict', proof: { integration: { comparison: BASE, conflict: true } }, push: { status: 'passed' } } });
    compare.behind_by = 1;
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('target');
    compare.behind_by = 0;
    tracker.state = 'open';
    await observe();
    expect(a.reservationObservation).toMatchObject({ tracker: 'open', reason: 'decision' });
    tracker.state = 'closed';
    runs[0].status = 'queued';
    await observe();
    expect(a.reservationObservation?.landing).toMatchObject({ status: 'conflict', push: { status: 'pending' } });
    a.id = 'another-adoption';
    runs[0].status = 'completed';
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('passed');
    expect(a.reservationObservation).not.toHaveProperty('integrationConflict');
});

test('a pending push may finish, a failed push is retained, and evidence alone never releases the adoption', async () => {
    const { a, store, observe, runs } = fixture();
    runs[0].status = 'queued';
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('pending');
    runs[0].status = 'completed';
    runs[0].conclusion = 'failure';
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('failed');
    runs[0].conclusion = 'success';
    await observe();
    expect(a.reservationObservation?.landing?.status).toBe('passed');
    expect(a.reservationObservation?.failedPush?.runs[0].conclusion).toBe('failure');
    expect(a.status).toBe('adopted');
    expect(store.state.coordination?.jobs).toHaveLength(1);
});

test.each([false, true])('only explicit failure is retained through a passing retry with short page %s', async short => {
    const { a, observe, runs, page } = fixture();
    Object.assign(runs[0], { conclusion: null });
    for (const conclusion of [null, undefined]) {
        if (conclusion === undefined) Reflect.deleteProperty(runs[0], 'conclusion');
        await observe();
        expect(a.reservationObservation).toMatchObject({ landing: { status: 'incomplete' }, reason: 'wait' });
        expect(a.reservationObservation).not.toHaveProperty('failedPush');
    }
    runs[0].conclusion = 'failure';
    if (short) page.total_count++;
    const failure = { merge, runs: [{ id: runs[0].id, attempt: 1, conclusion: 'failure' }] };
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: short ? 'incomplete' : 'failed' }, failedPush: failure });
    page.total_count = runs.length;
    Object.assign(runs[0], { run_attempt: 2, conclusion: 'success' });
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'passed' }, failedPush: failure });
});

test.each(['target', 'merge'])('a saved failure for another %s cannot displace the current failure', async changed => {
    const { a, store, observe, runs, pull, event, endpoints } = fixture();
    runs[0].conclusion = 'failure';
    await observe();
    expect(a.reservationObservation).toMatchObject({ target: 'main', failedPush: { merge, runs: [{ id: 1 }] } });
    if (changed === 'target') {
        store.project.target = pull.base.ref = event.closer.baseRefName = 'release';
        endpoints['commits/release'] = endpoints['commits/main'];
        for (const run of runs) run.head_branch = 'release';
    } else {
        a.reservationObservation!.failedPush!.merge = BASE;
    }
    runs[0].id = 3;
    const failure = { merge, runs: [{ id: 3, attempt: 1, conclusion: 'failure' }] };
    await observe();
    expect(a.reservationObservation).toMatchObject({ target: store.project.target, landing: { status: 'failed' }, failedPush: failure });
    Object.assign(runs[0], { run_attempt: 2, conclusion: 'success' });
    await observe();
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'passed' }, failedPush: failure });
});

test.each([true, false])('a dependent completing during the push read preserves the failure with matched handoff %s', async job => {
    const { a, observe, runs, handoff, endpoints, api } = fixture({ job });
    const dependent = handoff({ pr: 32, key: 'GH-6', status: 'queued', dependsOnPR: a.pr });
    const dependency = job ? { job: { dependentWork: true } } : { dependentPull: true };
    await observe();
    expect(a.reservationObservation).toMatchObject(dependency);
    runs[0].conclusion = 'failure';
    const failure = { merge, runs: [{ id: runs[0].id, attempt: 1, conclusion: 'failure' }] };
    await api.withImplementation(async path => {
        if (path.startsWith('actions/')) dependent.status = 'completed';
        return endpoints[path];
    }, observe);
    expect(a.reservationObservation).toMatchObject({ landing: { status: 'failed' }, failedPush: failure });
    expect(a.reservationObservation).not.toHaveProperty(job ? 'job.dependentWork' : 'dependentPull');
    dependent.status = 'queued';
    Object.assign(runs[0], { run_attempt: 2, conclusion: 'success' });
    await observe();
    expect(a.reservationObservation).toMatchObject({ ...dependency, landing: { status: 'passed' }, failedPush: failure });
});

test.each(['adoption', 'target', 'handoff'])('the observer discards an in-flight push result after the %s changes', async changed => {
    const { a, store, observe, handoff, endpoints, api } = fixture();
    api.mockImplementation(async path => {
        if (path.startsWith('actions/')) {
            if (changed === 'adoption') a.id = 'replacement';
            if (changed === 'target') store.project.target = 'release';
            if (changed === 'handoff') handoff();
        }
        return endpoints[path];
    });
    await observe();
    expect(api).toHaveBeenCalledWith(expect.stringMatching(/^actions\//));
    expect(a.reservationObservation).toBeUndefined();
});

test('an earlier cancelled handoff with a recorded merge attempt is an Office merge', async () => {
    const { a, observe, read, handoff, store } = fixture({ job: false });
    const earlier = handoff({ mergeIntentId: 'prepared' }), latest = handoff();
    expect((await read()).status).toBe('passed');
    earlier.mergeAttempt = { head: earlier.head, at };
    expect(store.getEffect(earlier.mergeIntentId!)).toBeUndefined();
    expect(await read()).toEqual({ status: 'office' });
    await observe();
    expect(a.reservationObservation).toMatchObject({ job: { id: latest.id }, landing: { status: 'office' } });
});

test('only a complete page of applicable push runs counts', async () => {
    const { runs, read, page } = fixture({ count: 1 });
    page.total_count = 101;
    expect((await read()).status).toBe('incomplete');
    page.total_count = 2;
    expect((await read()).status).toBe('incomplete');
    page.total_count = 1;
    const original = { ...runs[0] };
    for (const change of [{ head_sha: tip }, { head_branch: 'other' }, { event: 'pull_request' }]) {
        Object.assign(runs[0], original, change);
        expect((await read()).status).toBe('missing');
    }
    runs.length = page.total_count = 0;
    expect((await read()).status).toBe('missing');
});

test('an unclassified run or a repeated run attempt cannot complete push coverage', async () => {
    const { runs, observe, a } = fixture();
    const observeStatus = async (status: string) => {
        await observe();
        expect(a.reservationObservation).toMatchObject({ landing: { status }, reason: 'wait' });
    };
    const second = { ...runs[1] };
    Reflect.deleteProperty(runs[1], 'head_branch');
    await observeStatus('incomplete');
    runs[1] = { ...runs[0] };
    await observeStatus('incomplete');
    runs[1].run_attempt++;
    await observeStatus('passed');
    const failed = { ...second, conclusion: 'failure' };
    for (const change of [{ head_sha: 'abc' }, { event: '   ' }, { event: 1 }]) {
        runs[1] = { ...failed };
        Object.assign(runs[1], change);
        await observeStatus('incomplete');
    }
    runs[1] = { ...failed, head_sha: tip };
    await observeStatus('passed');
    runs[1] = { ...second, head_branch: 'other', conclusion: 'failure' };
    await observeStatus('passed');
    runs[1] = { ...second, event: 'pull_request', conclusion: 'failure' };
    Reflect.deleteProperty(runs[1], 'head_branch');
    await observeStatus('passed');
});

test('real Git reconstructs a squash tree in disposable storage', async () => {
    const { root, store } = fakeGitHub();
    const repo = store.project.repo, expectedRepo = join(root, 'expected-tree');
    const env = { GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_ALLOW_PROTOCOL: 'none',
        GIT_AUTHOR_NAME: 'Landing fixture', GIT_AUTHOR_EMAIL: 'landing@example.test',
        GIT_COMMITTER_NAME: 'Landing fixture', GIT_COMMITTER_EMAIL: 'landing@example.test' };
    const git = async (args: string[], input?: string, cwd = repo) =>
        (await command('git', args, { cwd, input, env, envRemove: inspectionOverrides() })).trim();
    await mkdir(expectedRepo);
    await git(['init', '--bare', '--quiet', '--template=']);
    await git(['init', '--bare', '--quiet', '--template='], undefined, expectedRepo);
    const blob = await git(['hash-object', '-w', '--stdin'], 'fixture\n');
    const entry = (name: string) => `100644 blob ${blob}\t${name}\n`;
    const empty = await git(['mktree'], '');
    const baseTree = await git(['mktree'], entry('base.txt'));
    const headTree = await git(['mktree'], entry('head.txt'));
    const common = await git(['commit-tree', empty, '-m', 'common']);
    const base = await git(['commit-tree', baseTree, '-p', common, '-m', 'base']);
    const head = await git(['commit-tree', headTree, '-p', common, '-m', 'head']);
    await git(['update-ref', 'refs/heads/main', base]);
    await git(['update-ref', 'refs/heads/candidate', head]);
    const cleanTree = await git(['mktree', '--missing'], entry('base.txt') + entry('head.txt'), expectedRepo);
    const inventory = async () => ({
        refs: await git(['show-ref', '--head']),
        objects: (await git(['cat-file', '--batch-all-objects', '--batch-check=%(objectname)'])).split('\n').sort(),
    });
    const before = await inventory();
    expect(before.objects).not.toContain(cleanTree);
    let landedTree = cleanTree;
    const api = async (path: string) => path === 'commits/main' ? { sha: merge }
        : path === 'git/commits/' + merge ? { sha: merge, tree: { sha: landedTree }, parents: [{ sha: base }] } : undefined;
    const source = { store, execute: command, api };
    expect(await landingIntegration(source, merge, head)).toEqual({ tip: merge, base, tree: cleanTree, comparison: cleanTree, conflict: false });
    landedTree = baseTree;
    expect(await landingIntegration(source, merge, head)).toEqual({ tip: merge, base, tree: baseTree, comparison: cleanTree, conflict: true });
    const missingHead = '0'.repeat(40);
    expect(await landingIntegration(source, merge, missingHead)).toEqual({ tip: merge, base, tree: baseTree });
    expect(await inventory()).toEqual(before);
});

// The seven initial stops and thirteen upgrades. Only the provider shape and end state are reproduced.
const stopped = [
    ['qa', false], ['published', true], ['qa', true], ['pre-qa', true], ['qa', true], ['qa', true], ['review', true],
    ['qa', true], ['sandbox', true], ['qa', true], ['sandbox', true], ['qa', false], ['sandbox', false],
    ['qa', false], ['qa', false], ['qa', false], ['qa', false], ['qa', false], ['qa', false], ['qa', true],
] as const;
test.each(stopped.map(([stop, changed], i) => ({ stop, changed, i })))(
    'history $i preserves $stop evidence with head change $changed', async ({ stop, changed, i }) => {
        const { delivery, store, execute, a } = fixture({ head: changed ? BASE : HEAD });
        const c = store.state.coordination!, job = delivery.jobs[0];
        c.enabled = true;
        Object.assign(delivery, { execute });
        const published = stop === 'published';
        const review = stop === 'review';
        Object.assign(job, { head: HEAD, status: 'blocked', existingPR: !published, stage: review ? 'lead-pr' : published ? 'merge' : 'validate',
            detail: 'Original stop', steps: review || stop === 'qa' ? [{ stage: review ? 'major-review' : 'major-checks',
                result: { receipts: [], outcome: 'blocked', blocker: 'Retain this finding' } }] : [] });
        if (!published && i % 2) a.status = 'withdrawn';
        if (stop !== 'pre-qa' && !published) store.state.workLog = [{ id: 'worker', requestId: job.id, ticket: job.key,
            status: stop === 'sandbox' ? 'completed' : 'blocked', executionStatus: 'completed', endedAt: at,
            stage: review ? 'github-major-review' : 'github-major-checks' } as never];
        const before = structuredClone({ steps: job.steps, workLog: store.state.workLog });
        await settleMajors(delivery);
        await settleMajors(delivery);
        expect({ steps: job.steps, workLog: store.state.workLog }).toEqual(before);
        if (published) {
            expect(a.majorSettlement).toBeUndefined();
            expect(job.status).toBe('blocked');
            expect(a.majorFollowup).toMatch(/history/);
        } else {
            expect(job.status, a.majorFollowup).toBe('cancelled');
            expect(a.majorSettlement?.proof).toMatchObject({ outcome: 'merged', head: changed ? BASE : HEAD });
        }
        expect(execute.mock.calls.every(([, , options]) => options.readOnly)).toBe(true);
    });

test.each([false, true])('settlement honors the saved integration mismatch for the same adoption %s', async sameAdoption => {
    const { a, delivery, store, execute, local, observe } = fixture();
    store.state.coordination!.enabled = true;
    Object.assign(delivery, { execute });
    local.tree = BASE;
    await observe();
    expect(a.reservationObservation?.integrationConflict).toBeDefined();
    if (!sameAdoption) a.id = 'unrelated-adoption';
    local.tree = '';
    await settleMajors(delivery);
    await settleMajors(delivery);
    if (sameAdoption) {
        expect(a.majorSettlement).toBeUndefined();
        expect(a.majorFollowup).toContain('differ from the expected integration');
        local.tree = tree;
        await settleMajors(delivery);
    }
    expect(a.majorSettlement?.proof.outcome, a.majorFollowup).toBe('merged');
    local.tree = '';
    expect(await verifyMajorTurn({ delivery, stores: () => new Map([[store.project.id, store]]) }, [a])).toBe(true);
});

test('only the exact latest PR closure may trail the issue by one second', async () => {
    const { read, event, a, store, execute, delivery } = fixture({ head: BASE });
    for (const seconds of [-1, 2, 1]) {
        event.createdAt = new Date(Date.parse(at) + seconds * 1000).toISOString();
        if (seconds !== 1) expect((await read()).status).toBe('closure');
    }
    const closer = event.closer;
    for (const other of [null, { ...closer, number: 50 }, { ...closer, headRefOid: HEAD }]) {
        event.closer = other;
        expect((await read()).status).toBe('closure');
    }
    event.closer = closer;
    expect((await read()).proof).toMatchObject({ event: event.id, eventAt: event.createdAt, closedAt: at });
    store.state.coordination!.enabled = true;
    await settleMajors(Object.assign(delivery, { execute }));
    expect(a.majorSettlement?.proof.outcome).toBe('merged');
});
