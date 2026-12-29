import { afterEach, expect, test } from 'vitest';
import { assignmentIntent } from '../../../../server/github/assign-unowned-issue';
import { backlogIdentity } from '../../../../server/triage/github-backlog';
import { admitVerifiedCards } from '../../../../server/delivery/intake/verified-pickup';
import { checkoutFixture } from '../support/checkout-fixture';
import { promoteBacklog, reconcileBacklogPromotions } from '../../../../server/delivery/intake/backlog-promotion';
import { promotionBase, type PromotionTarget } from '../../../../server/delivery/intake/backlog-promotion-ledger';
import { assertFieldSettled } from '../../../../server/delivery/stopped-card/board-write';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { githubIssueInventory } from '../../../../server/scheduling/github-issue-inventory';
import { cleanupFakes, fakeGitHub, preparePromotion } from '../support/fake-github';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import { Engine } from '../../../../server/scheduling/engine';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';

import { learningLesson } from '../../knowledge/knowledge-fixture';

afterEach(cleanupFakes);

test('lost mutation response leaves one durable follow-up and excludes a competing board writer after reopen', async () => {
    const f = fakeGitHub(5, { onDisk: true });
    f.state.cards[0].status = 'backlog';
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await expect(promoteBacklog(c, f.delivery, issue)).rejects.toThrow('lost response');
    const id = promotionBase(f.store, issue.key);
    expect(f.store.state.events.filter(event => event.kind === 'pickup-promotion-unverified')).toMatchObject([
        { role: 'pm', ticket: issue.key, message: expect.stringMatching(new RegExp(`GH-5.*${id}.*lost response`)) },
    ]);
    f.store.transaction(() => {
        for (let index = 0; index < 101; index++) f.store.emit('unrelated', 'Fixture history');
    });
    expect(f.store.state.events.some(event => event.kind === 'pickup-promotion-unverified')).toBe(false);
    const { store, engine, delivery } = f.reopen();
    const restored = new Coordinator(store, engine, f.execute);
    const effect = store.getEffect(id)!;
    expect(effect).toMatchObject({ status: 'uncertain', receipt: null });
    expect(currentOutbox(store).filter(action => action.id === id && action.status === 'open')).toHaveLength(1);
    await reconcileBacklogPromotions(store, f.execute);
    await reconcileBacklogPromotions(store, f.execute);
    await promoteBacklog(restored, delivery, issue);
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
    expect(currentOutbox(store).filter(action => action.id === id && action.status === 'open')).toHaveLength(1);
    expect(store.replay(0).filter(event => event.kind === 'pickup-promotion-unverified')).toHaveLength(1);
    expect(() => assertFieldSettled(store, issue.pickupBoard!, 'competing-effect')).toThrow('earlier write');
});

test('interrupted Status dispatch leaves Morgan a follow-up before the first poll after recovery', async () => {
    const f = fakeGitHub(5, { onDisk: true });
    f.state.cards[0].status = 'backlog';
    let markMutationApplied!: () => void;
    const mutationApplied = new Promise<void>(resolve => { markMutationApplied = resolve; });
    const execute: Execute = async (program, args, options) => {
        const response = await f.execute(program, args, options);
        if (!options?.input?.includes('updateProjectV2ItemFieldValue')) return response;
        markMutationApplied();
        // The interrupted process never receives the provider response.
        return new Promise<string>(() => {});
    };
    const c = new Coordinator(f.store, f.engine, execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const id = promotionBase(f.store, issue.key);
    await Promise.race([mutationApplied, promoteBacklog(c, new GitHubDelivery(f.store, f.engine, execute), issue)]);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'dispatching', receipt: null });

    const { store } = f.reopen();
    store.recover();
    expect(store.getEffect(id)).toMatchObject({ status: 'uncertain', receipt: null });
    expect(currentOutbox(store).filter(action => action.id === id)).toMatchObject([{ role: 'pm', status: 'open' }]);
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
});

