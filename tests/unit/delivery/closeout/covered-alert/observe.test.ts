import { afterEach, expect, test, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Effects } from '../../../../../server/store/effects';
import { readBackRequests } from '../../../../../server/delivery/repairs/bot-redo/reconcile';
import { redoBase, type RedoPayload } from '../../../../../server/delivery/repairs/bot-redo/ledger';
import { checkboxArgs } from '../../../../../server/delivery/repairs/bot-redo/pin-courier-rebase';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import { historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { trackDependabotAlerts } from '../../../../../server/delivery/intake/dependabot/track-alerts';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import type { BotRedo, DependabotAdoption, EffectIntent } from '../../../../../src/shared';
import { cleanupFakes } from '../../support/fake-github';
import { prewriterFixture, providerFixture } from './provider-fixture';
import { coverageRows } from '../../../../../server/delivery/closeout/covered-alert/projections';
import { realHistoryFixture } from './git-history-fixture';
import { candidateStatusAvailable, candidateStatusSandbox } from '../../../../../server/delivery/closeout/covered-alert/checkout-status';
import { assertProtectedStatus, branchStatus, shortStatus, traceStatus } from './checkout-status-fixture';
import { bindGitHubIdentity } from '../../../../../server/github/identity/identity-runtime';
import { canonicalDigest } from '../../../../../server/github/identity/route-entry';
import { changeDigest } from '../../../../../server/github/identity/write-boundary';
import { currentWriteCredential } from '../../../../../server/github/identity/write-credential-scope';
import type { InstallationTokens } from '../../../../../server/github/identity/installation-token';
import { APP, appConfig, SYNTHETIC_TOKEN } from '../../../github/identity/support/route-fixture';
afterEach(cleanupFakes);

test.each(['', 'note', 'close'])(
    'retire the original once through two read-back Effects after a lost %s response',
    async (lost) => {
        const f = providerFixture();
        f.assess();
        f.lose(lost);
        let store = f.store;
        if (lost) {
            await expect(f.poll()).rejects.toThrow();
            const key = lost === 'note' ? 'close-comment' : 'close';
            expect(store.getEffect('harness:' + f.record.id + ':' + key)?.receipt).toBeNull();
            const opened = f.reopen();
            store = opened.store;
            opened.delivery.execute = f.execute;
            opened.engine.implementationOwnership = f.engine.implementationOwnership;
            await observeCoveredAlert({ ...f.context, delivery: opened.delivery, stores: () => new Map([[store.project.id, store]]) },
                store.state.coordination!.alertIssues![0]);
        } else await f.poll();
        expect(f.writes).toEqual(['note', 'close']);
        expect(store.state.coordination!.alertIssues![0].covered?.retired).toMatchObject({
            pm: 'delivery:' + f.job.id,
            outbox: 'ticket-job:' + f.job.id,
            comment: 301,
            closeEvent: 302
        });
        const opened = f.reopen(),
            saved = opened.delivery.jobs.find((j) => j.id === f.job.id)!;
        expect(saved.status).toBe('cancelled');
        expect(coverageRows(opened.store, saved, true, true)).toEqual({
            pm: 'delivery:' + saved.id,
            outbox: 'ticket-job:' + saved.id
        });
    }
);

test.each(['uncertain', 'dispatching'] as const)('a successful POST pins its comment ID through a restart from %s', async (status) => {
    const f = providerFixture();
    f.assess();
    const id = 'harness:' + f.record.id + ':close-comment';
    let posted: { id: number; html_url: string } | undefined;
    f.delivery.execute = async (program, args, options) => {
        const raw = await f.execute(program, args, options);
        if (args[1]?.endsWith('/comments') && args.includes('POST')) {
            posted = JSON.parse(raw);
            f.comments[0] = { ...f.comments[0], id: 999, html_url: f.issue.html_url + '#issuecomment-999' };
        }
        if (posted && args[1]?.endsWith('/comments?per_page=100'))
            expect(f.store.getEffect(id)).toMatchObject({ status: 'dispatching', receipt: { id: posted.id } });
        return raw;
    };
    await expect(f.poll()).rejects.toThrow(/saved closing comment was replaced/);
    const result = f.store.getEffect(id)!;
    expect(result).toMatchObject({ status: 'uncertain', receipt: { commented: true, id: 301 } });
    f.store.putEffect({ ...result, status });
    const { store, delivery, engine } = f.reopen();
    delivery.execute = f.execute;
    engine.implementationOwnership = f.engine.implementationOwnership;
    const poll = () => observeCoveredAlert({ ...f.context, delivery, stores: () => new Map([[store.project.id, store]]) },
        store.state.coordination!.alertIssues![0]);
    await expect(poll()).rejects.toThrow(/saved closing comment was replaced/);
    const job = delivery.jobs.find(job => job.id === f.job.id)!;
    expect(job.status).toBe('blocked');
    expect(store.getEffect(id)).toMatchObject({ status, receipt: { id: 301 } });
    expect(store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
    expect(f.writes).toEqual(['note']);
    f.comments[0] = posted;
    await poll();
    expect(store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { id: 301 } });
    expect(job.status).toBe('cancelled');
    expect(f.writes).toEqual(['note', 'close']);
});
test('the separate open covering PR retains its rebase and both cards', async () => {
    const f = providerFixture(true);
    f.owner.status = 'blocked';
    f.owner.mergeCommit = '';
    f.pr.state = 'open';
    f.pr.merged = false;
    f.alert.state = 'open';
    (f.store.state.coordination!.requests ??= []).push({ key: f.owner.key, status: 'queued', action: 'rebase' } as any);
    await f.poll();
    await f.poll();
    expect(f.record.covered).toMatchObject({ pr: 109, owner: f.owner.id, card: 'issue-card', ownerCard: 'owner-card' });
    expect(f.state.calls.some(call => /git (fetch|cat-file|merge-base)/.test(call))).toBe(false);
    expect(f.store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
    expect(f.job.status).toBe('blocked');
    expect(f.writes).toEqual([]);
});
test('incomplete reconciliation, unlanded fix and dirty checkout stay pending before dispatch', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();
    f.alert.state = 'dismissed';
    await expect(f.poll()).rejects.toThrow(/fixed/);
    f.alert.state = 'fixed';
    f.state.local.dirty = true;
    await expect(f.poll()).rejects.toThrow();
    expect(f.writes).toEqual([]);
    expect(f.job.status).toBe('blocked');
});

test('a reconciled Renovate rebase request preserves the original conflicted head through closeout', async () => {
    const f = providerFixture(true), { owner, store } = f;
    owner.existingPR = true;
    const sha = owner.head;
    const body = 'Closes #' + f.ownerIssue.number + '\n- [x] <!-- rebase-check -->';
    const payload: RedoPayload = {
        repository: store.project.repository, project: store.project.id, pr: owner.pr, sha,
        adoption: 'pin-courier-adoption', issue: f.ownerIssue.number, bot: 'pin-courier',
        branch: owner.branch, target: store.project.target, route: 'renovate-checkbox',
        args: checkboxArgs(store.project.repository, owner.pr, body)
    };
    const id = redoBase(store, owner.pr, sha);
    const redo: BotRedo = {
        sha, pr: owner.pr, issue: payload.issue, bot: payload.bot, branch: owner.branch,
        issueUrl: f.ownerIssue.html_url, effectId: id, route: payload.route, firstSeenAt: '2026-11-01T00:00:00Z'
    };
    const adoption: DependabotAdoption = {
        id: payload.adoption, bot: 'pin-courier',
        pr: owner.pr, url: owner.prUrl, issue: payload.issue, title: 'Dependency update', status: 'adopted',
        detail: '', at: redo.firstSeenAt, redos: [redo]
    };
    store.state.coordination!.adoptions = [adoption];
    const merged = { ...f.pr };
    Object.assign(f.pr, { state: 'open', merged: false, merged_at: null, body: body.replace('[x]', '[ ]') });
    f.state.loseResponse = (_program, args) => args.includes('PATCH') && args.includes(payload.args[3]);
    await expect(new Effects(store).execute({
        id, work: { projectId: store.project.id, kind: 'delivery', id: owner.id }, attemptId: owner.id,
        operation: 'github-pr-body', target: owner.prUrl, authorization: 'office-harness', payload,
        expectedState: { head: sha, base: payload.target, branch: payload.branch },
        preflight: async () => {}, dispatch: (p) => f.execute('gh', p.args, { cwd: store.project.repo }), verify: async () => true
    })).rejects.toThrow();
    await readBackRequests(f.delivery, adoption, [redo]);
    const verified = store.getEffect(id)!;
    expect(verified).toMatchObject({ status: 'verified', receipt: { head: sha } });
    owner.head = 'f'.repeat(40);
    Object.assign(f.pr, merged, { head: { ...f.pr.head, sha: owner.head } });
    f.assess();
    store.putEffect({ ...verified, receipt: { head: owner.head } });
    await expect(f.poll()).rejects.toThrow(/Unaccounted historical Effect/);
    expect(f.writes).toEqual([]);
    store.putEffect(verified);
    await f.poll();
    expect(f.job.status).toBe('cancelled');
    expect(f.state.mutations.filter((m) => m.target === payload.args[3])).toHaveLength(1);
    expect(f.writes).toEqual(['note', 'close']);
});

test.each(['authorization', 'expected state', 'stop'])('a protected board move waits for its original %s', async (changed) => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    const { store, job } = f;
    const stop = job.stop!;
    const card = { id: 'original-stop', stop: stoppedAt(job), stage: job.stage, repository: store.project.repository,
        reason: 'Current wording', phase: 'pending' as const,
        route: { project: 'project', item: 'issue-card', field: 'status', source: 'ready', block: 'block' } };
    job.stoppedCard = card;
    const { project, item, field, block } = card.route;
    const key = 'stopped-card:' + card.id + ':block';
    const move: EffectIntent = {
        id: 'harness:' + job.id + ':' + key,
        work: { kind: 'delivery', projectId: store.project.id, id: job.id },
        attemptId: job.id, authorization: 'office-harness', expectedState: { key },
        createdAt: stop.at, dispatchedAt: stop.at, verifiedAt: '',
        status: 'uncertain', error: '', elapsedMs: null,
        operation: 'github-project-status', target: project + ':' + item,
        payload: { project, item, field, option: block }, receipt: null
    };
    f.state.cards[0].status = block;
    store.putEffect({
        ...move,
        authorization: changed === 'authorization' ? 'another-authorization' : move.authorization,
        expectedState: changed === 'expected state' ? { key: key + ':foreign' } : move.expectedState
    });
    if (changed === 'stop') {
        f.delivery.execute = async (program, args, options) => {
            const response = await f.execute(program, args, options);
            if (program === 'gh' && args[1] === 'graphql' && JSON.parse(options?.input ?? '{}').variables?.item === item)
                job.stop = { ...stop, at: '2026-11-01T00:00:00Z' };
            return response;
        };
    }

    await expect(f.poll()).rejects.toThrow(changed === 'stop' ? /episode changed/ : /original board intent/);
    expect(store.getEffect(move.id)?.status).toBe('uncertain');
    expect(f.state.mutations).toEqual([]);
    expect(f.writes).toEqual([]);

    store.putEffect(move);
    job.stop = stop;
    f.delivery.execute = f.execute;
    await expect(f.poll()).rejects.toThrow(/assessment/);
    expect(store.getEffect(move.id)).toMatchObject({ status: 'verified', receipt: { item, option: block } });
    expect(f.state.mutations).toEqual([]);
    expect(f.writes).toEqual([]);
});

