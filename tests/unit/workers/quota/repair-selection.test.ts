import { mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { repairCli, type repairInvocation } from '../../../../server/workers/repair-cli';
import { repairReviewMatches, selectRepairWorker, type RepairAttempt, type RepairAvailability } from '../../../../server/workers/quota/repair-selection';
import type { RepairTask, RepairPolicy, RepairRoute } from '../../../../server/telemetry/repair-routes';

const policy: RepairPolicy = { allowed: ['claude', 'codex'], proof: 'either' };
const investigate = { stage: 'investigate' } as const;
const edit = { stage: 'repair', risk: 'isolated' } as const;
const head = '1'.repeat(40);
const review: RepairTask = { stage: 'review', writer: { session: 'writer', head, provider: 'codex' }, allowSameProvider: false };
const hold = { state: 'unavailable', reason: 'quota', resetAt: '2026-12-12T01:00:00.000Z' } as const;
const now = () => new Date('2026-12-12T00:00:00.000Z');
const cli = (route: RepairRoute) => repairCli(route.provider, process.execPath)!;
const ready = (qualified: RepairRoute, current = () => true): RepairAvailability =>
    ({ state: 'available', qualified, cli: cli(qualified), current });
const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(s => s.close()));

function fixture() {
    const store = new Store(':memory:', projectById('brain'));
    stores.push(store);
    store.db.exec('CREATE TABLE test_decisions (id TEXT PRIMARY KEY, attempts TEXT NOT NULL)');
    const read = () => {
        const row = store.db.prepare('SELECT attempts FROM test_decisions').get() as { attempts: string } | undefined;
        return JSON.parse(row?.attempts ?? '[]') as RepairAttempt[];
    };
    const inspect = () => ({ decisionId: 'repair', head, state: 'unstarted' as const });
    const reserve = (claim: { decisionId: string }, attempts: readonly RepairAttempt[]) =>
        store.db.prepare('INSERT OR IGNORE INTO test_decisions VALUES (?, ?)').run(claim.decisionId, JSON.stringify(attempts)).changes === 1;
    const start = vi.fn(async (attempt: RepairAttempt, command: NonNullable<ReturnType<typeof repairInvocation>>) => {
        expect(read().at(-1)).toEqual(attempt);
        expect(command.program).toBe(cli(attempt.route).path);
        expect(command.args[command.args.indexOf('--model') + 1]).toBe(attempt.route.model);
        return command.args;
    });
    const availability = vi.fn(async (route: RepairRoute) => ready(route));
    return { owner: { now, inspect, reserve: vi.fn(reserve), start, availability, inputs: { schema: {}, schemaPath: '/schema', cwd: '/cwd' } }, read };
}

test('a confirmed prelaunch hold uses the other qualified CLI once, with two separate recorded attempts', async () => {
    for (const task of [edit, investigate]) {
        const { owner, read } = fixture();
        owner.availability.mockResolvedValueOnce(hold);
        const selected = await selectRepairWorker(task, policy, owner);
        expect(selected.state).toBe('launched');
        const [first, second] = read();
        expect(first.status).toBe('unavailable');
        expect(second.status).toBe('reserved');
        expect(first.id).not.toBe(second.id);
        expect(first.route.provider).not.toBe(second.route.provider);
        expect(second.route.provider).toBe(task === edit ? 'codex' : 'claude');
        expect(owner.start).toHaveBeenCalledOnce();
        // A concurrent selector with a stale unstarted claim cannot acquire the same decision.
        expect((await selectRepairWorker(task, policy, owner)).state).toBe('reconcile');
        expect(owner.start).toHaveBeenCalledOnce();
    }
});

test('simultaneous waits, pinned and disabled routes, missing evidence and account drift never launch work', async () => {
    const both = fixture();
    both.owner.availability.mockResolvedValueOnce(hold).mockResolvedValueOnce({ state: 'unavailable', reason: 'offline' });
    expect(await selectRepairWorker(edit, policy, both.owner)).toMatchObject({ state: 'waiting', recheckAt: '2026-12-12T00:15:00.000Z' });
    expect(both.read()).toHaveLength(2);
    expect(both.owner.start).not.toHaveBeenCalled();
    const pinned = fixture();
    pinned.owner.availability.mockResolvedValueOnce(hold);
    expect(await selectRepairWorker(edit, { ...policy, pin: { provider: 'claude' } }, pinned.owner)).toMatchObject({ state: 'waiting', recheckAt: hold.resetAt });
    expect(pinned.read()).toHaveLength(1);
    expect(pinned.owner.start).not.toHaveBeenCalled();
    for (const status of ['unknown', 'changed', 'wrong-model', 'failed-probe']) {
        const { owner, read } = fixture();
        owner.availability.mockImplementationOnce(async route => {
            if (status === 'failed-probe') throw new Error('missing account');
            if (status === 'unknown') return { state: 'unknown' };
            if (status === 'wrong-model') return ready({ ...route, model: 'other' });
            return { state: 'available', qualified: route, cli: cli(route), current: () => false };
        });
        expect((await selectRepairWorker(edit, policy, owner)).state).toBe('waiting');
        expect(owner.start).not.toHaveBeenCalled();
        expect(read()).toMatchObject([{ status: 'unknown' }]);
    }
});

