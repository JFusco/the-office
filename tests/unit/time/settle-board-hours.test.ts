import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';
import { timeLedger, TimeLedger } from '../../../server/time/time-ledger';
import { dueReadback, readBackTime } from '../../../server/time/time-readback';
import type { command } from '../../../server/workers/process';
import type { TimeEntry } from '../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const key = 'GH-123';
const day = (date: string, seconds: number): TimeEntry => ({
    id: key + ':' + date, key, date, seconds, revision: 1, status: 'pending', detail: '', sourceIds: [], url: '',
});

function fixture() {
    const project = {
        id: 'library', name: 'Library', provider: 'github' as const, repo: '/repo', repository: 'example/library', target: 'main',
        githubProject: { owner: 'example', number: 3, url: 'https://github.com/users/example/projects/3' },
    };
    const root = mkdtempSync(resolve(tmpdir(), 'board-hours-'));
    let minute = 0;
    const now = () => new Date(Date.parse('2026-12-03T14:00:00Z') + minute * 60_000);
    const open = () => new Store(resolve(root, 'ledger.sqlite'), project, root, { now, monotonic: () => 0 });
    let store = open();
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    store.state.coordination = coordination();
    const ledger = () => timeLedger(store);
    ledger().entries.push(day('2026-12-01', 2991), day('2026-12-02', 71));
    const board = { id: 'PROJECT', item: 'ITEM', field: 'FIELD', value: null as number | null, writes: [] as number[],
        duringWrite: () => {}, missed: false, lostResponse: false };
    const page = (row: unknown) => ({ nodes: [row], pageInfo: { hasNextPage: false } });
    const execute: typeof command = async (_program, _args, options) => {
        const { query, variables } = JSON.parse(options!.input!);
        if (query.includes('mutation')) {
            board.writes.push(variables.hours);
            if (!board.missed) board.value = variables.hours;
            board.duringWrite();
            if (board.lostResponse) throw Error('Response lost');
            return '{}';
        }
        if (query.includes('user(login:')) return JSON.stringify({ data: { user: { projectV2: { id: board.id,
            fields: page({ id: board.field, name: 'Time Spent (Hours)', dataType: 'NUMBER' }) } } } });
        const fieldValues = page({ field: { id: board.field }, number: board.value });
        const item = { id: board.item, content: { number: 123, repository: { nameWithOwner: project.repository } }, fieldValues };
        return JSON.stringify({ data: { node: query.includes('items(first:') ? { items: page(item) } : { fieldValues } } });
    };
    const sync = (reconcile?: string) => new TimeLedger(store, execute).sync(reconcile);
    const read = async (minutes: number) => {
        minute = minutes;
        const publication = dueReadback(store, now());
        if (publication) await readBackTime(store, publication.id, execute);
    };
    const restart = () => { store.close(); store = open(); store.recover(); };
    return { ledger, board, sync, read, restart, states: () => ledger().entries.map(e => e.status), url: project.githubProject.url };
}

test('two dates have one verified absolute update across repeat sync and restart', async () => {
    const x = fixture();
    x.ledger().entries[1].unsentReleases = 2;
    await x.sync();
    expect(x.states()).toEqual(['posted', 'posted']);
    expect(x.ledger().entries.every(e => e.url === x.url && !e.unsentReleases)).toBe(true);
    await x.sync();
    x.restart();
    await x.sync();
    expect(x.board.writes).toEqual([0.8506]);
    expect(x.ledger().publications).toHaveLength(1);
    expect(x.ledger().publications![0]).toMatchObject({ status: 'verified', covered: [
        { id: key + ':2026-12-01', revision: 1, seconds: 2991 }, { id: key + ':2026-12-02', revision: 1, seconds: 71 },
    ] });
    expect(x.states()).toEqual(['posted', 'posted']);
});

test.each([false, true])('growth during dispatch is left for the next total, including after a lost response (%s)', async lost => {
    const x = fixture();
    x.board.value = 2;
    x.board.lostResponse = lost;
    x.board.duringWrite = () => {
        Object.assign(x.ledger().entries[1], { revision: 2, seconds: 120 });
        x.ledger().entries.push(day('2026-12-03', 489));
        x.board.duringWrite = () => {};
    };
    await x.sync();
    if (lost) {
        expect(x.states()).toEqual(['uncertain', 'pending', 'pending']);
        x.restart();
        await x.sync();
        expect(x.board.writes).toHaveLength(1);
        await x.read(6);
    }
    expect(x.states()).toEqual(['posted', 'pending', 'pending']);
    const first = structuredClone(x.ledger().publications![0]);
    expect(first.covered.map(row => row.seconds)).toEqual([2991, 71]);
    x.board.lostResponse = false;
    await x.sync();
    expect(x.states()).toEqual(['posted', 'posted', 'posted']);
    expect(x.board.writes).toEqual([2.8506, 3]);
    expect(x.ledger().publications![0]).toEqual(first);
});

test.each(['revision', 'seconds'] as const)('the triggering day with changed %s remains pending without disturbing other tickets', async change => {
    const x = fixture(), entries = x.ledger().entries;
    entries.push({ ...day('2026-12-01', 3600), id: 'other', key: 'GH-987' });
    x.board.duringWrite = () => { entries[0][change] = entries[0][change]! + 1; };
    await x.sync();
    expect(x.states()).toEqual(['pending', 'posted', 'pending']);
    expect(x.board.writes).toEqual([0.8506]);
});