test.each(['exact', 'changed body', 'replaced stop'])('a moved stopped card on restart reads back %s', async (scenario) => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    const { store, job } = f, { repository } = store.project;
    const route = { project: 'project', item: 'issue-card', field: 'status', source: 'ready', block: 'block' };
    job.stoppedCard = { id: 'original-stop', stop: stoppedAt(job), stage: job.stage, repository, reason: 'Current wording', phase: 'moved', route };
    const effect = (part: string, values: Partial<EffectIntent>): EffectIntent => {
        const key = 'stopped-card:original-stop:' + part;
        return {
            id: 'harness:' + job.id + ':' + key,
            work: { kind: 'delivery', projectId: store.project.id, id: job.id },
            attemptId: job.id, authorization: 'office-harness', expectedState: { key },
            createdAt: job.stop!.at, dispatchedAt: job.stop!.at, verifiedAt: '',
            status: 'uncertain', error: '', elapsedMs: null,
            operation: 'github-issue-comment', target: f.issue.html_url, payload: {}, receipt: null, ...values
        };
    };
    store.putEffect(effect('block', {
        operation: 'github-project-status', status: 'verified', target: route.project + ':' + route.item,
        payload: { project: route.project, item: route.item, field: route.field, option: route.block },
        receipt: { item: route.item, option: route.block, revision: 'revision' }
    }));
    const body = 'Sent wording\n\nOffice stop original-stop';
    const note = effect('comment', { payload: { body } });
    store.putEffect(note);
    f.comments.push({
        body: scenario === 'changed body' ? 'Edited wording' : body, user: { login: 'JFusco' },
        id: 303, html_url: f.issue.html_url + '#issuecomment-303'
    });
    f.state.cards[0].status = 'block';
    f.assess();
    store.save();
    const opened = f.reopen();
    const saved = opened.delivery.jobs.find(j => j.id === job.id)!;
    const record = opened.store.state.coordination!.alertIssues![0];
    opened.engine.implementationOwnership = f.engine.implementationOwnership;
    opened.delivery.execute = async (program, args, options) => {
        if (scenario === 'replaced stop' && args[1]?.endsWith('/comments?per_page=100'))
            saved.stop = { ...saved.stop!, at: '2026-11-01T00:00:00Z' };
        return f.execute(program, args, options);
    };
    const poll = () => observeCoveredAlert({ ...f.context, delivery: opened.delivery, stores: () => new Map([[opened.store.project.id, opened.store]]) }, record);
    if (scenario === 'exact') {
        await poll();
        expect(saved.stoppedCard?.phase).toBe('commented');
        expect(opened.store.getEffect(note.id)?.status).toBe('verified');
        expect(saved.status).toBe('cancelled');
        expect(f.writes).toEqual(['note', 'close']);
    } else {
        await expect(poll()).rejects.toThrow(/settled board move|episode changed/);
        expect(saved.stoppedCard?.phase).toBe('moved');
        expect(opened.store.getEffect(note.id)?.status).toBe('uncertain');
        expect(saved.status).toBe('blocked');
        expect(f.writes).toEqual([]);
    }
    expect(f.comments.filter(c => c.id === 303)).toHaveLength(1);
});

