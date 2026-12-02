import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { providerFixture } from './provider-fixture';
import { coverageRows } from '../../../../../server/delivery/closeout/covered-alert/projections';
afterEach(cleanupFakes);

test.each(['', 'note', 'close'])(
    'retire the original once through two read-back Effects after a lost %s response',
    async (lost) => {
        const f = providerFixture();
        f.assess();
        f.lose(lost);
        if (lost) await expect(f.poll()).rejects.toThrow();
        await f.poll();
        expect(f.writes).toEqual(['note', 'close']);
        expect(f.record.covered?.retired).toMatchObject({
            pm: 'delivery:' + f.job.id,
            outbox: 'ticket-job:' + f.job.id,
            comment: 301,
            closeEvent: 302
        });
        expect(f.job.status).toBe('cancelled');
        const opened = f.reopen(),
            saved = opened.delivery.jobs.find((j) => j.id === f.job.id)!;
        expect(coverageRows(opened.store, saved, true, true)).toEqual({
            pm: 'delivery:' + saved.id,
            outbox: 'ticket-job:' + saved.id
        });
    }
);
test('the separate open covering PR retains its rebase and both cards', async () => {
    const f = providerFixture(true);
    f.owner.status = 'blocked';
    f.owner.mergeCommit = '';
    f.pr.state = 'open';
    f.pr.merged = false;
    f.alert.state = 'open';
    (f.store.state.coordination!.requests ??= []).push({ key: f.owner.key, status: 'queued', action: 'rebase' } as any);
    await f.poll();
    await f.poll();
    expect(f.record.covered).toMatchObject({ pr: 109, owner: f.owner.id, card: 'issue-card', ownerCard: 'owner-card' });
    expect(f.job.status).toBe('blocked');
    expect(f.writes).toEqual([]);
});
test('incomplete reconciliation, unlanded fix and dirty checkout stay pending before dispatch', async () => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();
    f.alert.state = 'dismissed';
    await expect(f.poll()).rejects.toThrow(/fixed/);
    f.alert.state = 'fixed';
    f.state.local.dirty = true;
    await expect(f.poll()).rejects.toThrow();
    expect(f.writes).toEqual([]);
    expect(f.job.status).toBe('blocked');
});
