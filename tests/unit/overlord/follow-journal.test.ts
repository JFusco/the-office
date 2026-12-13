import { expect, onTestFinished, test } from 'vitest';
import { followJournal } from '../../../server/overlord/follow-journal';
import type { Follow } from '../../../server/overlord/follow-repair';
import { digest } from '../../../server/overlord/repair-case';
import { projectStore } from '../incidents/incident-fixture';

function setup() {
    const store = projectStore();
    onTestFinished(() => store.close());
    const row: Follow = { key: digest('first'), id: 'inc-0000000000000001', policy: digest('policy'), instance: 'one',
        source: 'a'.repeat(40), verified: {}, stage: 'diagnose', reason: '' };
    const other: Follow = { ...row, key: digest('other'), id: 'inc-0000000000000002' };
    return { store, row, other, journal: followJournal(store) };
}

test('a pending App intent persists independently from the caller and excludes another active case', () => {
    const { journal, row, other, store } = setup();
    expect(journal.active()).toBeUndefined();
    journal.save(row);
    const pending = { intent: digest('intent'), action: { kind: 'ready' as const, pr: 10, head: 'b'.repeat(40), ready: true as const } };
    journal.save({ ...row, stage: 'deliver', pending });
    pending.action.pr++;
    const reopened = followJournal(store);
    expect(reopened.active()).toMatchObject({ key: row.key, pending: { action: { pr: 10 } } });
    expect(() => reopened.save(other)).toThrow();
    expect(journal.find(other.key)).toBeUndefined();
    expect(journal.find(row.key)).toEqual(journal.active());
});

test.each(['held', 'done'] as const)('%s cases remain discoverable and release the active slot', stage => {
    const { journal, row, other } = setup();
    journal.save(row);
    journal.save({ ...row, stage });
    expect(journal.active()).toBeUndefined();
    journal.save(other);
    expect(journal.active()).toEqual(other);
    expect(journal.find(row.key)).toMatchObject({ stage });
});

test('conflicting durable owners stop both selection and updates', () => {
    const { journal, row, other, store } = setup();
    journal.save(row);
    store.db.prepare('INSERT INTO overlord_follow(id,body) VALUES(?,?)').run(other.key, JSON.stringify(other));
    expect(journal.active).toThrow();
    expect(() => journal.save({ ...row, stage: 'held' })).toThrow();
    expect(journal.find(row.key)).toEqual(row);
});
