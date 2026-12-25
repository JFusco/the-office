import { relinkPinCourier } from '../../../../../server/delivery/intake/dependency-bots/relink-pin-courier';
import { dependabotPR } from '../../../../../server/delivery/intake/dependabot/qualify';

import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD, REPOSITORY } from '../../support/fake-github';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../../server/delivery/intake/dependency-bots/pin-courier';
import { adoptDependabot } from '../../../../../server/delivery/intake/dependabot/adopt';
import { dependabotReviewGuidance } from '../../../../../server/delivery/intake/dependabot/review-guidance';
import { trackingMarker } from '../../../../../server/delivery/intake/dependabot/tracking-issue';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { pendingTrackerLink } from '../../../../../server/delivery/intake/dependency-bots/pending-tracker-link';
import type { AssignedIssue, EffectIntent } from '../../../../../src/shared';
import { sharedPullInventory } from '../../../../../server/delivery/intake/shared-pr-inventory';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
function fixture() {
    const f = fakeGitHub();
    f.store.state.coordination!.enabled = true;
    f.state.cards = [{ id: 'pr-card', kind: 'PullRequest', number: 314, status: 'ready' }];
    Object.assign(f.state.issue, { title: '', body: '', assignees: [] });
    const pr: any = { number: 314, html_url: `https://github.com/${REPOSITORY}/pull/314`, state: 'open', draft: false,
        user: { login: 'pin-courier[bot]', id: 351979519 }, title: 'chore(deps): bump cms-field-vocabulary to v1.3.10',
        body: 'Renovate update details', lastEditedAt: '2026-11-09T22:33:03Z', editor: { __typename: 'Bot', login: 'pin-courier', databaseId: 351979519 }, head: { sha: HEAD, ref: 'renovate/cms-field-vocabulary-1.x', repo: { full_name: REPOSITORY } },
        base: { ref: 'main', sha: BASE, repo: { full_name: REPOSITORY } } };
    f.state.prs.push(pr);
    const commits = [{ author: { ...pr.user }, committer: { login: 'web-flow' }, commit: { verification: { verified: true } } }];
    const execute = async (program: string, args: string[], options?: any) => {
        if (args[1] === 'graphql' && JSON.parse(options.input).query.includes('pullRequest(number:$number)')) {
            const nodes = /Closes #5\b/.test(pr.body) ? [{ number: 5, url: f.issueUrl }] : [];
            return JSON.stringify({ data: { repository: { pullRequest: { id: 'original-pr', url: pr.html_url, state: pr.state.toUpperCase(), headRefOid: pr.head.sha,
                body: pr.body, editor: pr.editor, lastEditedAt: pr.lastEditedAt, closingIssuesReferences: { nodes, pageInfo: { hasNextPage: false } } } } } });
        }
        return args[1]?.includes('/commits?') ? JSON.stringify([commits]) : f.execute(program, args, options);
    };
    const adopt = () => adoptDependencyBot(f.store, execute, f.delivery.jobs, f.store.state.coordination!.pickup!, pinCourier);
    return { f, pr, commits, execute, adopt };
}
test('central companion enters the existing adoption and native-link path without issue creation', async () => {
    vi.stubEnv('OFFICE_PIN_COURIER_CENTRAL_ISSUES', 'true');
    const { f, pr, adopt } = fixture();
    Object.assign(f.state.issue, { node_id: 'issue-node-5', user: { login: 'pin-courier[bot]', id: 351979519 }, assignees: [],
        body: `<!-- pin-courier-companion:v1 ${REPOSITORY}#314 -->\n${trackingMarker(314, 'pin-courier')}` });
    const original = structuredClone(f.state.issue);
    await adopt();
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ bot: 'pin-courier', status: 'adopted', issue: 5 });
    expect(pr.body).toContain('Closes #5');
    expect(f.state.issue).toEqual(original);
    expect(f.state.calls.some(call => /issues .*POST/.test(call))).toBe(false);
    await adopt();
    expect(f.store.state.coordination!.adoptions![0].issue).toBe(5);
});
test('handoff waits for a missing issue without adopting a second implementation', async () => {
    vi.stubEnv('OFFICE_PIN_COURIER_CENTRAL_ISSUES', 'true');
    const { f, adopt } = fixture();
    await adopt();
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ status: 'blocked', issue: 0 });
    expect(f.store.state.coordination!.adoptions![0].detail).toContain('awaits its central companion');
    expect(f.state.calls.some(call => /POST|PATCH/.test(call))).toBe(false);
});
test('verified Ready pin-courier PR gets one assigned linked issue and ordinary existing-PR review', async () => {
    const { f, pr, execute, adopt } = fixture();
    await adopt();
    expect(f.state.issue).toMatchObject({ title: '[Task] Merge pin-courier update #314', assignees: [{ login: 'JFusco' }] });
    expect(f.state.issue.body).toContain(trackingMarker(314, 'pin-courier'));
    expect(pr.body).toBe('Renovate update details\n\nCloses #5\n');
    expect(f.state.cards.every(card => card.status === 'review')).toBe(true);
    await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl, pickupStatus: 'In review' }] as any);
    const job = f.delivery.jobs[0];
    expect(job).toMatchObject({ stage: 'prepare-pr', existingPR: true, pr: 314 });
    expect(dependabotReviewGuidance(f.store, { ...job, stage: 'lead-pr' })).toBe('');
    const writes = f.state.calls.filter(call => /POST|PATCH/.test(call)).length;
    await adopt();
    await adoptDependabot(f.store, execute, f.delivery.jobs, f.store.state.coordination!.pickup!);
    expect(f.state.calls.filter(call => /POST|PATCH/.test(call))).toHaveLength(writes);
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ bot: 'pin-courier', status: 'adopted', issue: 5 });
});
test.each(['wrong-id', 'unsigned', 'human-commit', 'fork', 'target', 'draft', 'branch', 'backlog', 'paused'])(
    '%s does not authorize pin-courier adoption', async scenario => {
        const { f, pr, commits, adopt } = fixture();
        if (scenario === 'wrong-id') pr.user.id = 1;
        if (scenario === 'unsigned') commits[0].commit.verification.verified = false;
        if (scenario === 'human-commit') commits[0].author.login = 'JFusco';
        if (scenario === 'fork') pr.head.repo.full_name = 'someone/brain';
        if (scenario === 'target') pr.base.ref = 'release';
        if (scenario === 'draft') pr.draft = true;
        if (scenario === 'branch') pr.head.ref = 'codex/anything';
        // Under manual pickup (`[]`) a Backlog card is not the pickup lane; by default Backlog is adopted automatically.
        if (scenario === 'backlog') { f.store.project.autoAdopt = []; f.state.cards[0].status = 'backlog'; }
        if (scenario === 'paused') f.store.state.paused = true;
        await adopt();
        expect(f.state.issue.body).toBe('');
        expect(f.state.calls.some(call => /POST|PATCH/.test(call))).toBe(false);
    });
