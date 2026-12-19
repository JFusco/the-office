import { afterEach, expect, test } from 'vitest';
import { bindGitHubIdentity } from '../../../server/github/identity/identity-runtime';
import type { Store } from '../../../server/store/store';
import { captureTime } from '../../../server/time/time-accounting';
import { hoursHistory } from '../../../server/time/hours-history';
import { settleHoursCorrection } from '../../../server/time/hours-correction-readback';
import { hoursFixture, restoreCorrection, savedProof } from './hours-fixture';

const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(store => store.close()));

function setup() {
    const fixture = hoursFixture();
    stores.push(fixture.store);
    bindGitHubIdentity(fixture.store, { config: () => undefined });
    return fixture;
}

test.each([true, false])('verified read-back posts the exact measured revision and preserves the misses (growth %s)', async growth => {
    const x = setup(), { store, ledger, retry, entryId, execute, board } = x;
    if (growth) x.addWork();
    const proof = savedProof(x);
    restoreCorrection(store, proof);
    const hours = growth ? 0.75 : 0.5, revision = growth ? 4 : 3;
    const covered = [{ id: entryId, revision, seconds: hours * 3600 }];
    board.value = hours;
    board.updatedAt = store.clock.now().toISOString();
    expect(await settleHoursCorrection(store, retry.id, execute)).toBe(true);
    expect(retry).toMatchObject({ status: 'not-landed', intendedValue: 0.5, readbackNote: expect.stringContaining('second hours write') });
    expect(ledger.publications?.map(row => row.status)).toEqual(['verified', 'not-landed', 'not-landed', 'verified']);
    expect(ledger.publications?.at(-1)).toMatchObject({ intendedValue: hours, covered });
    expect(ledger.baselines![retry.key].lastWritten).toBe(hours);
    captureTime(store);
    expect(ledger.entries[0]).toMatchObject({ ...covered[0], status: 'posted', sourceIds: growth ? ['original', 'later'] : ['original'] });
    expect(await settleHoursCorrection(store, retry.id, execute)).toBe(true);
    expect(store.state.events.filter(event => event.kind === 'time-reconciled')).toHaveLength(1);
});

function laterDay(date = '2026-12-02') {
    const x = setup();
    x.store.clock.now = () => new Date('2026-12-02T16:00:00Z');
    x.addWork('next', 900, date + 'T14:00:00Z');
    x.ledger.entries.push({ ...x.ledger.entries[0], id: x.retry.key + ':' + date, date, seconds: 900,
        status: 'pending', revision: 1, sourceIds: ['next'] });
    return { ...x, day: x.ledger.entries[1] };
}

test('a never-attempted pending day joins the exact approved absolute total only on verified read-back', async () => {
    const x = laterDay(), { store, day, execute, ledger, retry, board } = x;
    const proof = savedProof(x);
    restoreCorrection(store, proof);
    expect(proof).toMatchObject({ seconds: 2700, intendedValue: 0.75, attemptedValue: 0.5 });
    expect(day.status).toBe('pending');
    board.value = proof.intendedValue;
    board.updatedAt = store.clock.now().toISOString();
    expect(await settleHoursCorrection(store, retry.id, execute)).toBe(true);
    expect(retry.covered).toHaveLength(1);
    expect(ledger.publications!.at(-1)?.covered).toEqual(proof.covered);
    captureTime(store);
    expect(ledger.entries.map(e => e.status)).toEqual(['posted', 'posted']);
});

test.each(['status', 'seconds', 'revision', 'sources', 'attempt', 'missing', 'earlier', 'url'] as const)('later days refuse %s drift', change => {
    const { store, entryId, day, ledger, addWork } = laterDay(change === 'earlier' ? '2026-11-30' : undefined);
    if (change === 'status') day.status = 'posted';
    if (change === 'seconds') day.seconds--;
    if (change === 'revision') day.revision = 0;
    if (change === 'sources') day.sourceIds = ['other'];
    if (change === 'attempt') ledger.publications!.unshift({ ...ledger.publications![0], id: 'older', covered: [{ id: day.id, revision: 1, seconds: 900 }] });
    if (change === 'missing') addWork('overlap', 300, '2026-12-02T14:00:00Z');
    if (change === 'url') day.url = 'https://github.com/users/example/projects/3';
    expect(hoursHistory(store, entryId)).toBeNull();
});

test.each(['empty', 'blank', 'null', 'valid'] as const)('later days require identifiable older publication coverage (%s)', coverage => {
    const { store, entryId, ledger, previous } = laterDay();
    const older = { ...previous, id: 'older', createdAt: '2026-12-01T13:59:00.000Z',
        covered: previous.covered.map(row => ({ ...row })) };
    if (coverage === 'empty') older.covered = [];
    if (coverage === 'blank') older.covered[0].id = '';
    if (coverage === 'null') older.covered = [null as unknown as typeof older.covered[number]];
    ledger.publications!.unshift(older);
    const proof = hoursHistory(store, entryId);
    if (coverage === 'valid') expect(proof?.target).toMatchObject({ seconds: 2700, intendedValue: 0.75 });
    else expect(proof).toBeNull();
});
