import { afterEach, expect, test } from 'vitest';
import { timingJournalMarker } from '../../../../server/operations/checkpoint-disposition/timing-continuity';
import { workKey } from '../../../../src/contracts/work';
import { dispositionFixture } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

function insertTiming(f: ReturnType<typeof fixture>, id: string, claimId: string) {
    const key = workKey({ projectId: f.project.id, kind: 'checkpoint', id });
    const at = f.clock.now().toISOString();
    f.store.db.prepare('INSERT INTO queue_timings VALUES(?,?,?)').run(claimId, key, JSON.stringify({
        stage: 'checkpoint', enqueuedAt: at, readyAt: at, claimedAt: at, queueMs: 0,
    }));
}

test('replacing the timing ledger cannot erase SQL-only dispatch evidence after an empty approved episode', async () => {
    const f = fixture(), initial = timingJournalMarker(f.store)!;
    expect(initial).toMatchObject({ appendCount: 0, discontinuous: 0 });
    insertTiming(f, f.checkpoint().id, 'retained-timing-only');
    expect(timingJournalMarker(f.store)).toEqual({ ...initial, appendCount: 1 });
    expect(f.store.db.prepare('SELECT id FROM work_claims UNION ALL SELECT ref FROM admissions').all()).toEqual([]);
    expect(f.checkpoint().timing).toBeUndefined();
    await expect(f.post()).rejects.toThrow('Retained checkpoint dispatch evidence');

    f.store.db.exec(`DROP TABLE queue_timings;
        CREATE TABLE queue_timings (claim_id TEXT PRIMARY KEY,work_key TEXT NOT NULL,body TEXT NOT NULL)`);
    expect(timingJournalMarker(f.store)).toBeUndefined();
    f.reopen();
    expect(f.store.db.prepare('SELECT claim_id FROM queue_timings').all()).toEqual([]);
    expect(timingJournalMarker(f.store)).toEqual({ ...initial, appendCount: 1, discontinuous: 1 });
    await expect(f.post()).rejects.toThrow('retained timing journal does not have verified continuity');
    insertTiming(f, 'unrelated-checkpoint', 'independent-timing');
    f.reopen();
    expect(timingJournalMarker(f.store)).toEqual({ ...initial, appendCount: 2, discontinuous: 1 });
    await expect(f.post()).rejects.toThrow('retained timing journal does not have verified continuity');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('an uninterrupted empty timing ledger retains continuity and tracks atomic scheduler writes', async () => {
    const f = fixture(), initial = timingJournalMarker(f.store)!;
    expect(initial).toMatchObject({ appendCount: 0, discontinuous: 0 });
    expect(() => f.store.transaction(() => {
        insertTiming(f, f.checkpoint().id, 'rolled-back-timing');
        expect(timingJournalMarker(f.store)).toEqual({ ...initial, appendCount: 1 });
        throw Error('Rollback the synthetic timing.');
    })).toThrow('Rollback the synthetic timing.');
    f.reopen();
    expect(f.store.db.prepare('SELECT claim_id FROM queue_timings').all()).toEqual([]);
    expect(timingJournalMarker(f.store)).toEqual(initial);
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.store.db.prepare('SELECT claim_id FROM queue_timings').all()).toHaveLength(1);
    expect(timingJournalMarker(f.store)).toEqual({ ...initial, appendCount: 1 });
    expect(f.action().status).toBe('resolved');
    expect(f.execute).not.toHaveBeenCalled();
});

test('a freshly seeded marker cannot stand in for the approved empty journal generation', async () => {
    const f = fixture(), initial = timingJournalMarker(f.store)!;
    f.store.db.exec('DELETE FROM queue_timing_journal_marker');
    f.reopen();
    expect(timingJournalMarker(f.store)).toMatchObject({ appendCount: 0, discontinuous: 0 });
    expect(timingJournalMarker(f.store)?.generation).not.toBe(initial.generation);
    await expect(f.post()).rejects.toThrow('retained timing journal does not have verified continuity');
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});