test.each([false, true])('a saved correlated response reads back without resending, conflicting revision %s', async conflict => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    const id = promotionBase(f.store, 'GH-5');
    const execute: Execute = async (program, args, options) => {
        if (options?.input?.includes('query($item:ID!)') && f.store.getEffect(id)?.status === 'dispatching')
            throw new Error('first independent read was unavailable');
        return f.execute(program, args, options);
    };
    const c = new Coordinator(f.store, f.engine, execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await expect(promoteBacklog(c, new GitHubDelivery(f.store, f.engine, execute), issue)).rejects.toThrow('first independent read');
    expect(f.store.getEffect(id)).toMatchObject({ status: 'uncertain', receipt: { mutation: id, option: 'ready' } });
    expect(currentOutbox(f.store).filter(action => action.id === id && action.status === 'open')).toHaveLength(1);
    if (conflict) f.state.cards[0].editedAt = '2026-10-31T12:01:00Z';
    const until = '2026-11-01T00:00:00Z';
    const held = new Coordinator(f.store, new Engine(f.store, undefined, undefined, undefined, undefined, f.execute, { hold: () => ({ until }) }), f.execute);
    held.readAssignments = async () => { throw new Error('The background assignment read should be deferred'); };
    await expect(held.poll()).resolves.toMatchObject({ until });
    expect(f.store.getEffect(id)?.status).toBe(conflict ? 'uncertain' : 'verified');
    expect(currentOutbox(f.store).find(action => action.id === id)?.status).toBe(conflict ? 'open' : 'resolved');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
});

test.each(['lesson', 'status intent'] as const)('a competing %s holds the field before either pickup write', async conflict => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    f.state.issue.assignees = [];
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    if (conflict === 'lesson') {
        f.store.state.knowledge!.lessons.push(learningLesson('pending-move', {
            repositoryInstruction: { status: 'filed', issueUrl: issue.url, lanePending: true },
        }));
    } else {
        const { project, item, field } = issue.pickupBoard!;
        f.store.putEffect({
            id: 'older-status-write', work: { projectId: f.store.project.id, kind: 'issue', id: '5' },
            attemptId: 'older-status-write', operation: 'github-project-status', authorization: 'office-harness',
            target: project + ':' + item, payload: { project, item, field, option: 'block' }, expectedState: {},
            status: 'uncertain', createdAt: '2026-10-31', dispatchedAt: '2026-10-31', verifiedAt: '', elapsedMs: null, error: '', receipt: null,
        });
    }
    await expect(promoteBacklog(c, f.delivery, issue)).rejects.toThrow(conflict === 'lesson' ? 'lesson handoff' : 'earlier write');
    expect(f.state.mutations).toEqual([]);
    expect(c.state.jobs).toEqual([]);
});

test.each([false, true])('a withdrawn owner cannot be added back, saved preparation %s', async prepared => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    f.state.issue.assignees = [{ login: 'alice' }];
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    c.state.humanDefaultAssignee = 'alice';
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const intent = prepared ? preparePromotion(f.store, issue) : undefined;
    f.state.issue.assignees = [];
    // In the saved-preparation case even the inventory already reflects the withdrawal.
    const observed = prepared ? { ...issue, assignees: [], assignee: '' } : issue;
    await expect(promoteBacklog(c, f.delivery, observed)).rejects.toThrow(prepared ? 'prepared Backlog promotion' : 'withdrawn');
    if (intent) expect(f.store.getEffect(intent.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.state.issue.assignees).toEqual([]);
    expect(f.state.mutations).toEqual([]);
    expect(c.state.jobs).toEqual([]);
});