test('a rebased pin-courier PR retains its own tracking marker and is relinked once', async () => {
    const { f, pr, adopt } = fixture();
    await adopt();
    await f.delivery.discover([{ key: 'GH-5', url: f.issueUrl }] as any);
    pr.body = 'New release'; pr.head.sha = 'e'.repeat(40);
    await adopt();
    expect(pr.body).toContain('Closes #5');
    expect(f.state.calls.filter(call => call.includes('PATCH'))).toHaveLength(2);
});
test('a changed bot head at the write boundary stops before creating a tracking issue', async () => {
    const { f, pr, execute } = fixture();
    const changed = async (program: string, args: string[], options?: any) => args[1]?.endsWith('/pulls/314')
        ? JSON.stringify({ ...pr, head: { ...pr.head, sha: 'e'.repeat(40) } }) : execute(program, args, options);
    await adoptDependencyBot(f.store, changed, f.delivery.jobs, f.store.state.coordination!.pickup!, pinCourier);
    expect(f.store.state.coordination!.adoptions![0]).toMatchObject({ status: 'blocked' });
    expect(f.state.calls.some(call => /POST|PATCH/.test(call))).toBe(false);
});
test('a known tracking issue that loses its assignment is preserved without a replacement', async () => {
    const { f, adopt } = fixture();
    await adopt();
    const writes = f.state.calls.filter(call => /POST|PATCH/.test(call)).length;
    f.store.state.coordination!.adoptions![0].status = 'blocked';
    f.state.issue.assignees = []; f.state.cards[0].status = 'ready';
    await adopt();
    expect(f.store.state.coordination!.adoptions![0].detail).toContain('Known tracking issue #5');
    expect(f.state.calls.filter(call => /POST|PATCH/.test(call))).toHaveLength(writes);
});
test.each(['progress', 'block', 'done'])('owned tracking issue in %s permits only a real review handoff', async lane => {
    const { f, adopt } = fixture();
    Object.assign(f.state.issue, { body: trackingMarker(314, 'pin-courier'), user: { login: 'JFusco' }, assignees: [{ login: 'JFusco' }], node_id: 'issue-node-5' });
    f.state.cards.push({ id: 'issue-card', kind: 'Issue', number: 5, status: lane });
    await adopt();
    expect(f.store.state.coordination!.adoptions![0].status).toBe(lane === 'progress' ? 'adopted' : 'blocked');
    expect(f.state.cards.find(c => c.kind === 'Issue')!.status).toBe(lane === 'progress' ? 'review' : lane);
});

