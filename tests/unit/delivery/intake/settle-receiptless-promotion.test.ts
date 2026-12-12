import { afterEach, expect, test } from 'vitest';
import { settleReceiptlessPromotion } from '../../../../server/delivery/intake/settle-receiptless-promotion';
import { promotionBase, promotionEffects, promotionIntent, type PromotionBefore, type PromotionTarget } from '../../../../server/delivery/intake/backlog-promotion-ledger';
import { assertFieldSettled } from '../../../../server/delivery/stopped-card/board-write';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import type { EffectIntent } from '../../../../src/shared';
import { githubTriageFixture } from '../../../fixtures/github-assignment-poll';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';

afterEach(cleanupFakes);

const PLACED = '2026-10-31T12:00:10Z', DISPATCHED = '2026-10-31T12:05:00.000Z', SETTLE = 10 * 60_000;
const HTTP_499 = 'Error: gh exited 1: gh: HTTP 499';

/** A triage promotion whose Status mutation failed before any response, so no receipt was saved. */
function receiptless(at: number, change: (effect: EffectIntent<PromotionTarget>) => void = () => {}) {
    const f = fakeGitHub();
    Object.assign(f.state.cards[0], { status: 'backlog', editedAt: PLACED });
    f.store.clock = { now: () => new Date(at), monotonic: () => 0 };
    const id = promotionBase(f.store, 'GH-5') + ':triage:1:' + 'a'.repeat(64);
    const effect: EffectIntent<PromotionTarget> = {
        id, work: { projectId: f.store.project.id, kind: 'issue', id: '5' }, attemptId: id,
        operation: 'github-project-status', target: 'project:issue-card', authorization: 'office-harness',
        payload: { project: 'project', item: 'issue-card', field: 'status', option: 'ready', beforeRevision: JSON.stringify(['value-issue-card', PLACED]) },
        expectedState: { url: f.issueUrl, issue: 'issue-node', owners: ['JFusco'], option: 'backlog', events: ['added', 'backlogged'],
            generation: 1, assignee: 'JFusco' } satisfies PromotionBefore,
        status: 'uncertain', createdAt: DISPATCHED, dispatchedAt: DISPATCHED, verifiedAt: '', elapsedMs: 10, error: HTTP_499, receipt: null,
    };
    change(effect);
    f.store.putEffect(effect);
    const inputs: string[] = [];
    const execute: Execute = async (program, args, options) => {
        inputs.push(options?.input ?? '');
        return f.execute(program, args, options);
    };
    return { f, id, effect, execute, inputs };
}

const settledAt = Date.parse(DISPATCHED) + SETTLE;
const wroteNothing = (f: ReturnType<typeof fakeGitHub>, inputs: string[]) => {
    expect(f.state.mutations).toEqual([]);
    expect(inputs.some(input => input.includes('mutation'))).toBe(false);
};

test('a receiptless promotion read back unmoved ten minutes after dispatch is settled as not landed', async () => {
    const { f, id, execute, inputs } = receiptless(settledAt);
    await settleReceiptlessPromotion(f.store, execute, id);
    expect(f.store.getEffect(id)).toMatchObject({
        status: 'rejected', dispatchedAt: DISPATCHED, receipt: null, notLandedAt: new Date(settledAt).toISOString(),
        error: expect.stringMatching(/^Read back as never landed: .*Backlog.*HTTP 499/),
    });
    expect(inputs).toHaveLength(1);
    wroteNothing(f, inputs);
});

test.each([
    ['under ten minutes', () => {}, settledAt - 1],
    ['changed revision', (f: ReturnType<typeof fakeGitHub>) => { f.state.cards[0].editedAt = '2026-10-31T12:06:00Z'; }, settledAt],
    ['changed option', (f: ReturnType<typeof fakeGitHub>) => { f.state.cards[0].status = 'progress'; }, settledAt],
    ['failed read', (f: ReturnType<typeof fakeGitHub>) => { f.state.fail = (_program, args) => args[1] === 'graphql' && 'gh exited 1: gh: HTTP 502'; }, settledAt],
] as const)('a receiptless promotion stays uncertain on a %s', async (_case, change, at) => {
    const { f, id, effect, execute, inputs } = receiptless(at);
    change(f);
    await settleReceiptlessPromotion(f.store, execute, id);
    expect(f.store.getEffect(id)).toEqual(effect);
    if (at < settledAt) expect(inputs).toEqual([]);
    wroteNothing(f, inputs);
});