test.each(['owner', 'closing PR'] as const)('a changed %s at final preflight refuses unsent and allows a qualified retry', async change => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    const id = promotionBase(f.store, 'GH-5');
    const initialOwners = [...f.state.issue.assignees];
    let changed = false;
    const execute: Execute = async (program, args, options) => {
        if (!changed && options?.input?.includes('OfficeInitialBacklog') && f.store.getEffect(id)?.status === 'prepared') {
            changed = true;
            if (change === 'owner') f.state.issue.assignees = [{ login: 'new-owner' }];
            else f.state.prs.push({ number: 119, state: 'open', body: 'Closes #5' });
        }
        return f.execute(program, args, options);
    };
    const c = new Coordinator(f.store, f.engine, execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const delivery = new GitHubDelivery(f.store, f.engine, execute);
    await expect(promoteBacklog(c, delivery, issue)).rejects.toThrow(change === 'owner' ? 'owners changed' : 'closing pull request');
    expect(f.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.state.mutations).toEqual([]);
    f.state.issue.assignees = initialOwners;
    f.state.prs = [];
    await promoteBacklog(c, delivery, issue);
    expect(f.store.getEffect<PromotionTarget>(id + ':retry-1')).toMatchObject({
        status: 'verified', receipt: { mutation: id + ':retry-1', option: 'ready' },
    });
    expect(f.state.mutations.map(action => action.method)).toEqual(['GRAPHQL']);
    expect(c.state.jobs).toEqual([]);
});

test.each([
    ['ordinary', 'assignment'], ['ordinary', 'Ready'], ['triage', 'assignment'], ['triage', 'Ready'],
])('a reservation at %s Backlog %s preflight holds the unsent mutation', async (pickup, phase) => {
    const f = checkoutFixture();
    f.state.cards[0].status = 'backlog';
    f.state.issue.assignees = [];
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    if (pickup === 'triage') {
        f.office.state.triage = {
            enabled: true, generation: 1, assignee: 'JFusco', githubCutoff: { project: 'project', time: '2026-10-30T00:00:00Z' },
            github: { observed: {}, consumed: {}, arrivals: { [issue.key]: backlogIdentity(issue)! }, departureAnchors: { [issue.key]: null } },
        };
    }

    let backlogReads = 0, reserved = false;
    f.delivery.execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (options?.input?.includes('OfficeInitialBacklog') && ++backlogReads > 1 && !reserved &&
            f.state.mutations.some(write => write.method === 'POST') === (phase === 'Ready')) {
            reserved = true;
            f.reserve();
        }
        return result;
    };

    await expect(promoteBacklog(f.office, f.delivery, issue)).rejects.toThrow('Another checkout is reserved');
    expect(reserved).toBe(true);
    expect(f.state.mutations.map(write => write.method)).toEqual(phase === 'Ready' ? ['POST'] : []);
    expect(f.state.cards[0].status).toBe('backlog');

    f.inventory.refs.clear();
    await promoteBacklog(f.office, f.delivery, issue);
    expect(f.state.mutations.map(write => write.method)).toEqual(['POST', 'GRAPHQL']);
    expect(f.state.cards[0].status).toBe('ready');
});

test('a pending Backlog assignment reads back under its original intent while Ready waits for ownership', async () => {
    const f = checkoutFixture();
    f.state.cards[0].status = 'backlog';
    f.state.issue.assignees = [];
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const id = assignmentIntent(f.store, 5);
    const pickup = (observed = issue) => admitVerifiedCards(f.office, f.delivery, [observed], f.store.clock.now(), new Set());
    f.state.loseResponse = (_, args) => args.some(arg => arg.endsWith('/assignees'));

    await pickup();
    const attempted = f.store.getEffect(id);
    expect(attempted).toMatchObject({ status: 'uncertain', dispatchedAt: expect.any(String) });
    expect(f.state.mutations.map(write => write.method)).toEqual(['POST']);

    f.state.loseResponse = () => false;
    f.reserve();
    const [assigned] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await pickup(assigned);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', dispatchedAt: attempted!.dispatchedAt });
    expect(f.state.mutations.map(write => write.method)).toEqual(['POST']);
    expect(f.state.cards[0].status).toBe('backlog');

    f.inventory.refs.clear();
    await pickup(assigned);
    expect(f.state.mutations.map(write => write.method)).toEqual(['POST', 'GRAPHQL']);
    expect(f.state.cards[0].status).toBe('ready');
});

test('overlapping attempts share a single Status dispatch', async () => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    const id = promotionBase(f.store, issue.key);
    await Promise.allSettled([promoteBacklog(c, f.delivery, issue), promoteBacklog(c, f.delivery, issue)]);
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(currentOutbox(f.store).filter(action => action.id === id && action.status === 'open')).toHaveLength(0);
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
});
