import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, REPOSITORY } from '../../support/fake-github';
import { pendingTrackerLink } from '../../../../../server/delivery/intake/dependency-bots/pending-tracker-link';
import type { AssignedIssue, DependabotAdoption } from '../../../../../src/shared';

afterEach(cleanupFakes);

test('the original assigned adoption must still have a single eligible card, and retain its pickup between checks', async () => {
    const f = fakeGitHub(), state = f.store.state.coordination!;
    state.enabled = true;
    const record = { id: 'original', status: 'adopted', bot: 'pin-courier', issue: 5, pr: 314, url: `https://github.com/${REPOSITORY}/pull/314` } as DependabotAdoption;
    state.adoptions = [record];
    const issue = { key: 'GH-5', url: f.issueUrl, pickupStatus: 'In review', assignees: ['JFusco'] } as AssignedIssue;
    const context = { store: f.store, state, pickup: state.pickup!, dependencyStores: () => new Map([[f.store.project.id, f.store]]) };
    const pending = () => pendingTrackerLink(context, f.delivery, [issue], record);
    const guard = (await pending())!;
    expect(guard.eligible()).toBe(true);
    expect(await pendingTrackerLink(context, f.delivery, [issue, issue], record)).toBeUndefined();
    state.adoptions.push({ ...record, id: 'other' });
    expect(guard.eligible()).toBe(false);
    state.adoptions.pop();
    issue.assignees = [];
    expect(await pending()).toBeUndefined();
    issue.assignees = ['JFusco'];
    f.store.state.paused = true;
    expect(guard.eligible()).toBe(false);
});
