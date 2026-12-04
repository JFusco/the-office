import { afterEach, expect, test, vi } from 'vitest';
import { finding, vendorFixture } from '../../fixtures/cms-vendor';
import { cleanupFakes } from '../delivery/support/fake-github';
import { maintenanceIntakeOwner } from '../../../server/maintenance/intake-owner';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { vendorIssueDraft } from '../../../server/maintenance/vendor-finding';
import { resolveVendorIssue } from '../../../server/maintenance/vendor-issue';
afterEach(() => {
    vi.useRealTimers();
    cleanupFakes();
});

function delayedInventory(remaining: number) {
    const f = vendorFixture({ onDisk: true });
    const id = 'cms-issue:' + vendorIssueDraft(finding).marker;
    const endpoint = `repos/${f.store.project.repository}/issues`;
    const reads = { exact: 0, inventory: 0 };
    const controls: { remaining: number; refuseViewer: boolean; afterMissing?: () => void } = { remaining, refuseViewer: false };
    let store = f.store;
    const execute: typeof f.execute = async (program, args, options) => {
        if (f.posts() && ['uncertain', 'dispatching'].includes(store.getEffect(id)?.status ?? '')) {
            if (args[1] === 'user' && controls.refuseViewer) throw new Error('Operator session unavailable');
            if (args[1] === endpoint + '/5') reads.exact++;
            if (args[1] === endpoint + '?state=all&per_page=100') {
                reads.inventory++;
                if (controls.remaining > 0) {
                    controls.remaining--;
                    controls.afterMissing?.();
                    return '[[]]';
                }
            }
        }
        return f.execute(program, args, options);
    };
    return {
        ...f, id, reads, controls,
        create: () => resolveVendorIssue(store, f.run, finding, execute),
        restart() {
            const live = f.reopen();
            store = live.store;
            return { store, maintenance: new GitHubMaintenance(store, live.engine.agents, execute) };
        },
    };
}

test('immediate CMS verification retries the missing inventory row and verifies the original POST once', async () => {
    const f = delayedInventory(1);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const result = expect(f.create()).resolves.toMatchObject({ issue: { number: 5 } });
    await vi.runAllTimersAsync();
    await result;

    expect(f.reads).toEqual({ exact: 2, inventory: 2 });
    expect(f.store.getEffect(f.id)).toMatchObject({
        writer: { principal: 'operator', login: 'JFusco' }, status: 'verified',
        receipt: { key: 'GH-5', url: f.issueUrl },
    });
    expect(f.posts()).toBe(1);
});

test('a retry refuses a different active operator before reading the issue again', async () => {
    const f = delayedInventory(1);
    f.controls.afterMissing = () => { f.state.user = 'different'; };
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const verify = expect(f.create()).rejects.toThrow('reader-mismatch');
    await vi.runAllTimersAsync();
    await verify;
    expect(f.reads).toEqual({ exact: 1, inventory: 1 });
    expect(f.store.getEffect(f.id)).toMatchObject({
        status: 'uncertain', firstVerificationReason: 'reader-mismatch', receipt: { key: 'GH-5', url: f.issueUrl },
    });
    expect(f.posts()).toBe(1);
});

test('exhaustion and restart keep the receipt and original refusal on the same operator Effect', async () => {
    const f = delayedInventory(Infinity);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const verify = expect(f.create()).rejects.toThrow('evidence-absent');
    await vi.runAllTimersAsync();
    await verify;
    expect(f.reads).toEqual({ exact: 5, inventory: 5 });
    const original = f.store.getEffect(f.id)!;
    expect(original).toMatchObject({
        status: 'uncertain', firstVerification: 'returned-false', firstVerificationReason: 'evidence-absent',
        receipt: { key: 'GH-5', url: f.issueUrl }, writer: { principal: 'operator', login: 'JFusco' },
    });

    await expect(f.create()).rejects.toThrow('evidence-absent');
    expect(f.reads).toEqual({ exact: 6, inventory: 6 });
    expect(f.store.getEffect(f.id)).toEqual(original);

    f.run.status = 'blocked';
    f.store.save();
    const live = f.restart();
    await expect(live.maintenance.reconcile(f.run.id)).rejects.toThrow('evidence-absent');
    expect(f.reads).toEqual({ exact: 7, inventory: 7 });

    f.controls.refuseViewer = true;
    await expect(live.maintenance.reconcile(f.run.id)).rejects.toThrow('reader-unavailable');
    expect(f.reads).toEqual({ exact: 7, inventory: 7 });
    expect(live.store.getEffect(f.id)).toEqual(original);
    f.controls.refuseViewer = false;
    f.controls.remaining = 0;
    await live.maintenance.reconcile(f.run.id);
    const settled = f.restart().store.getEffect(f.id);
    expect(settled).toMatchObject({
        status: 'verified', error: '', firstVerification: 'returned-false', firstVerificationReason: 'evidence-absent',
        receipt: original.receipt, writer: original.writer,
    });
    expect(settled?.receipt).toEqual(original.receipt);
    expect(f.posts()).toBe(1);
});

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
