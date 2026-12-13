import { expect, test } from 'vitest';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { Store } from '../../../server/store/store';
import { checkpoint, project, remember } from '../../../server/overlord/checkpoint';
import { observe } from '../../../server/overlord/observe';
import { factsFor, fixture, now, subject } from './fixture';

test('refreshing the same open subjects and facts preserves the decision and does not claim again', async () => {
    const { dir, source, item } = fixture();
    item.subjects.push({ ...subject(), id: 'other' });
    item.actionFacts = factsFor(item);
    expect(await observe(dir, source, now)).toMatchObject({ changed: true, observation: { selected: item.id } });
    const first = checkpoint(dir);
    for (let wake = 1; wake <= 3; wake++) {
        item.revision++;
        item.subjects.reverse();
        item.actionFacts = factsFor(item).reverse();
        expect(await observe(dir, source, new Date(+now + wake * 300000))).toMatchObject({ changed: false });
        expect(checkpoint(dir)).toEqual(first);
    }
    const owned = { ...source, owners: async () => new Map([[item.id, 'Claude']]) };
    expect(await observe(dir, owned, new Date(+now + 1200000))).toMatchObject({ changed: true,
        observation: { selected: null, rows: [{ owner: 'Claude', candidate: false }] } });
    const db = new DatabaseSync(join(dir, 'checkpoint.sqlite'), { readOnly: true });
    try {
        expect(db.prepare('SELECT count(*) AS n FROM work_claims').get()?.n).toBe(1);
        expect(db.prepare('SELECT count(*) AS n FROM effects').get()?.n).toBe(0);
    } finally { db.close(); }
});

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