test.each(['retained output', 'assessment'])('a nonregular %s holds its original and allows the next alert to run', async (kind) => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();
    const path = kind === 'assessment' ? f.assessmentPath : resolve(f.outputs, 'unexpected');
    if (kind === 'assessment') unlinkSync(path);
    execFileSync('mkfifo', [path]);
    f.store.state.coordination!.alertIssues!.push({
        id: 'dependabot-alert-76', issue: 199, alert: 76, status: 'tracked', at: f.record.at, detail: '', package: 'another'
    });
    let continued = false;
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1]?.includes('/dependabot/alerts?state=open')) return '[[]]';
        if (args[1]?.endsWith('/dependabot/alerts/76')) {
            continued = true;
            return '{"state":"open"}';
        }
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    expect(continued).toBe(true);
    expect(f.job.status).toBe('blocked');
    expect(f.record.status).toBe('tracked');
    expect(f.record.detail).toMatch(kind === 'assessment' ? /private reconciliation assessment/ : /Original evidence/);
    expect(f.writes).toEqual([]);
});

test('a stopped writer subject read stops at the deadline and the poll continues', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    expect(f.record.covered?.owner).toBe(f.owner.id);
    const binding = structuredClone(f.record.covered);
    f.assess();
    const other = { ...f.record, id: 'dependabot-alert-76', alert: 76, issue: 199, covered: undefined };
    f.store.state.coordination!.alertIssues!.push(other);
    const nextAlert = 'repos/' + f.store.project.repository + '/dependabot/alerts/' + other.alert;
    const afterDeadline: string[] = [];
    let elapsed = 0;
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (elapsed === historyLimits.ms) afterDeadline.push(program + ' ' + args[0] + ' ' + args[1]);
        if (program === 'gh' && args[1] === nextAlert) return '{"state":"open"}';
        const raw = await f.execute(program, args, options);
        if (program !== 'gh' || args[1] !== 'graphql' || !options?.input) return raw;
        const { query, variables } = JSON.parse(options.input);
        if (!query.includes('items(first') || variables.after) return raw;
        const page = JSON.parse(raw);
        page.data.node.items.pageInfo = { hasNextPage: true, endCursor: 'next-board-page' };
        elapsed = historyLimits.ms;
        return JSON.stringify(page);
    };
    f.delivery.execute = execute;
    try {
        await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
            undefined, undefined, undefined, f.context);
    } finally { clock.mockRestore(); }

    expect(afterDeadline).toEqual(['gh api ' + nextAlert]);
    expect(f.writes).toEqual([]);
    const { store, delivery } = f.reopen();
    const saved = store.state.coordination!.alertIssues!.find(row => row.id === f.record.id)!;
    expect(saved.status).toBe('tracked');
    expect(saved.covered).toEqual(binding);
    expect(saved.detail).toContain('Covered history unavailable. The observation deadline expired.');
    expect(delivery.jobs.find(job => job.id === f.job.id)?.status).toBe('blocked');
    for (const suffix of ['close-comment', 'close'])
        expect(store.getEffect('harness:' + saved.id + ':' + suffix)).toBeUndefined();
});

