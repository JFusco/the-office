import { afterEach, expect, test, vi } from 'vitest';
import { ciFixture } from '../../../fixtures/ci-repair';
import * as policy from '../../../../server/office/project-policy';
import { publisherReviewEvidence } from '../../../../server/delivery/readiness/publisher-review-evidence';

afterEach(() => { vi.restoreAllMocks(); });
const start = { base: { sha: 'a'.repeat(40) }, head: { sha: 'b'.repeat(40) } };
const publisherTarget = { tip: 'c'.repeat(40), merge: 'd'.repeat(40) };

test('ordinary reviews add no reads or new instructions', async () => {
    const { delivery } = ciFixture();
    const api = vi.spyOn(delivery, 'api');
    expect(await publisherReviewEvidence(delivery, start)).toBe('');
    expect(api).not.toHaveBeenCalled();
});

test.each(['wait', 'failed read', 'drift', 'no publisher'])('no coverage attestation for %s', async reason => {
    const { delivery, store } = ciFixture();
    vi.spyOn(policy, 'projectPolicy').mockReturnValue(policy.resolveProjectPolicy(store.project,
        reason === 'no publisher' ? {} : { npmPublisher: 'push' }));
    const api = vi.spyOn(delivery, 'api').mockImplementation(async path => {
        if (reason === 'failed read') throw Error('Private provider diagnostics');
        if (path === 'commits/main') return { sha: reason === 'drift' ? start.base.sha : publisherTarget.tip,
            commit: { message: 'feature', committer: { date: store.clock.now().toISOString() } }, parents: [] };
        return { total_count: 0, workflow_runs: [] };
    });
    const evidence = await publisherReviewEvidence(delivery, { ...start, publisherTarget });
    expect(evidence).toContain('could not confirm release coverage');
    expect(evidence).not.toContain('passed release coverage');
    expect(evidence).not.toContain('Private provider diagnostics');
    expect(api).toHaveBeenCalledTimes(reason === 'wait' ? 2 : reason === 'no publisher' ? 0 : 1);
});
