import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coveredEffects } from '../../../../../server/delivery/closeout/covered-alert/effects';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('an uncertain write scoped by issue target prevents either close Effect', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    const effect: any = {
        id: 'foreign-attempt',
        operation: 'github-issue-comment',
        status: 'uncertain',
        work: { kind: 'delivery', projectId: f.store.project.id, id: 'other' },
        attemptId: 'other',
        target: f.issue.html_url,
        payload: {},
        expectedState: {},
        receipt: null,
        createdAt: '2026-11-01T00:00:00Z',
        dispatchedAt: '2026-11-01T00:00:00Z'
    };
    f.store.putEffect({ ...effect, id: 'unrelated-blank', target: 'another issue', payload: { value: '' } });
    expect(() => coveredEffects(f.store, f.record, f.job, f.owner)).not.toThrow();
    f.store.putEffect(effect);
    expect(() => coveredEffects(f.store, f.record, f.job, f.owner)).toThrow(/foreign-attempt/);
    f.assess();
    await expect(f.poll()).rejects.toThrow(/foreign-attempt/);
    expect(f.writes).toEqual([]);
});

test.each(['issue-card', 'owner-card', 'pull-card'])('a historical option-only write for %s keeps retirement pending', async (card) => {
    const f = providerFixture();
    f.state.cards.push({ id: 'pull-card', kind: 'PullRequest', number: f.owner.pr, status: 'done' });
    expect(f.job.boardUpdates).toBeUndefined();
    f.assess();
    const id = 'foreign-lane-attempt';
    f.store.putEffect({
        id, operation: 'github-project-status', status: 'uncertain',
        work: { kind: 'delivery', projectId: f.store.project.id, id: 'other' }, attemptId: 'other',
        authorization: 'office-harness', target: 'project:' + card, payload: { option: 'ready' },
        expectedState: { key: 'release-lane:0' }, receipt: null,
        createdAt: f.record.at, dispatchedAt: f.record.at, verifiedAt: '', error: '', elapsedMs: null
    });
    await expect(f.poll()).rejects.toThrow(id);
    expect(f.writes).toEqual([]);
    expect(f.job.status).toBe('blocked');
    f.store.putEffect({ ...f.store.getEffect(id)!, target: 'project:unrelated-card' });
    await f.poll();
    expect(f.job.status).toBe('cancelled');
    expect(f.writes).toEqual(['note', 'close']);
});