async function adoptedRewrite() {
    const x = fixture(); await x.adopt();
    await x.f.delivery.discover([{ key: 'GH-5', url: x.f.issueUrl }] as any);
    x.f.delivery.jobs[0].head = HEAD;
    x.pr.body = 'Renovate refreshed the same head';
    return x;
}
test('same-head bot body refresh restores the exact native issue link once and retains its original verified effect', async () => {
    const x = await adoptedRewrite(), record = x.f.store.state.coordination!.adoptions![0];
    const id = `harness:${record.id}:pr-body:314:${HEAD}`, original = x.f.store.getEffect(id);
    await x.adopt(); await x.adopt();
    expect(x.pr.body).toBe('Closes #5\n\nRenovate refreshed the same head');
    expect(x.f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(2);
    expect(x.f.store.getEffect(id)).toEqual(original);
    expect(record).toMatchObject({ status: 'adopted', issue: 5, pr: 314 });
    expect(x.f.delivery.jobs).toHaveLength(1);
    expect(x.f.state.cards.every(c => c.status === 'review')).toBe(true);
});
test.each(['lands', 'uncertain'] as const)('a dispatched link repair PATCH that %s leaves the shared open-PR rows stale', async outcome => {
    const x = await adoptedRewrite(), shared = sharedPullInventory({ store: x.f.store, execute: x.execute as any });
    let invalidated = 0;
    const inventory = { read: shared.read, invalidate: () => { invalidated++; shared.invalidate(); } };
    if (outcome === 'uncertain') x.f.state.fail = (_program, args) => args.includes('PATCH') ? 'timeout' : false;
    await adoptDependencyBot(x.f.store, x.execute, x.f.delivery.jobs, x.f.store.state.coordination!.pickup!, pinCourier, inventory);
    expect(x.pr.body).toBe(outcome === 'lands' ? 'Closes #5\n\nRenovate refreshed the same head' : 'Renovate refreshed the same head');
    expect(invalidated).toBe(1);
});
test.each(['human', 'unknown', 'wrong-bot-id', 'paused', 'draining', 'active-worker', 'claim', 'wrong-issue', 'uncertain', 'prepared'])(
    '%s cannot authorize a new same-head link PATCH', async reason => {
        const x = await adoptedRewrite(), record = x.f.store.state.coordination!.adoptions![0], job = x.f.delivery.jobs[0];
        if (reason === 'human') x.pr.editor = { __typename: 'User', login: 'JFusco' };
        if (reason === 'unknown') x.pr.editor = null;
        if (reason === 'wrong-bot-id') x.pr.editor.databaseId = 1;
        if (reason === 'paused') x.f.store.state.paused = true;
        if (reason === 'draining') x.f.store.state.draining = true;
        if (reason === 'active-worker') x.f.store.state.workLog = [{ requestId: job.id, status: 'running' }] as any;
        if (reason === 'claim') x.f.store.activeClaims = () => [{ work: { kind: 'delivery', id: job.id } }] as any;
        if (reason === 'wrong-issue') x.f.state.issue.assignees = [];
        const effect = x.f.store.getEffect(`harness:${record.id}:pr-body:314:${HEAD}`)!;
        if (reason === 'uncertain' || reason === 'prepared') { effect.status = reason; x.f.store.putEffect(effect); }
        await x.adopt();
        expect(x.pr.body).toBe('Renovate refreshed the same head');
        expect(x.f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(1);
        if (reason === 'uncertain') expect(x.f.store.getEffect(effect.id)?.status).toBe('uncertain');
    });
test.each(['head', 'body', 'pause'] as const)('a concurrent %s change before PATCH preserves the observed rewrite', async change => {
    const x = await adoptedRewrite(); let reads = 0;
    const execute = async (program: string, args: string[], options?: any) => {
        if (args[1] === 'graphql' && JSON.parse(options.input).query.includes('pullRequest(number:$number)') && ++reads === 2) {
            if (change === 'head') x.pr.head.sha = 'e'.repeat(40);
            if (change === 'body') x.pr.body = 'Concurrent human text';
            if (change === 'pause') x.f.store.state.paused = true;
        }
        return x.execute(program, args, options);
    };
    await adoptDependencyBot(x.f.store, execute, x.f.delivery.jobs, x.f.store.state.coordination!.pickup!, pinCourier);
    expect(x.f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(1);
    if (change === 'body') expect(x.pr.body).toBe('Concurrent human text');
});

test.each(['lead-pr', 'draft', 'update-base'] as const)('a verified restored link resumes only the original %s preflight', async stage => {
    const x = await adoptedRewrite(), job = x.f.delivery.jobs[0];
    Object.assign(job, { stage, status: 'blocked', detail: 'Error: PR is not natively linked to this exact project issue' });
    const before = structuredClone(job);
    await x.adopt();
    expect(job).toMatchObject({ id: before.id, stage, status: 'queued', head: before.head, steps: before.steps });
    expect(job.detail).toContain('repair budgets retained');
});
test.each(['other-blocker', 'started-writer', 'uncertain-effect', 'board-uncertain', 'different-head'])(
    '%s is preserved even after the bot link is restored', async reason => {
        const x = await adoptedRewrite(), job = x.f.delivery.jobs[0];
        Object.assign(job, { stage: 'update-base', status: 'blocked', detail: 'Error: PR is not natively linked to this exact project issue' });
        if (reason === 'other-blocker') job.detail = 'Human approval is required';
        if (reason === 'started-writer') x.f.store.state.workLog = [{ requestId: job.id, stage: 'github-update-base', status: 'completed' }] as any;
        if (reason === 'board-uncertain') job.boardUpdates = [{ status: 'uncertain' }] as any;
        if (reason === 'different-head') job.head = 'f'.repeat(40);
        if (reason === 'uncertain-effect') {
            const record = x.f.store.state.coordination!.adoptions![0];
            const effect = x.f.store.getEffect(`harness:${record.id}:pr-body:314:${HEAD}`)!;
            x.f.store.putEffect({ ...effect, id: 'original-job-effect', work: { projectId: x.f.store.project.id, kind: 'delivery', id: job.id }, status: 'uncertain' });
        }
        await x.adopt();
        expect(x.pr.body).toContain('Closes #5');
        expect(job.status).toBe('blocked');
    });

test('an uncertain original link settles only by native readback, without any replay', async () => {
    const x = await adoptedRewrite(), record = x.f.store.state.coordination!.adoptions![0], job = x.f.delivery.jobs[0];
    Object.assign(job, { stage: 'lead-pr', status: 'blocked', detail: 'Error: PR is not natively linked to this exact project issue' });
    x.pr.body = 'Closes #5\n\nBot has independently preserved the link';
    const effect = x.f.store.getEffect(`harness:${record.id}:pr-body:314:${HEAD}`)!;
    effect.status = 'uncertain'; x.f.store.putEffect(effect);
    await x.adopt();
    expect(x.f.store.getEffect(effect.id)?.status).toBe('verified');
    expect(x.f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(1);
    expect(job.status).toBe('queued');
});

test.each(['eligible', 'moved-card', 'already-delivered', 'human-edit', 'uncertain'] as const)(
    'restoring a link before first discovery respects %s and leaves admission to pickup', async scenario => {
        const { f, pr, execute, adopt } = fixture();
        await adopt();
        const state = f.store.state.coordination!, record = state.adoptions![0];
        const first = f.store.getEffect(`harness:${record.id}:pr-body:314:${HEAD}`)!;
        const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In review', assignee: 'JFusco' } as AssignedIssue;
        const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
        pr.body = 'Bot refreshed its description'; pr.head.sha = 'e'.repeat(40);
        if (scenario === 'moved-card') f.state.cards.find(c => c.kind === 'Issue')!.status = 'backlog';
        if (scenario === 'already-delivered') f.delivery.jobs.push({ key: 'GH-5', pr: 314, status: 'completed' } as any);
        if (scenario === 'human-edit') pr.editor = { __typename: 'User', login: 'Joe' };
        if (scenario === 'uncertain') { first.status = 'uncertain'; f.store.putEffect(first); }
        const inventory = sharedPullInventory({ store: f.store, execute: execute as any });
        await adoptDependencyBot(f.store, execute, f.delivery.jobs, state.pickup!, pinCourier, inventory, undefined,
            current => pendingTrackerLink(context, f.delivery, [issue], current));
        expect(f.store.getEffect(first.id)).toEqual(first);
        expect(f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(scenario === 'eligible' ? 2 : 1);
        if (scenario !== 'eligible') return;
        expect(f.delivery.jobs).toHaveLength(0);
        await f.delivery.discover([issue], inventory);
        expect(f.delivery.jobs).toHaveLength(1);
        expect(f.delivery.jobs[0]).toMatchObject({ key: 'GH-5', pr: 314, admission: { kind: 'linked-pr' } });
    });

test.each(['bot', 'human-editor', 'human-move', 'uncertain'] as const)(
    'a second rewrite before first pickup follows the verified tracker lane for %s', async scenario => {
        const { f, pr, execute, adopt } = fixture();
        await adopt();
        const state = f.store.state.coordination!, adoption = state.adoptions![0];
        const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In review', assignees: ['JFusco'] } as AssignedIssue;
        const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
        let movedAt = '';
        const actor = { __typename: 'Bot', login: 'github-project-automation', databaseId: 113052574 };
        const provider = async (program: string, args: string[], options?: any) => {
            if (args[1] === 'graphql' && JSON.parse(options.input).query.includes('RelinkedTrackerLane'))
                return JSON.stringify({ data: { repository: { issue: { url: f.issueUrl, timelineItems: { nodes: [{
                    createdAt: movedAt, previousStatus: 'In review', status: 'In progress', actor,
                    project: { number: 6, owner: { login: 'JFusco' } },
                }] } } } } });
            return execute(program, args, options);
        };
        const delivery = new GitHubDelivery(f.store, f.engine, provider);
        const restore = () => adoptDependencyBot(f.store, provider, delivery.jobs, state.pickup!, pinCourier, undefined, undefined,
            current => pendingTrackerLink(context, delivery, [issue], current));
        pr.body = 'First refresh';
        await restore();
        expect(pr.body).toBe('Closes #5\n\nFirst refresh');
        const prior = (f.store.db.prepare('SELECT body FROM effects WHERE id LIKE ?').all(`harness:${adoption.id}:pr-body:314:%:body-%`) as { body: string }[]).map(r => JSON.parse(r.body));
        expect(prior).toHaveLength(1);
        movedAt = prior[0].verifiedAt;
        issue.pickupStatus = 'In progress';
        f.state.cards.find(card => card.kind === 'Issue')!.status = 'progress';
        pr.body = 'Second refresh'; pr.head.sha = 'e'.repeat(40);
        if (scenario === 'human-editor') pr.editor = { __typename: 'User', login: 'JFusco' };
        if (scenario === 'human-move') actor.__typename = 'User';
        if (scenario === 'uncertain') f.store.putEffect({ ...prior[0], status: 'uncertain' });
        await restore();
        expect(f.delivery.jobs).toHaveLength(0);
        expect(pr.body).toBe(scenario === 'bot' ? 'Closes #5\n\nSecond refresh' : 'Second refresh');
        expect(f.state.calls.filter(c => c.includes('PATCH'))).toHaveLength(scenario === 'bot' ? 3 : 2);
        if (scenario !== 'bot') return;
        expect(f.store.getEffect(prior[0].id)).toEqual(prior[0]);
        await delivery.discover([issue]);
        expect(delivery.jobs).toHaveLength(1);
        expect(delivery.jobs[0]).toMatchObject({ key: 'GH-5', pr: 314, existingPR: true, automaticStatus: 'In progress', admission: { kind: 'linked-pr' } });
        expect(f.state.cards.find(card => card.kind === 'Issue')!.status).toBe('progress');
    });

test('under triage a tracker GitHub moved to In progress gets its link restored and is admitted on its adoption', async () => {
    const { f, pr, execute, adopt } = fixture();
    await adopt();
    const state = f.store.state.coordination!;
    state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
    const card = f.state.cards.find(c => c.kind === 'Issue')!;
    card.status = 'progress';
    const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In progress', assignee: 'JFusco', assignees: ['JFusco'],
        pickupBoard: { project: 'project', item: card.id, field: 'status', option: 'progress', revision: '["value","2026-10-31T12:00:00Z"]' } } as AssignedIssue;
    const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
    // Every GraphQL document the relink and pickup send is seen here, so a history read would be caught.
    const queries: string[] = [];
    const provider: typeof execute = async (program, args, options) => {
        const query = args[1] === 'graphql' && options?.input ? JSON.parse(options.input).query : '';
        if (query) queries.push(query);
        const result = await execute(program, args, options);
        if (!query.includes('OfficePickupClosingIssues')) return result;
        const response = JSON.parse(result);
        Object.assign(response.data.repository.pullRequest, {
            state: 'OPEN', headRefOid: pr.head.sha, baseRefOid: pr.base.sha, headRefName: pr.head.ref, baseRefName: pr.base.ref,
        });
        return JSON.stringify(response);
    };
    const delivery = new GitHubDelivery(f.store, f.engine, provider);
    pr.body = 'Bot refreshed its description';
    const inventory = sharedPullInventory({ store: f.store, execute: provider as any });
    await adoptDependencyBot(f.store, provider, delivery.jobs, state.pickup!, pinCourier, inventory, undefined,
        current => pendingTrackerLink(context, delivery, [issue], current));
    expect(pr.body).toBe('Closes #5\n\nBot refreshed its description');
    expect(delivery.jobs).toHaveLength(0);
    await delivery.discover([issue], inventory);
    expect(delivery.jobs).toHaveLength(1);
    expect(delivery.jobs[0]).toMatchObject({ key: 'GH-5', pr: 314, existingPR: true, automaticStatus: 'In progress', admission: { kind: 'linked-pr' } });
    expect(queries.some(query => query.includes('pullRequest(number:$number)'))).toBe(true);
    expect(queries.filter(query => query.includes('RelinkedTrackerLane'))).toEqual([]);
    expect(card.status).toBe('progress');
});

const patchCount = (x: ReturnType<typeof fixture>) => x.f.state.calls.filter(call => call.includes('PATCH')).length;

function bodyRevisionEffects({ f }: ReturnType<typeof fixture>) {
    const record = f.store.state.coordination!.adoptions![0];
    const rows = f.store.db.prepare('SELECT id FROM effects WHERE id LIKE ?').all(
        'harness:' + record.id + ':pr-body:314:' + HEAD + ':body-%') as { id: string }[];
    return rows.map(row => f.store.getEffect(row.id)!);
}

function historicalRewrite(x: ReturnType<typeof fixture>, effect: EffectIntent) {
    const { f, pr } = x, before = pr.body, originalEdit = pr.lastEditedAt, next = 'e'.repeat(40);
    const at = (seconds: number) => new Date(Date.parse(originalEdit) + seconds * 1000).toISOString();
    f.store.putEffect({ ...effect, dispatchedAt: at(1) });
    const viewer = { __typename: 'User', login: 'JFusco', databaseId: 101 };
    const page = (nodes: object[]) => ({ totalCount: nodes.length, nodes, pageInfo: { hasNextPage: false } });
    pr.head.sha = next;
    pr.body = 'Closes #5\n\nrefreshed';
    pr.lastEditedAt = at(8);
    const history = { id: 'original-pr', number: 314, url: pr.html_url, state: 'OPEN', headRefOid: next, headRefName: pr.head.ref,
        baseRefName: 'main', body: pr.body, lastEditedAt: pr.lastEditedAt, includesCreatedEdit: true,
        userContentEdits: page([
            { id: 'after', diff: pr.body, editedAt: at(8), deletedAt: null, editor: pr.editor },
            { id: 'saved', diff: 'Closes #5\n\n' + before, editedAt: at(2), deletedAt: null, editor: viewer },
            { id: 'before', diff: before, editedAt: originalEdit, deletedAt: null, editor: pr.editor },
        ]),
        timelineItems: page([
            { __typename: 'HeadRefForcePushedEvent', id: 'first', createdAt: at(-2), beforeCommit: { oid: 'd'.repeat(40) }, afterCommit: { oid: HEAD } },
            { __typename: 'HeadRefForcePushedEvent', id: 'last', createdAt: at(5), beforeCommit: { oid: HEAD }, afterCommit: { oid: next } },
        ]),
    };
    const observed = { nativeReads: 0, historyReads: 0 };
    const response = { firstHead: next, secondLinked: true, complete: true };
    const execute: typeof x.execute = async (program, args, options) => {
        const query = args[1] === 'graphql' && options?.input ? JSON.parse(options.input).query : '';
        if (query.includes('userContentEdits')) {
            observed.historyReads++;
            history.userContentEdits.pageInfo.hasNextPage = !response.complete;
        } else if (query.includes('closingIssuesReferences') && !query.includes('OfficePickupClosingIssues')) {
            const first = ++observed.nativeReads === 1;
            const links = first || response.secondLinked ? [{ number: 5, url: f.issueUrl }] : [];
            return JSON.stringify({ data: { repository: { pullRequest: {
                ...history, headRefOid: first ? response.firstHead : next, closingIssuesReferences: page(links),
            } } } });
        } else {
            const result = await x.execute(program, args, options);
            if (!query.includes('OfficePickupClosingIssues')) return result;
            const closingRead = JSON.parse(result);
            Object.assign(closingRead.data.repository.pullRequest, {
                state: 'OPEN', headRefOid: pr.head.sha, baseRefOid: pr.base.sha, headRefName: pr.head.ref, baseRefName: pr.base.ref,
            });
            return JSON.stringify(closingRead);
        }
        return JSON.stringify({ data: { viewer, repository: { nameWithOwner: REPOSITORY, pullRequest: history } } });
    };
    return { next, execute, response, observed };
}

test.each(['linked', 'link-lost', 'returned-head', 'job-head-mismatch', 'claimed'] as const)(
    'historical read-back on a live delivery handles %s without another PATCH', async scenario => {
        const x = await adoptedRewrite(), { f, pr } = x, job = f.delivery.jobs[0];
        const state = f.store.state.coordination!, record = state.adoptions![0];
        f.state.fail = (_program, args) => args.includes('PATCH') ? 'timeout' : false;
        await x.adopt();
        const [effect] = bodyRevisionEffects(x);
        expect(effect.status).toBe('uncertain');
        expect(record.relinkError).toContain('could not be re-linked');

        const { next, execute, response, observed } = historicalRewrite(x, effect);
        job.head = next;
        job.branch = pr.head.ref;
        if (scenario === 'link-lost') response.secondLinked = false;
        if (scenario === 'job-head-mismatch') pr.head.sha = HEAD;
        if (scenario === 'returned-head' || scenario === 'job-head-mismatch') response.firstHead = HEAD;
        if (scenario === 'claimed') f.store.activeClaims = () => [{ work: { kind: 'delivery', id: job.id } }] as any;
        const writes = patchCount(x);
        const blocked = () => f.store.state.events.filter(e => e.kind === 'pin-courier-blocked').length;
        const events = blocked();
        await adoptDependencyBot(f.store, execute, f.delivery.jobs, state.pickup!, pinCourier);
        expect(record.relinkError).toBeUndefined();
        expect(blocked()).toBe(events);
        if (scenario === 'linked') {
            expect(observed.nativeReads).toBe(2);
            expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'verified', receipt: { kind: 'historical-body-edit', historicalHead: HEAD } });
            const initial = f.store.getEffect('harness:' + record.id + ':pr-body:314:' + HEAD)!;
            f.store.putEffect({ ...initial, status: 'rejected', receipt: null, dispatchedAt: '' });
            response.secondLinked = false;
            await expect(relinkPinCourier(f.store, execute, record, dependabotPR(pr), [job], async () => {}))
                .rejects.toThrow('No verified original Office link');
        } else {
            expect(observed.nativeReads).toBe(scenario === 'claimed' ? 0 : scenario === 'link-lost' ? 2 : 1);
            expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'uncertain', receipt: null });
        }
        expect(patchCount(x)).toBe(writes);
    });