test('the assignment poll admits only the unrelated Ready issue after covered retirement', async () => {
    const f = prewriterFixture(), otherIssue = { ...f.issue, number: 199, html_url: f.issue.html_url.replace(/\d+$/, '199') };
    Object.assign(otherIssue, { title: 'Other Ready issue', updated_at: f.record.at });
    f.state.issues[otherIssue.number] = otherIssue;
    f.state.cards.push({ id: 'other-card', kind: 'Issue', number: otherIssue.number, status: 'ready' });
    const board = f.engine.github.board.bind(f.engine.github);
    f.engine.github.board = async () => {
        const snapshot = await board();
        for (const item of snapshot!.items) if (item.number === otherIssue.number) item.url = otherIssue.html_url;
        return snapshot;
    };
    const execute: typeof f.delivery.execute = async (program, args, options) => {
        if (args[1]?.includes('/issues?state=open')) return JSON.stringify([[f.issue, otherIssue]]);
        if (args[1]?.includes('/dependabot/alerts?state=open')) return '[[]]';
        return f.execute(program, args, options);
    };
    const c = new Coordinator(f.store, f.engine, execute);
    c.activate();
    const original = f.job.id;
    await c.poll();
    expect(c.state.listener.error).toBe('');
    expect(f.record.status).toBe('resolved');
    expect(c.state.jobs!.filter(j => j.key === f.job.key).map(j => [j.id, j.status])).toEqual([[original, 'cancelled']]);
    const other = c.state.jobs!.find(j => j.key === 'GH-' + otherIssue.number)!;
    expect(other.status).toBe('queued');
    expect(c.state.listener.assigned.map(i => i.key)).toEqual([other.key]);
    expect(c.state.listener.reviews.map(r => r.key)).toEqual([other.key]);
    expect(other.admission).toMatchObject({ kind: 'pickup', jobId: other.id, key: other.key, projectId: f.store.project.id });
});

