import { afterEach, expect, test } from 'vitest';
import { vendorFixture } from '../../fixtures/cms-vendor';
import { maintenanceRun } from '../../fixtures/stale-description';
import { maintenanceIntakeOwner } from '../../../server/maintenance/intake-owner';
import { cleanupFakes } from '../delivery/support/fake-github';
afterEach(cleanupFakes);

test('a legacy run stopped at draft publication retains its original issue and steps', async () => {
    const f = vendorFixture(), run = maintenanceRun(f.repo);
    run.steps.pop(); // Second proposal has review evidence but no settled draft.
    run.stage = 'draft-pr';
    run.status = 'queued';
    f.store.state.maintenance!.runs = [run];
    const steps = structuredClone(run.steps);
    await f.maintenance.pump(run.id);
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('Reconcile the original weekly');
    expect(run.stage).toBe('draft-pr');
    expect(run.steps).toEqual(steps);
    expect(maintenanceIntakeOwner(f.store, 'GH-195')).toBe(run.id);
    expect(f.posts()).toBe(0);
});
