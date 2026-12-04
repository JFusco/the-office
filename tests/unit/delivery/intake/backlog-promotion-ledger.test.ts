import { afterEach, expect, test } from 'vitest';
import { promotionBase, promotionEffects, markObservedPromotions, promotionWait, type PromotionTarget } from '../../../../server/delivery/intake/backlog-promotion-ledger';
import { githubIssueInventory } from '../../../../server/scheduling/github-issue-inventory';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import type { EffectIntent } from '../../../../src/shared';

afterEach(cleanupFakes);

test('only a later inventory with the exact Ready revision and saved owner unlocks automatic intake', async () => {
    const f = fakeGitHub(), { store, state } = f;
    const id = promotionBase(store, 'GH-5');
    const [issue] = githubIssueInventory([[state.issue]], (await f.engine.github.board())!, store.project.repository);
    const { project, item, field, option, revision } = issue.pickupBoard!;
    const intent: EffectIntent<PromotionTarget> = { id, work: { projectId: store.project.id, kind: 'issue', id: '5' }, attemptId: id,
        operation: 'github-project-status', target: project + ':' + item, authorization: 'office-harness',
        payload: { project, item, field, option, beforeRevision: 'previous' }, expectedState: { url: issue.url, owners: ['JFusco'] },
        status: 'uncertain', createdAt: '2026-10-31', dispatchedAt: '2026-10-31', verifiedAt: '', elapsedMs: null, error: '',
        receipt: { mutation: id, item, field, option, revision } };
    store.putEffect(intent);
    const earlier = promotionEffects(store, 'verified');
    expect(promotionWait(store, 'GH-5', issue)).toContain('original');
    store.updateEffect(id, 'uncertain', row => { row.status = 'verified'; });
    markObservedPromotions([issue], earlier);
    expect(promotionWait(store, 'GH-5', issue)).toContain('observe');
    const later = promotionEffects(store, 'verified');
    markObservedPromotions([issue], later);
    expect(promotionWait(store, 'GH-5', issue)).toBeUndefined();
    expect(promotionWait(store, 'GH-5', { ...issue, pickupBoard: { ...issue.pickupBoard!, revision: 'different' } })).toContain('observe');
    expect(promotionWait(store, 'GH-5', { ...issue, assignees: ['someone else'] })).toContain('observe');
});