test.each(['selected', 'orphaned', 'skipped-number'] as const)('historical read-back checks a %s retry ID', async scenario => {
    const x = await adoptedRewrite(), { f, pr } = x, job = f.delivery.jobs[0], state = f.store.state.coordination!;
    let reads = 0;
    const rejectPreflight: typeof x.execute = async (program, args, options) => {
        const result = await x.execute(program, args, options);
        if (args[1] !== 'graphql' || !JSON.parse(options.input).query.includes('closingIssuesReferences') || ++reads !== 3) return result;
        const changed = JSON.parse(result);
        changed.data.repository.pullRequest.body += ' changed during preflight';
        return JSON.stringify(changed);
    };
    await adoptDependencyBot(f.store, rejectPreflight, f.delivery.jobs, state.pickup!, pinCourier);
    const [base] = bodyRevisionEffects(x);
    expect(base).toMatchObject({ status: 'rejected', receipt: null, dispatchedAt: '' });
    expect(patchCount(x)).toBe(1);

    f.state.fail = (_program, args) => args.includes('PATCH') ? 'timeout' : false;
    await x.adopt();
    const retry = f.store.getEffect(base.id + ':retry-1')!;
    expect(retry).toMatchObject({ status: 'uncertain', receipt: null, expectedState: base.expectedState });
    expect(retry.dispatchedAt).toBeTruthy();
    expect(patchCount(x)).toBe(2);

    if (scenario === 'orphaned') f.store.db.prepare('DELETE FROM effects WHERE id=?').run(base.id);
    if (scenario === 'skipped-number') {
        f.store.db.prepare('DELETE FROM effects WHERE id=?').run(retry.id);
        retry.id = base.id + ':retry-2';
        f.store.putEffect(retry);
    }
    const { next, execute, observed } = historicalRewrite(x, retry);
    Object.assign(job, { head: next, branch: pr.head.ref });
    await adoptDependencyBot(f.store, execute, f.delivery.jobs, state.pickup!, pinCourier);
    if (scenario === 'selected') {
        expect(f.store.getEffect(base.id)).toEqual(base);
        expect(f.store.getEffect(retry.id)).toMatchObject({ status: 'verified', receipt: { kind: 'historical-body-edit', historicalHead: HEAD } });
        expect(observed.nativeReads).toBe(2);
    } else {
        expect(f.store.getEffect(retry.id)).toMatchObject({ status: 'uncertain', receipt: null });
        expect(observed.historyReads).toBe(0);
    }
    expect(patchCount(x)).toBe(2);
});

