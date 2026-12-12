import { expect, test } from 'vitest';
import { join } from 'node:path';
import { Store } from '../../../server/store/store';
import { checkpoint, project, remember } from '../../../server/overlord/checkpoint';
import { observe } from '../../../server/overlord/observe';
import { fixture, now } from './fixture';

test('an abandoned claim blocks admission until reconciled, even after a restart', async () => {
    const { dir, source } = fixture();
    expect(checkpoint(dir).last).toBeNull();
    await observe(dir, source, now);
    const prior = checkpoint(dir).last!;
    const store = new Store(join(dir, 'checkpoint.sqlite'), project, dir);
    try {
        expect(store.activeClaims()).toEqual([]);
        expect(store.db.prepare('SELECT count(*) AS n FROM work_claims').get()?.n).toBe(1);
        store.claimWork({ projectId: project.id, kind: 'reconciliation', id: 'one-repair' }, 'old', 'repair', 'operations');
    } finally { store.db.close(); }
    expect(() => remember(dir, prior)).toThrow('reconciliation');
    expect((await observe(dir, source, now)).status).toBe('reconcile');
    expect(checkpoint(dir).last).toEqual(prior);
});
