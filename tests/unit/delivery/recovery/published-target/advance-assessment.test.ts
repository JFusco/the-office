import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { advanceFixture } from './advance-fixture';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

test('verified evidence and the original spent claim remain distinct from missing current authority and exhausted allowance', async () => {
    const f = await advanceFixture();
    f.store.state.coordination!.merges!.enabled = false;
    delete f.job.mergeAuthorization;
    const {observation, assessment} = await f.call();
    expect(observation).toMatchObject({ input: f.input, observedAt: f.clock.now().toISOString() });
    expect(assessment).toMatchObject({status: 'held', evidence: 'verified', allowance: {used: 4, limit: 3, remaining: 0},
        spentGrant: {episode: f.input.episode, claim: f.input.claim},
        reasons: expect.arrayContaining(['Original incomplete worker needs readback', 'Merge authority for the published head is missing.',
            'A separately authorized fresh integration on this target is required.', 'The conflict refresh allowance is exhausted.'])});
    expect(f.job.status).toBe('interrupted');
});
