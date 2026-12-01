import { afterEach, expect, test } from 'vitest';
import { finding, vendorFixture } from '../../fixtures/cms-vendor';
import { cleanupFakes } from '../delivery/support/fake-github';
import { maintenanceIntakeOwner } from '../../../server/maintenance/intake-owner';
import { vendorIssueDraft } from '../../../server/maintenance/vendor-finding';
import { resolveVendorIssue } from '../../../server/maintenance/vendor-issue';
afterEach(cleanupFakes);

test('a lost create is read back under its saved authorship before pickup can proceed', async () => {
    const f = vendorFixture();
    f.hooks.afterPost = () => { expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe(f.run.id); throw Error('Lost response'); };
    f.run.status = 'queued';
    await f.maintenance.pump(f.run.id);
    expect(f.run.status).toBe('blocked');
    expect(f.run.error).toContain('Lost response');
    f.state.issue.user.login = 'other';
    await expect(f.maintenance.reconcile(f.run.id)).rejects.toThrow(/unverified/);
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBe(f.run.id);
    f.state.issue.user.login = 'JFusco';
    await f.maintenance.reconcile(f.run.id);
    await f.maintenance.pump(f.run.id);
    expect(f.run.status).toBe('completed');
    expect(f.posts()).toBe(1);
    expect(maintenanceIntakeOwner(f.store, 'GH-5')).toBeUndefined();
});

test('later reviews reuse the issue and record a closed match or conflicting evidence', async () => {
    const f = vendorFixture();
    const resolve = () => resolveVendorIssue(f.store, f.run, finding, f.execute);
    expect((await resolve()).issue?.number).toBe(5);
    const nextWeek = { ...f.run, id: 'next-week' };
    const titleTwin: typeof f.execute = async (program, args, opts) => args[1]?.includes('/issues?state=all')
        ? JSON.stringify([[f.state.issue, { ...f.state.issue, number: 6, body: 'Different profile', title: 'New wording' }]])
        : f.execute(program, args, opts);
    expect((await resolveVendorIssue(f.store, nextWeek, { ...finding, title: 'New wording' }, titleTwin)).issue?.number).toBe(5);
    f.state.issue.state = 'closed';
    expect((await resolve()).detail).toContain('closed');
    f.state.issue.body = 'This ticket now covers another change.';
    expect((await resolve()).detail).toContain('Ambiguous');
    expect(f.posts()).toBe(1);
});

test('a shorter passage gets its own issue even when an earlier issue quotes it in full', async () => {
    const f = vendorFixture();
    const longer = vendorIssueDraft({ ...finding, passage: finding.passage + ' Also colors.' });
    const other = { ...f.state.issue, number: 6, node_id: 'issue-node-6',
        html_url: f.state.issue.html_url.replace(/5$/, '6'), body: longer.body };
    const execute: typeof f.execute = async (program, args, opts) => args[1]?.includes('/issues?state=all')
        ? JSON.stringify([[other, ...(f.state.issue.body ? [f.state.issue] : [])]])
        : f.execute(program, args, opts);
    expect((await resolveVendorIssue(f.store, f.run, finding, execute)).issue?.number).toBe(5);
    expect((await resolveVendorIssue(f.store, { ...f.run, id: 'next-week' }, finding, execute)).issue?.number).toBe(5);
    expect(f.posts()).toBe(1);
});