test('read-back after an unknown outcome settles both days without replay', async () => {
    const x = fixture();
    x.board.lostResponse = true;
    await x.sync();
    expect(x.states()).toEqual(['uncertain', 'pending']);
    x.restart();
    await x.read(4);
    expect(x.states()).toEqual(['uncertain', 'pending']);
    await x.read(6);
    await x.sync();
    expect(x.states()).toEqual(['posted', 'posted']);
    expect(x.board.writes).toEqual([0.8506]);
});

test('a previous build left the second day pending despite verified coverage', async () => {
    const x = fixture();
    await x.sync();
    const first = structuredClone(x.ledger().publications![0]);
    x.ledger().entries[1].status = 'pending';
    await x.sync();
    expect(x.states()).toEqual(['posted', 'posted']);
    expect(x.ledger().publications).toEqual([first]);
    expect(x.board.writes).toEqual([0.8506]);
});

test('manual reconciliation settles an unsent day already covered by a verified write', async () => {
    const x = fixture();
    await x.sync();
    const first = structuredClone(x.ledger().publications![0]);
    expect(first.status).toBe('verified');
    Object.assign(x.ledger().entries[1], {
        status: 'uncertain', unsentReleases: 2, unsentCheckedAt: '2026-12-03T14:00:00.000Z',
    });

    await x.sync(key);

    expect(x.board.writes).toEqual([0.8506]);
    expect(x.states()).toEqual(['posted', 'posted']);
    expect(x.ledger().entries[1]).not.toHaveProperty('unsentReleases');
    expect(x.ledger().entries[1]).not.toHaveProperty('unsentCheckedAt');
    expect(x.ledger().publications).toEqual([first]);
});

test('a coincidentally matching total without a receipt is an outside edit', async () => {
    const x = fixture();
    x.ledger().baselines![key] = { baseline: 0, lastWritten: 0, itemId: x.board.item };
    x.board.value = 0.8506;
    await x.sync();
    expect(x.states()).toEqual(['uncertain', 'pending']);
    expect(x.ledger().entries[0].detail).toContain('changed outside');
    expect(x.board.writes).toEqual([]);
});

test.each(['incomplete receipt', 'replacement field'] as const)(
    'ordinary sync refuses a retry after a confirmed miss with a %s', async change => {
        const x = fixture();
        x.ledger().entries.pop();
        x.board.value = 2;
        x.board.missed = true;
        await x.sync();
        await x.read(11);
        const attempt = x.ledger().publications![0];
        expect(attempt).toMatchObject({ status: 'not-landed', notLanded: { by: 'office' } });
        expect(x.states()).toEqual(['pending']);

        if (change === 'incomplete receipt') {
            x.board.value = attempt.intendedValue;
            attempt.payload = { hours: attempt.intendedValue };
        } else {
            x.board.field = 'OTHER';
        }
        const first = structuredClone(attempt);

        await x.sync();

        expect(x.ledger().publications).toEqual([first]);
        expect(x.states()).toEqual(['uncertain']);
        expect(x.ledger().entries[0].detail).toContain('changed outside');
        expect(x.board.writes).toEqual([first.intendedValue]);
    });

test.each(['item', 'field', 'board', 'edit', 'baseline', 'missing', 'partial', 'payload', 'duplicate', 'project'] as const)(
    'a later confirmation refuses %s drift, preserving the outstanding attempt', async change => {
        const x = fixture();
        x.board.lostResponse = true;
        await x.sync();
        const attempt = x.ledger().publications![0];
        switch (change) {
            case 'item': x.board.item = 'OTHER'; break;
            case 'field': x.board.field = 'OTHER'; break;
            case 'board': x.board.id = 'OTHER'; break;
            case 'edit': x.board.value = 5; break;
            case 'baseline': x.ledger().baselines![key].baseline = 1; break;
            case 'missing': delete x.ledger().baselines![key]; break;
            case 'partial': attempt.covered.pop(); break;
            case 'payload': attempt.payload = { hours: attempt.intendedValue }; break;
            case 'duplicate': attempt.covered[1].id = attempt.covered[0].id; break;
            case 'project': attempt.projectId = 'OTHER'; break;
        }
        await x.sync(key);
        await x.sync();
        expect(attempt.status).toBe('uncertain');
        expect(x.states()).toEqual(['uncertain', 'pending']);
        expect(x.board.writes).toEqual([0.8506]);
    });

test('a late first write with its exact receipt is recognized before the queued retry', async () => {
    const x = fixture();
    x.board.missed = true;
    await x.sync();
    await x.read(11);
    const attempt = x.ledger().publications![0];
    expect(attempt.status).toBe('not-landed');
    const first = structuredClone(attempt);
    x.board.value = 0.8506;
    x.restart();
    await x.sync();
    expect(x.states()).toEqual(['posted', 'posted']);
    expect(x.ledger().publications).toEqual([{ ...first, status: 'verified' }]);
    expect(x.board.writes).toEqual([0.8506]);
});

test('two misses still require manual reconciliation even with a second pending day', async () => {
    const x = fixture();
    x.board.missed = true;
    await x.sync();
    await x.read(6);
    await x.sync();
    expect(x.board.writes).toHaveLength(1);
    await x.read(11);
    await x.sync();
    await x.read(22);
    await x.sync();
    expect(x.states()).toEqual(['uncertain', 'pending']);
    expect(x.ledger().entries[0].detail).toContain('resends only once');
    expect(x.board.writes).toEqual([0.8506, 0.8506]);
    expect(x.ledger().publications!.map(row => row.status)).toEqual(['not-landed', 'uncertain']);
});