test.runIf(candidateStatusAvailable()).each(['merge-present', 'merge-missing'] as const)('ordinary stopped-writer poll keeps both sources immutable with %s', async stale => {
    const f = realHistoryFixture({ stale, shape: 'merge', realCandidate: true });
    const local = f.snapshot(), candidate = f.candidate!;
    const index = readFileSync(candidate.index), work = readFileSync(candidate.file);
    vi.stubEnv('GIT_DIR', f.graph.origin);
    vi.stubEnv('GIT_WORK_TREE', f.repo);
    vi.stubEnv('GIT_OBJECT_DIRECTORY', resolve(f.graph.origin, 'objects'));
    try {
        await trackDependabotAlerts(f.store, f.execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
            undefined, undefined, undefined, f.context);
    } finally { vi.unstubAllEnvs(); }
    expect(f.writes).toEqual(['note', 'close']);
    expect(f.snapshot()).toEqual(local);
    expect(readFileSync(candidate.index)).toEqual(index);
    expect(readFileSync(candidate.file)).toEqual(work);
    expect(f.state.calls.some(call => call.startsWith('git ls-remote --heads origin'))).toBe(true);
    expect(f.downloads.every(call => !existsSync(call.cwd))).toBe(true);
});

test.each(['clean', 'process'] as const)('a stopped linked checkout with a stale index stays pending with a %s filter', async driver => {
    const f = realHistoryFixture({ shape: 'merge', realCandidate: true });
    const { path, index, file } = f.candidate!;
    const attributes = f.git(['rev-parse', '--path-format=absolute', '--git-path', 'info/attributes'], path);
    writeFileSync(attributes, 'pnpm-lock.yaml filter=fixture\n');
    f.git(['config', '--local', 'filter.fixture.' + driver, 'office-inert-fixture-filter'], path);
    const local = f.snapshot();
    const snapshotCandidate = () => ({
        index: readFileSync(index), file: readFileSync(file), refs: f.git(['show-ref'], path),
        attributes: readFileSync(attributes),
    });
    const candidate = snapshotCandidate();
    const unexpectedStatus = vi.fn(() => { throw new Error('Unexpected status execution'); });
    const execute: typeof f.execute = (program, args, options) => {
        if (program === candidateStatusSandbox) return unexpectedStatus();
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    expect(unexpectedStatus).not.toHaveBeenCalled();
    expect(f.job.status).toBe('blocked');
    expect(f.record.status).toBe('tracked');
    expect(f.record.detail).toContain('external clean or process filter');
    expect(f.snapshot()).toEqual(local);
    expect(snapshotCandidate()).toEqual(candidate);
    expect(f.writes).toEqual([]);
    expect(f.state.mutations).toEqual([]);
    for (const suffix of ['close-comment', 'close'])
        expect(f.store.getEffect('harness:' + f.record.id + ':' + suffix)).toBeUndefined();
});

test.runIf(candidateStatusAvailable())('a partial linked candidate whose native status needs a missing tree stays pending offline', async () => {
    const f = realHistoryFixture({ realCandidate: true });
    const { path, index } = f.candidate!;
    const tree = f.git(['rev-parse', 'HEAD^{tree}'], path);
    f.git(['config', 'remote.origin.promisor', 'true']);
    const object = resolve(f.repo, '.git', 'objects', tree.slice(0, 2), tree.slice(2));
    const original = readFileSync(index);
    unlinkSync(object);
    let statusCalls = 0;
    f.delivery.execute = (program, args, options) => {
        if (program === candidateStatusSandbox && options?.cwd === path) {
            statusCalls++;
            expect(options.replaceEnv?.GIT_OPTIONAL_LOCKS).toBe('0');
            expect(options.replaceEnv?.GIT_ALLOW_PROTOCOL).toBe('');
        }
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/checkout moved|tree/);
    expect(statusCalls).toBe(1);
    expect(existsSync(object)).toBe(false);
    expect(readFileSync(index)).toEqual(original);
    expect(f.writes).toEqual([]);
});

test.each([
    { form: 'short status', first: shortStatus[0] },
    { form: 'branch status', first: branchStatus[0] },
])('retains the original when protected $form sees a post-precheck helper attempt', async ({ first }) => {
    const f = providerFixture(true);
    f.assess();
    const attempted = vi.fn();
    let preflight = 0;
    const execute: typeof f.execute = (program, args, options) => {
        if (program === 'git' && args[0] === 'config' && args.includes('--includes')) preflight++;
        if (program === candidateStatusSandbox && assertProtectedStatus(program, args)[0] === first) {
            expect(preflight).toBeGreaterThan(0);
            attempted();
            // A zero-exit status can report a fallback after an optional helper was denied.
            traceStatus(args, options, [{ event: 'child_start', child_class: '?' }]);
            return Promise.resolve('');
        }
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    expect(attempted).toHaveBeenCalledOnce();
    expect(f.writes).toEqual([]);
    expect(f.state.mutations).toEqual([]);
    const { store } = f.reopen();
    expect(store.state.coordination?.jobs?.find(job => job.id === f.job.id)?.status).toBe('blocked');
    expect(store.state.coordination?.alertIssues?.find(record => record.id === f.record.id)).toMatchObject({
        status: 'tracked', detail: expect.stringContaining('Candidate status attempted a subprocess'),
    });
    expect(store.getEffect('harness:' + f.record.id + ':close-comment')).toBeUndefined();
    expect(store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
});

test('a target change in the last receipt read of the ordinary guard prevents the first dispatch', async () => {
    const f = prewriterFixture();
    f.delivery.execute = async (program, args, options) => {
        if (args[1]?.endsWith('/comments?per_page=100')) f.state.targetTip = '7'.repeat(40);
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/live target changed/);
    expect(f.record.covered).toBeDefined();
    expect(f.job.status).toBe('queued');
    expect(f.writes).toEqual([]);
    expect(f.store.getEffect('harness:' + f.record.id + ':close-comment')).toBeUndefined();
});

test.each(['close-comment', 'close'] as const)('the %s trial pre-state cannot bypass the ordinary read-context target check', async suffix => {
    const f = prewriterFixture(), { store } = f;
    const id = 'harness:' + f.record.id + ':' + suffix;
    const operation = suffix === 'close' ? 'github-issue-close' : 'github-issue-comment';
    const route = suffix === 'close' ? 'issue-close' : 'comment';
    const target = store.project.repository + '#' + f.record.issue;
    const config = appConfig({}, {
        repositories: { [store.project.id]: { repository: store.project.repository, repositoryId: APP.repositoryId } },
        writes: { [store.project.id]: { [route]: {
            mode: 'qualify', effectId: id, adapter: operation, target, beforeDigest: canonicalDigest(null),
            expectedDigest: changeDigest({ id, operation, target, payload: { alert: f.record.alert } }),
            installationId: APP.installationId, repositoryId: APP.repositoryId,
        } } },
    });
    bindGitHubIdentity(store, {
        config: () => config,
        operatorLogin: async () => 'JFusco',
        tokens: () => ({ token: async () => ({ token: SYNTHETIC_TOKEN }) }) as unknown as InstallationTokens,
    });
    let preparedReads = 0, targetCompared = false;
    f.delivery.execute = async (program, args, options) => {
        const raw = await f.execute(program, args, options);
        const receiptPath = suffix === 'close' ? '/events?per_page=100' : '/comments?per_page=100';
        if (args[1]?.endsWith(receiptPath) && store.getEffect(id)?.status === 'prepared' && ++preparedReads === 2)
            f.state.targetTip = '7'.repeat(40);
        if (args[1]?.includes('/git/ref/heads/') && preparedReads === 2) {
            expect(currentWriteCredential()).toBeUndefined();
            targetCompared = true;
        }
        return raw;
    };
    await expect(f.poll()).rejects.toThrow(/live target changed/);
    expect(targetCompared).toBe(true);
    expect(store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.writes).toEqual(suffix === 'close' ? ['note'] : []);
    expect(f.job.status).toBe('queued');
});

test('target movement in the final retirement receipt keeps both verified Effects through restart', async () => {
    const f = prewriterFixture(), originalTarget = f.state.targetTip, id = 'harness:' + f.record.id;
    let verifiedReads = 0;
    f.delivery.execute = async (program, args, options) => {
        const raw = await f.execute(program, args, options);
        if (args[1]?.endsWith('/events?per_page=100') && f.store.getEffect(id + ':close')?.status === 'verified' && ++verifiedReads === 2)
            f.state.targetTip = '7'.repeat(40);
        return raw;
    };
    await expect(f.poll()).rejects.toThrow(/live target changed/);
    expect(f.job.status).toBe('queued');
    expect(f.record.covered?.retired).toBeUndefined();
    expect(f.writes).toEqual(['note', 'close']);

    const opened = f.reopen(), { store, delivery } = opened;
    const record = store.state.coordination!.alertIssues![0];
    expect(store.getEffect(id + ':close-comment')).toMatchObject({ status: 'verified', receipt: { id: 301 } });
    expect(store.getEffect(id + ':close')).toMatchObject({ status: 'verified', receipt: { event: 302 } });
    f.state.targetTip = originalTarget;
    delivery.execute = f.execute;
    const poll = () => observeCoveredAlert({ ...f.context, delivery, stores: () => new Map([[store.project.id, store]]) }, record);
    await poll();
    await poll();
    expect(record.covered?.retired).toMatchObject({ comment: 301, closeEvent: 302 });
    expect(store.state.events.filter(event => event.kind === 'covered-alert-retired')).toHaveLength(1);
    expect(f.writes).toEqual(['note', 'close']);
});

test('a stopped writer without its signed assessment retains its binding before any history acquisition', async () => {
    const f = realHistoryFixture({ stale: 'merge-missing' });
    unlinkSync(f.assessmentPath);
    await expect(f.poll()).rejects.toThrow(/assessment/);
    expect(f.record.covered?.owner).toBe(f.owner.id);
    expect(f.downloads).toHaveLength(0);
    expect(f.writes).toHaveLength(0);
    expect(f.store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
});

test('two stale observations retire independently and remove only their own scratch roots', async () => {
    const a = realHistoryFixture({ stale: 'merge-missing', queued: true });
    const b = realHistoryFixture({ stale: 'merge-present' });
    await Promise.all([a.poll(), b.poll()]);
    expect(a.writes).toEqual(['note', 'close']);
    expect(b.writes).toEqual(['note', 'close']);
    const roots = [...a.downloads, ...b.downloads].map(call => call.cwd);
    expect(new Set(roots).size).toBe(2);
    expect(roots.every(path => !existsSync(path))).toBe(true);
});

test('a new fixed episode after the note preserves that receipt and prevents the close', async () => {
    const f = prewriterFixture();
    f.delivery.execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (args[1]?.endsWith('/comments') && args.includes('POST')) f.alert.fixed_at = '2026-11-01T10:02:00Z';
        return result;
    };
    await expect(f.poll()).rejects.toThrow(/fixed observation changed/);
    expect(f.writes).toEqual(['note']);
    expect(f.job.status).toBe('queued');
    expect(f.store.getEffect('harness:' + f.record.id + ':close-comment')).toMatchObject({ status: 'verified', receipt: { id: 301 } });
    expect(f.store.getEffect('harness:' + f.record.id + ':close')).toBeUndefined();
});
