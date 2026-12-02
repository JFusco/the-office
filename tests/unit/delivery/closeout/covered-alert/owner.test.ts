import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { coveredSubjects, coveringOwner } from '../../../../../server/delivery/closeout/covered-alert/owner';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test('requires one foreign owner, a native closing link and two distinct owned cards', async () => {
    const f = providerFixture();
    expect(coveringOwner(f.delivery, f.job, f.owner.pr)).toBe(f.owner);
    f.state.cards[1].id = f.state.cards[0].id;
    await expect(coveredSubjects(f.delivery, f.job, f.record, f.owner)).rejects.toThrow(/cards/);
    f.delivery.jobs.push({ ...f.owner, id: 'competing' });
    expect(() => coveringOwner(f.delivery, f.job, f.owner.pr)).toThrow();
});