test.each([
    ['receipted', (effect: EffectIntent<PromotionTarget>) => {
        effect.receipt = { mutation: effect.id, item: 'issue-card', field: 'status', option: 'ready', revision: JSON.stringify(['value-issue-card', DISPATCHED]) };
    }],
    ['dispatching', (effect: EffectIntent<PromotionTarget>) => { effect.status = 'dispatching'; }],
    ['legacy pickup', (effect: EffectIntent<PromotionTarget>) => {
        const { generation: _generation, assignee: _assignee, ...legacy } = effect.expectedState as PromotionBefore;
        effect.expectedState = legacy;
    }],
    ['dispatch-second Backlog edit', (effect: EffectIntent<PromotionTarget>) => {
        effect.payload.beforeRevision = JSON.stringify(['value-issue-card', '2026-10-31T12:05:00.500Z']);
    }],
] as const)('a %s promotion is left untouched without a read', async (_case, change) => {
    const { f, id, effect, execute, inputs } = receiptless(settledAt, change);
    await settleReceiptlessPromotion(f.store, execute, id);
    expect(f.store.getEffect(id)).toEqual(effect);
    expect(inputs).toEqual([]);
    wroteNothing(f, inputs);
});

test('a settled promotion clears its follow-up and frees the card for a fresh promotion only from a new placement', async () => {
    const x = githubTriageFixture(), { f } = x, store = x.office.store;
    let now = Date.parse('2026-10-31T12:01:00Z');
    store.clock = { now: () => new Date(now), monotonic: () => now };
    await x.office.poll();
    x.moveBacklog();
    // The Status mutation fails with no response: only that call runs while the promotion is dispatching.
    f.state.fail = () => promotionEffects(store, 'attempted').some(effect => effect.status === 'dispatching') && 'gh exited 1: gh: HTTP 499';
    await x.office.poll();
    const [original] = promotionEffects(store, 'attempted');
    expect(original).toMatchObject({ status: 'uncertain', receipt: null, error: expect.stringContaining('HTTP 499') });
    expect(f.state.cards[0].status).toBe('backlog');
    f.state.fail = () => false;
    const open = () => currentOutbox(store).filter(action => action.id === original.id && action.status === 'open');
    expect(open()).toHaveLength(1);
    const assigned = f.state.mutations.length;

    now = Date.parse(original.dispatchedAt) + SETTLE - 1;
    await x.office.poll();
    expect(store.getEffect(original.id)?.status).toBe('uncertain');
    expect(() => assertFieldSettled(store, { project: 'project', item: 'issue-card', field: 'status' }, 'later-move')).toThrow('earlier write');

    now += 1;
    await x.office.poll();
    expect(store.getEffect(original.id)).toMatchObject({ status: 'rejected', dispatchedAt: original.dispatchedAt, receipt: null, notLandedAt: new Date(now).toISOString() });
    expect(open()).toEqual([]);
    expect(() => assertFieldSettled(store, { project: 'project', item: 'issue-card', field: 'status' }, 'later-move')).not.toThrow();
    // The settled intent still owns its placement: the Office does not promote it again by itself.
    const [placement] = original.id.split(':').slice(-1);
    expect(promotionIntent(store, 'GH-101', placement, 1)).toMatchObject({ id: original.id, saved: { status: 'rejected' } });
    await x.office.poll();
    expect(f.state.cards[0].status).toBe('backlog');
    expect(f.state.mutations).toHaveLength(assigned);
    expect(x.office.state.jobs).toEqual([]);

    // A person takes the card out of Backlog and puts it back: that new placement is promoted once.
    const history = f.state.backlogHistory(), project = { id: 'project' };
    history.nodes.push(
        { __typename: 'ProjectV2ItemStatusChangedEvent', id: 'departed', createdAt: '2026-10-31T12:20:00Z', project, previousStatus: 'Backlog', status: 'In progress' },
        { __typename: 'ProjectV2ItemStatusChangedEvent', id: 'returned', createdAt: '2026-10-31T12:20:05Z', project, previousStatus: 'In progress', status: 'Backlog' },
    );
    f.state.backlogHistory = () => history;
    f.state.cards[0].editedAt = '2026-10-31T12:20:05Z';
    now = Date.parse('2026-10-31T12:21:00Z');
    await x.office.poll();
    await x.office.poll();
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.state.mutations.filter(call => call.method === 'GRAPHQL')).toHaveLength(1);
    expect(promotionEffects(store, 'verified').map(effect => effect.id)).not.toContain(original.id);
    expect(x.office.state.jobs?.map(job => job.key)).toEqual(['GH-101']);
    expect(store.getEffect(original.id)?.status).toBe('rejected');
});
