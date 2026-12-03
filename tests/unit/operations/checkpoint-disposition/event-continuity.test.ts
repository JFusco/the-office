import { afterEach, expect, test } from 'vitest';
import { eventJournalMarker } from '../../../../server/operations/checkpoint-disposition/event-continuity';
import { dispositionFixture } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

const dispatchMessage = 'checkpoint claimed by the scheduler.';

test.each(['table replacement', 'tail deletion', 'body rewrite'] as const)(
    'the event journal refuses after %s hides the only original dispatch evidence',
    async loss => {
        const f = fixture(), initial = eventJournalMarker(f.store)!;
        const prefix = f.store.db.prepare('SELECT id,body FROM events ORDER BY id').all() as { id: number; body: string }[];
        expect(initial).toMatchObject({ lastId: f.evidence.after.id, discontinuous: 0 });
        const priorDispatch = f.store.emit('work-claimed', dispatchMessage, undefined, f.checkpoint().id);
        expect(f.store.db.prepare('SELECT id FROM work_claims UNION ALL SELECT ref FROM admissions UNION ALL SELECT claim_id FROM queue_timings').all())
            .toEqual([]);
        expect(f.checkpoint().timing).toBeUndefined();
        expect(eventJournalMarker(f.store)).toEqual({ ...initial, lastId: priorDispatch.id });
        await expect(f.post()).rejects.toThrow('Retained checkpoint dispatch evidence');

        if (loss === 'table replacement') {
            f.store.db.exec('DROP TABLE events; CREATE TABLE events (id INTEGER PRIMARY KEY AUTOINCREMENT, body TEXT NOT NULL)');
            const restore = f.store.db.prepare('INSERT INTO events(id,body) VALUES(?,?)');
            for (const row of prefix) restore.run(row.id, row.body);
            expect(eventJournalMarker(f.store)).toBeUndefined();
        } else if (loss === 'tail deletion') {
            f.store.db.prepare('DELETE FROM events WHERE id=?').run(priorDispatch.id);
            f.store.db.prepare("UPDATE sqlite_sequence SET seq=? WHERE name='events'").run(initial.lastId);
        } else {
            f.store.db.prepare("UPDATE events SET body=json_set(body,'$.ticket','another-checkpoint') WHERE id=?").run(priorDispatch.id);
        }
        f.reopen();
        expect(f.store.db.prepare('SELECT id,body FROM events WHERE id<=? ORDER BY id').all(initial.lastId)).toEqual(prefix);
        expect(f.store.retainedEventIds('work-claimed', f.checkpoint().id, dispatchMessage)).toEqual([]);
        expect(eventJournalMarker(f.store)).toEqual({ ...initial, lastId: priorDispatch.id, discontinuous: 1 });
        await expect(f.post()).rejects.toThrow('retained event journal does not have verified continuity');

        f.store.emit('fixture-refresh', 'Append after the loss was observed.');
        f.reopen();
        await expect(f.post()).rejects.toThrow('retained event journal does not have verified continuity');
        expect(f.requests()).toEqual([]);
        expect(f.checkpoint().disposition).toBeUndefined();
        expect(f.action().status).toBe('open');
    },
);

test('an uninterrupted event journal retains its generation and tracks event finalization atomically', async () => {
    const f = fixture(), initial = eventJournalMarker(f.store)!;
    const append = () => f.store.emit('fixture-probe', 'Morgan’s path includes quotes, \\ and a line break.\nIt still reads.', 'pm', 'other');
    expect(() => f.store.transaction(() => {
        const event = append();
        expect(eventJournalMarker(f.store)).toEqual({ ...initial, lastId: event.id });
        const stored = f.store.db.prepare('SELECT body FROM events WHERE id=?').get(event.id) as { body: string };
        expect(JSON.parse(stored.body)).toEqual(event);
        throw Error('Rollback the synthetic event.');
    })).toThrow('Rollback the synthetic event.');
    f.reopen();
    expect(f.store.db.prepare("SELECT id FROM events WHERE json_extract(body,'$.kind')='fixture-probe'").all()).toEqual([]);
    expect(eventJournalMarker(f.store)).toEqual(initial);
    const committed = append();
    f.reopen();
    expect(eventJournalMarker(f.store)).toEqual({ ...initial, lastId: committed.id });
    expect(f.store.replay(initial.lastId)).toEqual([committed]);
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.action().status).toBe('resolved');
    expect(eventJournalMarker(f.store)).toEqual({ ...initial, lastId: f.store.state.revision });
    expect(f.execute).not.toHaveBeenCalled();
});

test('a freshly seeded marker does not match the approved event generation', async () => {
    const f = fixture(), initial = eventJournalMarker(f.store)!;
    f.store.db.exec('DELETE FROM event_journal_marker');
    f.reopen();
    expect(eventJournalMarker(f.store)).toMatchObject({ lastId: initial.lastId, discontinuous: 0 });
    expect(eventJournalMarker(f.store)?.generation).not.toBe(initial.generation);
    await expect(f.post()).rejects.toThrow('Retained event history does not match the approved generation and closing sequence');
    expect(f.requests()).toEqual([]);
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});

test('application refuses event loss after the disposition claim commits', async () => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    const id = f.requests()[0].id;
    f.store.listeners.add(event => {
        if (event.kind !== 'work-claimed' || event.ticket !== id) return;
        const original = f.store.emit('work-claimed', dispatchMessage, undefined, f.checkpoint().id);
        f.store.db.prepare('DELETE FROM events WHERE id=?').run(original.id);
        f.store.db.prepare("UPDATE sqlite_sequence SET seq=? WHERE name='events'").run(event.id);
    });
    await f.pump();
    expect(f.requests()[0]).toMatchObject({ status: 'blocked', detail: expect.stringContaining('retained event journal does not have verified continuity') });
    expect(f.checkpoint().disposition).toBeUndefined();
    expect(f.action().status).toBe('open');
});
