import { afterEach, expect, test } from 'vitest';
import { readBackLegacyLane } from '../../../../server/delivery/board/legacy-lane-readback';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import type { BoardUpdate, EffectIntent } from '../../../../src/shared';

afterEach(cleanupFakes);

const route = { project: 'project', field: 'status', item: 'issue-card', source: 'progress', block: 'block' };
const at = '2026-12-01T00:02:53.016Z';
const revision = (updatedAt: string) => JSON.stringify(['value-issue-card', updatedAt]);
const landed = { option: 'progress', revision: revision('2026-12-01T00:02:54Z') };

function setup(overrides: Partial<BoardUpdate> = {}) {
    const f = fakeGitHub();
    const job = f.candidate({ status: 'blocked', stage: 'implement', head: '', stop: { kind: 'uncertain-effect', at: '2026-12-01T00:03:05.670Z' } });
    const row: BoardUpdate = { stage: 'implement', head: '', project: 'project', item: 'issue-card', field: 'status', option: 'progress',
        target: 'In progress', at, status: 'uncertain', detail: 'gh: HTTP 499', ...overrides };
    job.boardUpdates = [row];
    let guards = 0;
    const read = (current = landed) => readBackLegacyLane(f.store, job, route, current, () => { guards++; });
    return { ...f, job, row, original: structuredClone(row), read, guards: () => guards };
}

function laneEffect(f: ReturnType<typeof setup>, status: EffectIntent['status'], payload: Record<string, unknown> = {}, suffix = '', owner = f.job.id,
    key = 'implement::lane:issue-card') {
    const id = `harness:${owner}:${key}${suffix}`;
    f.store.putEffect({ id, work: { kind: 'delivery', id: owner, projectId: f.store.project.id }, attemptId: owner,
        operation: 'github-project-status', authorization: 'office-harness', target: 'project:issue-card',
        payload: { project: 'project', item: 'issue-card', field: 'status', option: 'progress', head: '', ...payload }, expectedState: { key },
        status, createdAt: at, dispatchedAt: status === 'prepared' ? '' : at, verifiedAt: status === 'verified' ? at : '', receipt: null,
        error: status === 'verified' ? '' : 'Response lost', elapsedMs: null });
    return { id, saved: structuredClone(f.store.getEffect(id)) };
}

const untouched = (f: ReturnType<typeof setup>) => expect(f.row).toEqual(f.original);

test('a landed direct move with no Effect is verified from the card it reads, with no write', () => {
    const f = setup();
    f.read();
    expect(f.row).toMatchObject({ status: 'verified', detail: 'Original board transition verified by read-back; no mutation repeated.' });
    expect(f.guards()).toBe(1);
    expect(f.state.mutations).toEqual([]);
});

test('a Status edit in the same second as the move counts; an earlier one does not', () => {
    const same = setup();
    same.read({ option: 'progress', revision: revision('2026-12-01T00:02:53Z') });
    expect(same.row.status).toBe('verified');
    const earlier = setup();
    earlier.read({ option: 'progress', revision: revision('2026-12-01T00:02:52Z') });
    untouched(earlier);
    expect(earlier.guards()).toBe(0);
});

test('a card in another lane, or with no Status, leaves the row and records no read-back', () => {
    const f = setup();
    f.read({ option: 'review', revision: landed.revision });
    f.read({ option: undefined as unknown as string, revision: '' });
    untouched(f);
    expect(f.row.readBack).toBeUndefined();
    expect(f.guards()).toBe(0);
});

test('a lane Effect for that move in any status leaves the row to its own exact read-back', () => {
    for (const status of ['prepared', 'dispatching', 'uncertain', 'rejected', 'verified'] as const) {
        const f = setup();
        const effect = laneEffect(f, status);
        f.read();
        untouched(f);
        expect(f.store.getEffect(effect.id)).toEqual(effect.saved);
    }
    const retried = setup();
    const effect = laneEffect(retried, 'rejected', {}, ':retry-1');
    retried.read();
    untouched(retried);
    expect(retried.store.getEffect(effect.id)).toEqual(effect.saved);
});

test('an Effect whose lane key only starts with the card id is not this move', () => {
    const f = setup();
    laneEffect(f, 'uncertain', {}, '', f.job.id, 'implement::lane:issue-card-extra');
    f.read();
    expect(f.row.status).toBe('verified');
});

test('another job\'s lane Effect on the card is neither this move nor touched', () => {
    const f = setup();
    const effect = laneEffect(f, 'uncertain', {}, '', 'other-job');
    f.read();
    expect(f.row.status).toBe('verified');
    expect(f.store.getEffect(effect.id)).toEqual(effect.saved);
});

test('a lane Effect for another option or head of the card is not this move', () => {
    const option = setup();
    laneEffect(option, 'uncertain', { option: 'review' });
    option.read();
    expect(option.row.status).toBe('verified');
    const head = setup();
    laneEffect(head, 'uncertain', { head: 'a'.repeat(40) });
    head.read();
    expect(head.row.status).toBe('verified');
});

test('a row bound to an Effect or already read as not at its target is skipped', () => {
    const bound = setup({ uncertainEffect: 'harness:other:lane:issue-card' });
    bound.read();
    untouched(bound);
    const missed = setup({ readBack: { outcome: 'not-at-target', observed: 'review', at } });
    missed.read();
    untouched(missed);
});

test('another stage, head, card or field is skipped', () => {
    for (const overrides of [{ stage: 'draft' }, { head: 'a'.repeat(40) }, { item: 'other-card' }, { field: 'other' }, { project: 'other' }, { status: 'pending' as const }]) {
        const f = setup(overrides);
        f.read();
        untouched(f);
        expect(f.guards()).toBe(0);
    }
});

test('a nonempty head must match the job exactly', () => {
    const f = setup({ head: 'a'.repeat(40) });
    f.job.head = 'a'.repeat(40);
    f.read();
    expect(f.row.status).toBe('verified');
});

test('a bound retry for this stop or a base-update preflight owns the stop', () => {
    const retry = setup();
    retry.job.retry = { attempts: 1, nextAt: '', history: [], exhausted: false, binding: { stop: retry.job.stop!.at } as never };
    retry.read();
    untouched(retry);
    const preflight = setup();
    preflight.job.baseBoardPreflight = {} as never;
    preflight.read();
    untouched(preflight);
    const stale = setup();
    stale.job.retry = { attempts: 1, nextAt: '', history: [], exhausted: false, binding: { stop: '2026-11-30T00:00:00Z' } as never };
    stale.read();
    expect(stale.row.status).toBe('verified');
});

test('a guard that refuses after the read saves nothing', () => {
    const f = setup();
    expect(() => readBackLegacyLane(f.store, f.job, route, landed, () => { throw new Error('Stopped delivery card ownership changed'); }))
        .toThrow('ownership changed');
    untouched(f);
});