test.each(['eligible', 'ineligible', 'card-moved', 'incomplete-history', 'link-lost'] as const)(
    'historical read-back before triage discovery respects %s', async scenario => {
        const x = fixture(), { f, pr } = x;
        await x.adopt();
        const state = f.store.state.coordination!, record = state.adoptions![0];
        state.triage = { enabled: true, generation: 1, assignee: 'JFusco' };
        const card = f.state.cards.find(c => c.kind === 'Issue')!;
        card.status = 'progress';
        const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In progress', assignee: 'JFusco', assignees: ['JFusco'],
            pickupBoard: { project: 'project', item: card.id, field: 'status', option: 'progress', revision: '["value","2026-10-31T12:00:00Z"]' } } as AssignedIssue;
        const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
        const poll = (delivery: GitHubDelivery) => adoptDependencyBot(f.store, delivery.execute, delivery.jobs, state.pickup!, pinCourier,
            undefined, undefined, current => pendingTrackerLink(context, delivery, [issue], current));
        pr.body = 'Bot refreshed its description';
        f.state.fail = (_program, args) => args.includes('PATCH') ? 'timeout' : false;
        await poll(new GitHubDelivery(f.store, f.engine, x.execute));
        const [effect] = bodyRevisionEffects(x);
        expect(effect.status).toBe('uncertain');
        expect(patchCount(x)).toBe(2);

        const { execute, response, observed } = historicalRewrite(x, effect);
        if (scenario === 'ineligible') issue.assignees = [];
        if (scenario === 'card-moved') card.status = 'backlog';
        if (scenario === 'incomplete-history') response.complete = false;
        if (scenario === 'link-lost') response.secondLinked = false;
        const delivery = new GitHubDelivery(f.store, f.engine, execute);
        await poll(delivery);
        expect(delivery.jobs).toHaveLength(0);
        expect(patchCount(x)).toBe(2);
        if (scenario === 'eligible') {
            expect(observed.nativeReads).toBe(2);
            expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'verified', receipt: { kind: 'historical-body-edit', historicalHead: HEAD } });
            await delivery.discover([issue]);
            expect(delivery.jobs).toHaveLength(1);
            expect(delivery.jobs[0]).toMatchObject({ key: 'GH-5', pr: 314, admission: { kind: 'linked-pr' } });
        } else {
            expect(observed.nativeReads).toBe(scenario === 'ineligible' ? 0 : scenario === 'link-lost' ? 2 : 1);
            expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'uncertain', receipt: null });
        }
        expect(record.status).toBe('adopted');
    });
