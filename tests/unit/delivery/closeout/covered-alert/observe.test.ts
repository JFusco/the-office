import { afterEach, expect, test } from 'vitest';
import { execFileSync } from 'node:child_process';
import { unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { Effects } from '../../../../../server/store/effects';
import { readBackRequests } from '../../../../../server/delivery/repairs/bot-redo/reconcile';
import { redoBase, type RedoPayload } from '../../../../../server/delivery/repairs/bot-redo/ledger';
import { checkboxArgs } from '../../../../../server/delivery/repairs/bot-redo/pin-courier-rebase';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { trackDependabotAlerts } from '../../../../../server/delivery/intake/dependabot/track-alerts';
import { Coordinator } from '../../../../../server/scheduling/coordination';
import type { BotRedo, DependabotAdoption, EffectIntent } from '../../../../../src/shared';
import { cleanupFakes } from '../../support/fake-github';
import { prewriterFixture, providerFixture } from './provider-fixture';
import { coverageRows } from '../../../../../server/delivery/closeout/covered-alert/projections';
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
