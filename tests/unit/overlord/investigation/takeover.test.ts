import { realpathSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { coordination } from '../../../../server/scheduling/coordination';
import { assertStrictOutputSchema } from '../../../../server/workers/structured-output';
import { caseTools } from '../../../../server/overlord/investigation/case-tools';
import { available } from '../../../../server/overlord/supervision/inbox';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { reserve, runInvestigation, candidates } from '../../../../server/overlord/investigation/wake';
import { investigate, type Turn } from '../../../../server/overlord/investigation/session';
import { leads } from '../../../../server/overlord/investigation/sources';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { observed, successor } from '../../../../server/overlord/investigation/outcome';
import { projectCases } from '../../../../server/overlord/cases/projection';
import { setPaused } from '../../../../server/overlord/cases/pause';
import { stopped } from '../recovery-fixture';

const plan: Turn = { command: '', read: '', finding: 'Compared saved head', next: 'Observe the result', briefTeam: false, revisitMinutes: 0,
    takeover: { owner: 'overlord', operation: 'reconcile', reason: 'Recheck completed work', description: null } };
function setup() {
    const { store, dir, commit } = stopped();
    const state = store.state.coordination = coordination();
    state.enabled = true;
    const job = { id: 'job-a', key: 'GH-7', stage: 'implement', status: 'blocked', steps: [],
        detail: 'A previously unseen stop', requestedAt: store.clock.now().toISOString(), head: '', pr: 0 };
    state.jobs = [job as never];
    store.state.workLog = [{ id: 'writer', stage: 'github-implement', requestId: job.id, ticket: job.key,
        quotaWriter: true, status: 'completed', executionStatus: 'completed' } as never];
    const actions = ['ticket-job:job-a','time:separate'].map(id => ({ id, status: 'open', title: 'Check', detail: 'review', ticket: job.key })) as never[];
    const read = () => supplement(store, [], actions, () => 'clear');
    const candidate = candidates(store, read)[0];
    const entry = reserve(candidate, commit)!;
    const offer = { choices: caseTools(store, candidate.lead, candidate.last, entry.claim) };
    return { commit, store, dir, job, actions, read, candidate, offer, entry, state };
}

test('the session can investigate an unfamiliar stop and act on the original subject once', async () => {
    const { store, dir, read, candidate, offer, entry, state } = setup();
    expect(read().map(l => l.work.id)).toEqual(['job-a','time:separate']);
    const privateRoot = realpathSync(dir);
    mkdirSync(join(privateRoot, 'overlord'), { mode: 0o700 });
    let turn = 0;
    await runInvestigation(candidate, entry, () => true, (current, save) =>
        investigate(store, entry, privateRoot, { repo: dir, supervise: true } as never, current, save, vi.fn(async () => 'checked'),
            async ({ prompt, schema }) => {
                assertStrictOutputSchema(schema);
                expect(prompt).toContain('"operation":"reconcile"');
                if (turn) expect(prompt).toContain('checked');
                return { session: 'test', provider: 'codex', model: 'test', effort: null,
                    result: turn++ ? plan : { ...plan, read: 'history', takeover: null } };
            }, offer.choices), offer);
    expect(turn).toBe(2);
    expect(state.requests).toMatchObject([{ key: 'GH-7', head: 'writer', action: 'reconcile-implementation' }]);
    expect(latest(store)[0].intervention?.receipt).toBe(state.requests![0].id);
    expect(latest(store)[0].nextAt).toBeTruthy();
    expect(available(store, read()[0], latest(store)[0])).toBeUndefined();
    expect(store.activeClaims()).toEqual([]);
});

test.each([
    { name: 'different offer', operation: 'reassess', reason: 'proposed operation changed' },
    { name: 'missing offer', operation: 'reconcile', reason: 'No operation was offered' },
    { name: 'combined tool and operation', operation: 'reconcile', command: 'synthetic tool request', reason: 'Finish evidence gathering' },
    { name: 'combined brief and operation', operation: 'reconcile', briefTeam: true, reason: 'cannot also brief' },
])('records a refused proposal with $name and completes the claim', async ({ name, operation, command, briefTeam, reason }) => {
    const { store, dir, candidate, offer, entry, state } = setup();
    const privateRoot = realpathSync(dir);
    mkdirSync(join(privateRoot, 'overlord'), { mode: 0o700 });
    const choice = name === 'missing offer' ? undefined : offer;
    const reply = { ...plan, command: command ?? '', briefTeam: briefTeam ?? false, takeover: { ...plan.takeover!, operation } };
    const execute = vi.fn(async () => 'checked');
    const before = store.state.messages.length;
    await runInvestigation(candidate, entry, () => true, (current, save) =>
        investigate(store, entry, privateRoot, { repo: dir, supervise: true } as never, current, save, execute,
            async () => ({ session: 'test', provider: 'codex', model: 'test', effort: null, result: reply }), choice?.choices), choice);
    const saved = latest(store)[0];
    expect(saved).toMatchObject({ state: 'waiting', finding: reply.finding,
        takeover: { owner: 'overlord', reason: reply.takeover.reason }, turn: { tools: {} } });
    expect(saved.next).toContain(reason);
    expect(saved.nextAt).toBeTruthy();
    expect(saved.intervention).toBeUndefined();
    expect(saved.pendingAdvice).toBeUndefined();
    expect(state.requests ?? []).toEqual([]);
    expect(store.state.messages).toHaveLength(before);
    expect(store.activeClaims()).toEqual([]);
});

test.each(['pause','changed','lost'] as const)('no admission if the investigation is interrupted by %s', async cause => {
    const { store, job, candidate, offer, entry, state } = setup();
    await runInvestigation(candidate, entry, () => true, async () => {
        if (cause === 'pause') {
            const row = projectCases(store)[0];
            expect(setPaused(store, entry.id, row.revision, true)).toBe(true);
        } else if (cause === 'changed') job.detail = 'Different evidence';
        else store.finishClaim(entry.claim, 'interrupted');
        return plan;
    }, offer);
    expect(state.requests ?? []).toEqual([]);
    expect(latest(store)[0].state).toBe('interrupted');
    if (cause === 'pause') expect(reserve(candidate, entry.release)).toBeUndefined();
});

test('an outbox read requires a fresh observation and does not grant approval', async () => {
    const { store, state, entry, commit } = setup();
    store.finishClaim(entry.claim, 'interrupted');
    state.jobs = [];
    let now = Date.parse('2026-12-18T12:00:00Z');
    store.clock = { ...store.clock, now: () => new Date(now) };
    const action = { id: 'github', title: 'Provider observation', detail: 'Unavailable', status: 'open', ticket: '' };
    const read = () => supplement(store, [], [action as never], () => 'unknown');
    const candidate = candidates(store, read)[0];
    const own = reserve(candidate, commit)!;
    const offer = { choices: caseTools(store, candidate.lead, candidate.last, own.claim) };
    await runInvestigation(candidate, own, () => true, async () =>
        ({ ...plan, takeover: { ...plan.takeover!, operation: 'refresh' } }), offer);
    expect(state.requests).toMatchObject([{ action: 'refresh', lane: 'operations' }]);
    observe(store, latest(store), []);
    expect(latest(store).find(e => e.id === own.id)?.state).toBe('unconfirmed');
    now += 1000;
    store.state.github = { status: 'idle', observedAt: store.clock.now().toISOString(), error: '' } as never;
    expect(observed(store.state, 'github', own.at)).toBe(true);
    expect(observed(store.state, 'other', own.at)).toBe(false);
    observe(store, latest(store), []);
    expect(latest(store).find(e => e.id === own.id)?.state).toBe('verified');

    now += 60000;
    const again = candidates(store, read).find(c => c.lead.id === own.id)!;
    const second = reserve(again, commit)!;
    expect(second).toMatchObject({ id: own.id, first: own.first, providerStop: { episode: second.episode, at: store.clock.now().toISOString() } });
    await runInvestigation(again, second, () => true, async () => ({ ...plan, takeover: null, revisitMinutes: 1 }));
    now = Date.parse(latest(store).find(e => e.id === own.id)!.nextAt!);
    const retry = candidates(store, read).find(c => c.lead.id === own.id)!;
    const third = reserve(retry, commit)!;
    expect(third.providerStop).toEqual(second.providerStop);
    store.finishClaim(third.claim, 'completed');
    observe(store, latest(store), []);
    expect(latest(store).find(e => e.id === own.id)?.state).toBe('unconfirmed');
    now += 1000;
    store.state.github = { status: 'idle', observedAt: store.clock.now().toISOString(), error: '' } as never;
    observe(store, latest(store), []);
    expect(latest(store).find(e => e.id === own.id)?.state).toBe('verified');
});

test('a verified provider case that recurs while paused can resume on its original thread', () => {
    const { store, commit } = stopped();
    let now = Date.parse('2026-12-18T12:00:00Z');
    store.clock = { ...store.clock, now: () => new Date(now) };
    store.state.coordination = coordination();
    const action = { id: 'github', title: 'Provider observation', detail: 'Unavailable', status: 'open', ticket: '' };
    store.state.outbox = [action] as never;
    const read = () => supplement(store, [], store.state.outbox, () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    const initial = projectCases(store)[0];
    expect(setPaused(store, entry.id, initial.revision, true)).toBe(true);
    store.finishClaim(entry.claim, 'completed');
    store.state.outbox = [];
    now += 1000;
    store.state.github = { status: 'idle', observedAt: store.clock.now().toISOString(), error: '' } as never;
    expect(candidates(store, read)).toEqual([]);
    const verified = projectCases(store)[0];
    expect(verified.state).toBe('verified');

    now += 1000;
    store.state.outbox = [action] as never;
    expect(candidates(store, read)).toEqual([]);
    expect(store.activeClaims()).toEqual([]);
    const recurring = projectCases(store)[0];
    expect(recurring).toMatchObject({ id: entry.id, state: 'paused', nextAt: null });
    expect(recurring.revision).not.toBe(verified.revision);
    expect(recurring.events).toContainEqual(expect.objectContaining({ action: 'Completion verified' }));
    expect(latest(store)[0]).toMatchObject({ providerStop: { episode: entry.episode, at: store.clock.now().toISOString() }, nextAt: store.clock.now().toISOString() });
    expect(setPaused(store, entry.id, verified.revision, false)).toBe(false);
    expect(setPaused(store, entry.id, recurring.revision, false)).toBe(true);
    expect(candidates(store, read)[0].lead.id).toBe(entry.id);
});

test('a completed successor checkpoint supersedes the alert without verifying the original run', () => {
    const { store, blocked, commit } = stopped('native');
    const first = store.state.maintenance!.runs[0];
    first.checkpointId = 'first';
    first.requestedAt = '2026-04-10T16:00:00Z';
    const next = { ...first, id: 'later', checkpointId: 'next', requestedAt: '2026-04-11T16:00:00Z', status: 'completed' as const, stage: 'complete' as const };
    store.state.maintenance!.runs.push(next);
    store.state.coordination = coordination();
    store.state.coordination.checkpoints = [{ id: 'first', runId: first.id, date: '2026-04-10' },
        { id: 'next', runId: next.id, date: '2026-04-11', status: 'blocked' }] as never;
    store.state.knowledge!.enabled = true;
    const lead = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, lead)[0], commit)!;
    store.finishClaim(entry.claim, 'completed');
    record(store, { ...entry, state: 'waiting', finding: 'The original checkpoint stopped.' });
    const read = () => successor(store.state, first, store.clock.now());
    expect(read()).toBeUndefined();
    store.state.coordination.checkpoints[1].status = 'completed';
    expect(read()?.id).toBe('later');
    expect(first.status).toBe('blocked');
    observe(store, latest(store), []);
    expect(latest(store)[0]).toMatchObject({ state: 'unconfirmed', next: expect.stringContaining('later checkpoint') });
    expect(store.state.knowledge!.pending).toEqual([]);
    expect(store.state.knowledge!.learningConsumed ?? []).toEqual([]);

    first.status = 'completed';
    first.stage = 'complete';
    store.state.coordination.checkpoints[0].status = 'completed';
    const action = 'checkpoint-completion-readback';
    first.steps.push({ stage: action, result: { outcome: 'passed', receipts: [{
        id: 'checkpoint:first:' + first.id, action, target: first.id, verified: true, uncertain: false,
        detail: JSON.stringify({ originalRunId: first.id, prior: { id: 'first', runId: first.id } }),
    }] } } as never);
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('verified');
    expect(store.state.knowledge!.pending).toMatchObject([{ source: { kind: 'maintenance', id: first.id } }]);
});
