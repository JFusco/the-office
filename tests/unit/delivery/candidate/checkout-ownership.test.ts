import { afterEach, expect, test } from 'vitest';
import { assertCheckoutOwner, currentCheckoutOwner } from '../../../../server/delivery/candidate/checkout-ownership';
import { cleanupFakes } from '../support/fake-github';
import { checkoutFixture } from '../support/checkout-fixture';

afterEach(cleanupFakes);

test('a checkout at automatic intake prevents assignment and delivery until the owner releases it', async () => {
    const f = checkoutFixture();
    const issue = { key: 'GH-5', summary: 'Restore', url: f.issueUrl, assignees: [] as string[], assignee: '',
        status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false, pickupStatus: 'Ready' };
    f.state.issue.assignees = [];
    f.office.readAssignments = async () => [issue];
    f.reserve();
    for (let n = 0; n < 2; ++n) await f.office.poll();
    expect(f.delivery.jobs).toHaveLength(0);
    expect(f.state.mutations).toEqual([]);
    const holds = f.store.state.events.filter(e => e.kind === 'checkout-held');
    expect(holds).toHaveLength(1);
    expect(holds[0].message).toContain('Another checkout is reserved for GH-5');
    expect(holds[0].message).not.toContain('private-investigation');
    f.inventory.refs.clear();
    await f.office.poll();
    expect(f.delivery.jobs).toMatchObject([{ stage: 'implement', status: 'queued' }]);
    expect(f.state.mutations.filter(m => m.target.endsWith('/assignees'))).toHaveLength(1);
});

test.each(['unavailable', 'expired', 'uncertain', 'owned'])('a session inventory that is %s cannot authorize a new issue checkout', async status => {
    const f = checkoutFixture();
    const current = currentCheckoutOwner(f.office, 'GH-5');
    f.inventory.session = status;
    await expect(assertCheckoutOwner(f.store, f.execute, { key: 'GH-5' }, current)).rejects.toThrow(
        status === 'owned' ? 'Another session owns' : status === 'uncertain' ? 'ambiguous' : 'unavailable');
    f.inventory.session = 'clear';
    await expect(assertCheckoutOwner(f.store, f.execute, { key: 'GH-5' }, current)).resolves.toBeUndefined();
    await expect(assertCheckoutOwner(f.store, f.execute, { key: 'GH-5' }, () => undefined)).rejects.toThrow('unavailable');
});

test('neither a failed Git inventory nor a malformed row discloses paths or authorizes ownership', async () => {
    const f = checkoutFixture();
    f.inventory.unavailable = true;
    for (const execute of [f.execute, async () => '/private/owner/secret'])
        await expect(assertCheckoutOwner(f.store, execute, { key: 'GH-5' })).rejects.toThrow(/^The checkout inventory for GH-5 could not be verified\.$/);
});

test('a checkout acquired during assignment preflight prevents the assignment itself', async () => {
    const f = checkoutFixture();
    f.state.issue.assignees = [];
    f.office.readAssignments = async () => [{ key: 'GH-5', summary: 'Restore', url: f.issueUrl, assignees: [], assignee: '',
        status: 'open', statusId: '', updated: '', type: 'GitHub issue', subtask: false, pickupStatus: 'Ready' }];
    f.inventory.before = () => { if (f.inventory.reads === 2) f.reserve(); };
    await f.office.poll();
    expect(f.inventory.reads).toBeGreaterThanOrEqual(2);
    expect(f.state.mutations).toEqual([]);
    expect(f.delivery.jobs).toHaveLength(0);
});
