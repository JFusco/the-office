import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { majorCandidate, majorOwner } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('a historical major cannot be downgraded by losing an adoption or renaming the head', () => {
    const f = majorFixture();
    const check = () => majorOwner(f.delivery, f.job, f.pr, 'pin-courier');
    expect(check()?.pr).toBe(f.job.pr);
    f.job.branch = f.pr.head.ref = 'renovate/minor';
    expect(check).toThrow(/original/);
    f.pr.head.ref = 'renovate/office-major-other';
    f.store.state.coordination!.adoptions = [];
    expect(check).toThrow(/original/);
});

test('a test merge for another parent pair is refused', async () => {
    const f = majorFixture(), api = f.delivery.api;
    f.delivery.api = async path => path === 'commits/main' ? { sha: 'd'.repeat(40) } : api(path);
    await expect(majorCandidate(f.delivery, f.job, f.pr)).rejects.toThrow(/target/);
});
