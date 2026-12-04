import { afterEach, expect, test } from 'vitest';
import { promoteBacklog, reconcileBacklogPromotions } from '../../../../server/delivery/intake/backlog-promotion';
import { promotionBase } from '../../../../server/delivery/intake/backlog-promotion-ledger';
import { assertFieldSettled } from '../../../../server/delivery/stopped-card/board-write';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { githubIssueInventory } from '../../../../server/scheduling/github-issue-inventory';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import { Engine } from '../../../../server/scheduling/engine';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';

afterEach(cleanupFakes);

test('lost mutation response leaves one durable follow-up and excludes a competing board writer after reopen', async () => {
    const f = fakeGitHub(5, { onDisk: true });
    f.state.cards[0].status = 'backlog';
    f.state.loseResponse = (_program, args) => args[1] === 'graphql';
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await expect(promoteBacklog(c, f.delivery, issue)).rejects.toThrow('lost response');
    const id = promotionBase(f.store, issue.key), { store, engine, delivery } = f.reopen();
    const restored = new Coordinator(store, engine, f.execute);
    const effect = store.getEffect(id)!;
    expect(effect).toMatchObject({ status: 'uncertain', receipt: null });
    await reconcileBacklogPromotions(store, f.execute);
    await reconcileBacklogPromotions(store, f.execute);
    await promoteBacklog(restored, delivery, issue);
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
    expect(currentOutbox(store).filter(action => action.id === id && action.status === 'open')).toHaveLength(1);
    expect(store.state.events.filter(event => event.kind === 'pickup-promotion-unverified')).toHaveLength(1);
    expect(() => assertFieldSettled(store, issue.pickupBoard!, 'competing-effect')).toThrow('earlier write');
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
    if (conflict) f.state.cards[0].editedAt = '2026-10-31T12:01:00Z';
    const until = '2026-11-01T00:00:00Z';
    const held = new Coordinator(f.store, new Engine(f.store, undefined, undefined, undefined, undefined, f.execute, { hold: () => ({ until }) }), f.execute);
    held.readAssignments = async () => { throw new Error('The background assignment read should be deferred'); };
    await expect(held.poll()).resolves.toMatchObject({ until });
    expect(f.store.getEffect(id)?.status).toBe(conflict ? 'uncertain' : 'verified');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
});

test('overlapping attempts share a single Status dispatch', async () => {
    const f = fakeGitHub();
    f.state.cards[0].status = 'backlog';
    const c = new Coordinator(f.store, f.engine, f.execute);
    c.activate(new Date('2026-10-31T12:00:00Z'));
    const [issue] = githubIssueInventory([[f.state.issue]], (await f.engine.github.board())!, f.store.project.repository);
    await Promise.allSettled([promoteBacklog(c, f.delivery, issue), promoteBacklog(c, f.delivery, issue)]);
    expect(f.store.getEffect(promotionBase(f.store, issue.key))?.status).toBe('verified');
    expect(f.state.mutations.filter(action => action.method === 'GRAPHQL')).toHaveLength(1);
});