test('a replaced CLI before reservation records the quota hold and the unknown alternative', async () => {
    const { owner, read } = fixture();
    const dir = mkdtempSync(join(tmpdir(), 'office-repair-selection-'));
    try {
        const path = join(dir, 'fixture');
        owner.availability.mockResolvedValueOnce(hold).mockImplementationOnce(async route => {
            writeFileSync(path, 'synthetic', { mode: 0o700 });
            const qualified = repairCli(route.provider, path);
            expect(qualified).toBeDefined();
            renameSync(path, path + '.previous');
            writeFileSync(path, 'synthetic', { mode: 0o700 });
            return { state: 'available', qualified: route, cli: qualified!, current: () => true };
        });
        const reason = 'Qualified CLI identity changed.';
        const recheckAt = '2026-12-12T00:15:00.000Z';
        expect(await selectRepairWorker(edit, policy, owner)).toMatchObject({ state: 'waiting', reason: 'quota, ' + reason, recheckAt });
        expect(read()).toMatchObject([
            { status: 'unavailable', reason: 'quota', recheckAt: hold.resetAt },
            { status: 'unknown', reason, recheckAt },
        ]);
        expect(owner.start).not.toHaveBeenCalled();
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test('a failed account recheck before reservation records the hold and waits', async () => {
    const { owner, read } = fixture();
    const current = () => { throw new Error('Account recheck failed'); };
    owner.availability.mockResolvedValueOnce(hold).mockImplementationOnce(async route => ready(route, current));
    const recheckAt = '2026-12-12T00:15:00.000Z';
    const reason = 'Account or compatibility evidence is missing or changed.';
    expect(await selectRepairWorker(edit, policy, owner)).toMatchObject({ state: 'waiting', reason: 'quota, ' + reason, recheckAt });
    expect(read()).toMatchObject([
        { status: 'unavailable', reason: 'quota', recheckAt: hold.resetAt },
        { status: 'unknown', reason, recheckAt },
    ]);
    expect(owner.start).not.toHaveBeenCalled();
});

test('deterministic checks, missing receipts and running writers stay outside the provider loop', async () => {
    const { owner } = fixture();
    expect((await selectRepairWorker({ stage: 'check' }, policy, owner)).state).toBe('no-model');
    for (const state of [undefined, 'started', 'uncertain'] as const) {
        const inspect = () => state && { ...owner.inspect(), state };
        expect((await selectRepairWorker(edit, { ...policy, allowed: ['codex'] }, { ...owner, inspect })).state).toBe('reconcile');
    }
    expect(owner.availability).not.toHaveBeenCalled();
    expect(owner.start).not.toHaveBeenCalled();
});

test('claims that need reconciliation take precedence over a policy with no eligible provider', async () => {
    const { owner } = fixture();
    const disabled = { ...policy, allowed: [] };
    const inspect = vi.fn(owner.inspect);
    expect((await selectRepairWorker({ stage: 'check' }, disabled, { ...owner, inspect })).state).toBe('no-model');
    expect(inspect).not.toHaveBeenCalled();
    for (const state of ['started', 'uncertain', 'unstarted'] as const) {
        expect((await selectRepairWorker(edit, disabled, { ...owner, inspect: () => ({ ...owner.inspect(), state }) })).state)
            .toBe(state === 'unstarted' ? 'blocked' : 'reconcile');
    }
    expect(owner.availability).not.toHaveBeenCalled();
    expect(owner.reserve).not.toHaveBeenCalled();
    expect(owner.start).not.toHaveBeenCalled();
});

test('a missing reservation or a changed account during reservation prevents a launch', async () => {
    const denied = fixture().owner;
    denied.reserve.mockReturnValueOnce(false);
    expect((await selectRepairWorker(investigate, policy, denied)).state).toBe('reconcile');
    expect(denied.start).not.toHaveBeenCalled();
    const { owner, read } = fixture();
    owner.availability.mockImplementationOnce(async route => ({ state: 'available', qualified: route, cli: cli(route), current: () => read().length === 0 }));
    expect((await selectRepairWorker(investigate, policy, owner)).state).toBe('reconcile');
    expect(owner.start).not.toHaveBeenCalled();
    expect(read()).toHaveLength(1);
});

test('a failed account recheck after reservation retains the reservation for reconciliation', async () => {
    const { owner, read } = fixture();
    const current = vi.fn((): boolean => { throw new Error('Account recheck failed'); }).mockReturnValueOnce(true);
    owner.availability.mockImplementationOnce(async route => ready(route, current));
    expect((await selectRepairWorker(investigate, policy, owner)).state).toBe('reconcile');
    expect(current).toHaveBeenCalledTimes(2);
    expect(read()).toMatchObject([{ status: 'reserved' }]);
    expect(owner.start).not.toHaveBeenCalled();
});

test('a post-edit refusal propagates once and the durable reservation prevents a provider swap', async () => {
    const { owner, read } = fixture();
    let edits = 0;
    owner.start.mockImplementationOnce(async () => { edits++; throw new Error('quota after edit'); });
    await expect(selectRepairWorker(edit, policy, owner)).rejects.toThrow('quota after edit');
    expect(read()).toMatchObject([{ status: 'reserved', route: { provider: 'claude' } }]);
    expect((await selectRepairWorker(edit, { ...policy, allowed: ['codex'] }, owner)).state).toBe('reconcile');
    expect(owner.start).toHaveBeenCalledOnce();
    expect(edits).toBe(1);
});

test('review is independent and bound to the head at selection and at result readback', async () => {
    const { owner } = fixture();
    const selected = await selectRepairWorker(review, policy, owner);
    if (selected.state !== 'launched') throw new Error('Expected independent review');
    const result = { attemptId: selected.attempt.id, provider: 'claude', head, session: selected.attempt.id, readOnly: true };
    const origin = { previousSessions: new Set(['writer']), started: { attemptId: selected.attempt.id, session: result.session,
        decisionId: selected.attempt.decisionId, cliIdentity: selected.attempt.cliIdentity!, mode: 'new' as const } };
    expect(repairReviewMatches(review, policy, selected.attempt, result, head, origin)).toBe(true);
    expect(repairReviewMatches(review, policy, selected.attempt, result, head, undefined)).toBe(false);
    expect(repairReviewMatches(review, policy, selected.attempt, result, head, { ...origin, previousSessions: new Set([result.session]) })).toBe(false);
    expect(repairReviewMatches(review, policy, selected.attempt, result, head, { ...origin, started: { ...origin.started, mode: 'resumed' } })).toBe(false);
    expect(repairReviewMatches(review, policy, selected.attempt, result, '2'.repeat(40), origin)).toBe(false);
    for (const patch of [{ head: '2'.repeat(40) }, { session: 'writer' }, { session: 'other-claude' }, { attemptId: 'other' }, { readOnly: false }, { provider: 'codex' }])
        expect(repairReviewMatches(review, policy, selected.attempt, { ...result, ...patch }, head, origin)).toBe(false);
    const changed = fixture().owner;
    const inspect = vi.fn().mockReturnValueOnce(changed.inspect()).mockReturnValue({ ...changed.inspect(), head: '2'.repeat(40) });
    expect((await selectRepairWorker(review, policy, { ...changed, inspect })).state).toBe('reconcile');
    expect(changed.start).not.toHaveBeenCalled();
});

test('a Codex pair binds the observed writer and reviewer models, sessions and head to the original attempt', async () => {
    const { owner } = fixture();
    const task = { ...review, writer: { ...review.writer, model: 'gpt-6.2-sol', effort: 'medium' }, allowSameProvider: true };
    const only: RepairPolicy = { allowed: ['codex'], proof: 'codex-only' };
    const selected = await selectRepairWorker(task, only, owner);
    if (selected.state !== 'launched') throw Error('Expected an independent model');
    const { attempt } = selected;
    const result = { attemptId: attempt.id, provider: 'codex', head, session: 'fresh-reader', readOnly: true };
    const origin = { previousSessions: new Set<string>(), started: { attemptId: attempt.id, session: result.session,
        decisionId: attempt.decisionId, cliIdentity: attempt.cliIdentity!, mode: 'new' as const } };
    expect(repairReviewMatches(task, only, attempt, result, head, origin)).toBe(true);
    for (const patch of [{ writerModel: undefined }, { writerEffort: 'low' }, { route: { ...attempt.route, model: task.writer.model } }])
        expect(repairReviewMatches(task, only, { ...attempt, ...patch }, result, head, origin)).toBe(false);
    expect(repairReviewMatches(task, only, attempt, { ...result, session: task.writer.session }, head,
        { ...origin, started: { ...origin.started, session: task.writer.session } })).toBe(false);
});

test('a Codex reviewer needs a fresh thread ID to match its launch receipt', async () => {
    const { owner } = fixture();
    const task = { ...review, writer: { ...review.writer, provider: 'claude' as const } };
    const selected = await selectRepairWorker(task, policy, owner);
    if (selected.state !== 'launched') throw new Error('Expected independent review');
    expect(selected.attempt.route.provider).toBe('codex');
    const attempt = selected.attempt;
    const result = { attemptId: attempt.id, provider: 'codex', head, readOnly: true };
    const origin = { previousSessions: new Set(['writer']), started: { attemptId: attempt.id,
        decisionId: attempt.decisionId, cliIdentity: attempt.cliIdentity!, mode: 'new' as const } };
    for (const [session, accepted] of [['no-thread', false], ['a5f10305-6ffd-4d5e-91c3-232357a54397', true]] as const) {
        expect(repairReviewMatches(task, policy, attempt, { ...result, session }, head,
            { ...origin, started: { ...origin.started, session } })).toBe(accepted);
    }
});
