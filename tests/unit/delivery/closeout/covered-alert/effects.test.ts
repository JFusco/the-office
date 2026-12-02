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
