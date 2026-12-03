import { afterEach, expect, test, vi } from 'vitest';
import * as policy from '../../../../../server/office/project-policy';
import { HUMAN_MERGE } from '../../../../../server/delivery/readiness/merge-ceiling';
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

test('a human-merge policy holds current work with verified evidence and the saved merge switch enabled', async () => {
    const f = await advanceFixture();
    expect(f.store.state.coordination!.merges!.enabled).toBe(true);
    const configured = policy.projectPolicy;
    vi.spyOn(policy, 'projectPolicy').mockImplementation(project => ({ ...configured(project), merge: 'human' }));
    const model = vi.spyOn(f.engine.agents, 'run');
    const claims = () => f.store.db.prepare('SELECT * FROM work_claims ORDER BY id').all();
    const before = claims();
    expect(await f.call()).toMatchObject({ observation: { input: f.input }, assessment: {
        status: 'held', evidence: 'verified', reasons: expect.arrayContaining([HUMAN_MERGE]) } });
    expect(claims()).toEqual(before);
    expect(model).not.toHaveBeenCalled();
});
