import { mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { investigate } from '../../../../server/overlord/investigation/session';
import { expect, test, vi } from 'vitest';
import { planningOwner } from '../../../../server/incidents/action-planning';
import { SessionBridge } from '../../../../server/workers/session-bridge';
import { candidates, nextInvestigation, projectLeads, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { sameResearch } from '../../../../server/overlord/investigation/continuity';
import { stopped } from '../recovery-fixture';

const answer = { finding: 'Checked the original record', next: 'Confirm the candidate', briefTeam: true, revisitMinutes: 0, command: '', read: '' };

function setup(startUnknown = false) {
    const { store, blocked, commit, dir } = stopped();
    blocked[0].work.kind = 'delivery';
    const job = { id: blocked[0].work.id, key: 'GH-22', status: 'blocked', steps: [] };
    store.state.coordination = { jobs: [job], checkpoints: [], requests: [] } as never;
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Check the file', history: [] } as never];
    const sessions = new SessionBridge(() => [store]);
    const fresh = () => {
        sessions.current = { complete: true, sources: [], sessions: [], observedAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 45_000).toISOString() };
    };
    const expire = () => { sessions.current.expiresAt = new Date(Date.now() - 1).toISOString(); };
    fresh();
    if (startUnknown) expire();
    const owner = planningOwner(new Map([[store.project.id, store]]), sessions);
    const operations: typeof blocked = [];
    const offices = { projection: (_: unknown, lane: string) => lane === 'delivery' ? blocked : lane === 'operations' ? operations : [],
        incidents: { current: () => [] }, sessions };
    const read = () => projectLeads(offices as never, { store } as never, key => owner(store.project.id, key));
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    expect(entry.owner).toBe(startUnknown ? 'unknown' : 'clear');
    return { dir, store, blocked, operations, job, commit, sessions, expire, fresh, read, candidate, entry };
}

test.each(['expired', 'incomplete'])('%s inventory preserves research but defers the brief until fresh read-back', async loss => {
    const { store, read, entry, candidate, expire, fresh, sessions } = setup();
    await runInvestigation(candidate, entry, () => true, async current => {
        if (loss === 'expired') expire();
        else sessions.current.complete = false;
        expect(read()[0].owner).toBe('unknown');
        expect(current()).toBe(true);
        entry.finding = answer.finding;
        entry.next = answer.next;
        return answer;
    });
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', pendingAdviceEvidence: entry.evidence });
    expect(candidates(store, read)).toHaveLength(0);
    expect(store.state.messages).toHaveLength(1);
    fresh();
    expect(candidates(store, read)).toHaveLength(0);
    expect(latest(store)[0].pendingAdvice).toBeUndefined();
    // The new Harper request itself changes the evidence on the following pass.
    const updated = candidates(store, read)[0];
    expect(updated.lead.evidence).not.toBe(entry.evidence);
    expect(updated.last?.handoffId).toBe(store.state.messages.at(-1)?.id);
    expect(store.state.messages.filter(m => m.body?.includes(answer.finding))).toHaveLength(1);
    expect(store.db.prepare('SELECT * FROM effects').all()).toEqual([]);
});

test('a timed continuation keeps its backoff and attempt count when the inventory expires', async () => {
    const { store, read, entry, candidate, commit, expire, fresh } = setup();
    await runInvestigation(candidate, entry, () => true, async () => undefined);
    expire();
    expect(candidates(store, read)).toHaveLength(0);
    const due = new Date(latest(store)[0].nextAt!);
    vi.spyOn(store.clock, 'now').mockReturnValue(due);
    const retry = candidates(store, read)[0];
    const next = reserve(retry, commit)!;
    expect(next.attempts).toBe(2);
    await runInvestigation(retry, next, () => true, async () => undefined);
    expect(Date.parse(latest(store)[0].nextAt!)).toBe(due.getTime() + 600_000);
    fresh();
    expect(candidates(store, read)).toHaveLength(0);
});

test.each(['owner', 'guidance', 'claim', 'pause', 'policy', 'stop'])('a change to %s still interrupts research', async change => {
    const { store, entry, candidate, expire, fresh, sessions, job, blocked } = setup();
    let enabled = true;
    await runInvestigation(candidate, entry, () => enabled, async current => {
        expire();
        expect(current()).toBe(true);
        if (change === 'owner') {
            fresh();
            sessions.current.sessions.push({ id: 'other', cwd: store.project.repo, project: store.project.id,
                ticket: job.key, status: 'active' } as never);
            expect(candidate.read()[0].owner).toBe('owned');
        }
        if (change === 'guidance') store.state.knowledge!.followups![0].nextAction = 'New guidance';
        if (change === 'claim') store.finishClaim(entry.claim, 'interrupted');
        if (change === 'pause') store.state.paused = true;
        if (change === 'policy') enabled = false;
        if (change === 'stop') blocked[0].stage = 'new-stop';
        expect(current()).toBe(false);
        return answer;
    });
    const why = change === 'claim' ? 'Investigation claim lost.' : change === 'owner' ? 'Ownership changed.' :
        change === 'policy' ? 'Investigation gate closed.' :
        change === 'pause' ? 'Project paused or draining.' : 'Case evidence changed.';
    expect(latest(store)[0]).toMatchObject({ state: 'interrupted', next: why + ' Recheck evidence, policy and worker availability before continuing from the saved turn.' });
    expect(store.state.messages).toHaveLength(1);
    expect(store.activeClaims()).toHaveLength(0);
});

test('the original job can resume, stop again and disappear before its owner verifies completion', async () => {
    const { store, entry, candidate, expire, job, blocked, read } = setup();
    await runInvestigation(candidate, entry, () => true, async () => { expire(); return answer; });
    job.status = 'working';
    observe(store, latest(store), []);
    expect(latest(store)[0]).toMatchObject({ id: entry.id, state: 'progressing' });
    job.status = 'blocked';
    blocked[0].stage = 'new-stop';
    expect(candidates(store, read)[0].lead.id).toBe(entry.id);
    expect(latest(store)[0].state).toBe('interrupted');
    observe(store, latest(store), []);
    expect(latest(store)[0].state).toBe('unconfirmed');
    job.status = 'completed';
    observe(store, latest(store), []);
    expect(latest(store)[0]).toMatchObject({ id: entry.id, state: 'verified' });
});

test('worker errors stay private and a saved read remains available after interruption', async () => {
    const { store, entry, candidate } = setup();
    await expect(runInvestigation(candidate, entry, () => true, async (_, save) => {
        entry.turn = { id: 'request', request: 'saved', tools: { read: { status: 'completed', result: 'receipt' } } };
        save();
        throw Error('private worker error');
    })).rejects.toThrow('private worker error');
    expect(latest(store)[0]).toMatchObject({ state: 'interrupted', turn: entry.turn,
        next: 'Worker result unconfirmed. Saved 1 completed tool result this wake. Inspect saved evidence and reconcile missing results before continuing.' });
});

test('historical entries and holds require exact evidence', () => {
    const { entry, read, expire } = setup();
    const legacy = { ...entry };
    delete legacy.continuity;
    expect(sameResearch(legacy, read()[0])).toBe(true);
    expire();
    const unknown = read()[0];
    expect(sameResearch(legacy, unknown)).toBe(false);
    expect(sameResearch(entry, { ...unknown, owner: 'held' })).toBe(false);
});

test('a historical unknown wait becomes due when a previously unseen owner is visible', async () => {
    const { store, entry, candidate, read, sessions, job } = setup(true);
    await runInvestigation(candidate, entry, () => true, async () => ({ ...answer, briefTeam: false }));
    const legacy = latest(store)[0];
    expect(legacy).toMatchObject({ state: 'waiting', nextAt: null });
    delete legacy.continuity;
    delete legacy.coverage;
    record(store, legacy);
    expect(read()[0].coverage).toBe('expired');
    expect(sameResearch(legacy, read()[0])).toBe(true);
    expect(candidates(store, read)).toHaveLength(0);

    sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
        ticket: job.key, status: 'active' } as never);
    const live = read()[0];
    expect(live).toMatchObject({ owner: 'unknown', coverage: 'positive', evidence: legacy.evidence });
    expect(sameResearch(legacy, live)).toBe(false);
    expect(candidates(store, read)).toHaveLength(1);
});

test('an inventory lapse between model turns preserves the tool receipt without repeating the command', async () => {
    const { dir, store, entry, candidate, commit, expire, fresh } = setup();
    const data = realpathSync(dir);
    mkdirSync(join(data, 'overlord'), { mode: 0o700 });
    let turns = 0, commands = 0;
    await runInvestigation(candidate, entry, () => true, (current, save) =>
        investigate(store, entry, data, { repo: data } as never, current, save, async (_, args) => {
            if (args.includes('rev-parse')) return commit;
            if (args.at(-1) !== 'node check.js') return '';
            commands++;
            expire();
            return 'original tool result';
        }, async ({ prompt, current }) => {
            if (++turns === 2) {
                expect(current()).toBe(true);
                expect(prompt).toContain('original tool result');
                fresh();
            }
            return { session: 'receipt', provider: 'codex', model: 'test', effort: 'high',
                result: turns === 1 ? { ...answer, command: 'node check.js', briefTeam: false } : answer };
        }));
    expect(commands).toBe(1);
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', turns: 2, evidence: entry.evidence });
    expect(store.state.messages.filter(m => m.body?.includes(answer.finding))).toHaveLength(1);
});

test.each([0, 5])('a turn started without ownership visibility cannot turn its own result into a clear referral (revisit %i)', async revisitMinutes => {
    const { store, entry, candidate, fresh, read, blocked, operations } = setup(true);
    await runInvestigation(candidate, entry, () => true, async current => {
        fresh();
        expect(current()).toBe(true);
        entry.finding = answer.finding;
        return { ...answer, revisitMinutes };
    });
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', pendingAdviceEvidence: entry.evidence });
    expect(candidates(store, read)).toHaveLength(1);
    expect(store.state.messages).toHaveLength(1);
    operations.push({ ...blocked[0], stage: 'poll', work: { ...blocked[0].work, kind: 'reconciliation', id: 'new-operation' } });
    const queue = candidates(store, read);
    expect(queue).toHaveLength(2);
    const delivery = queue.find(item => item.lead.id === entry.id)!;
    const operation = queue.find(item => !item.lead.deliveryLane)!;
    expect(operation.last).toBeUndefined();
    expect(nextInvestigation([operation, delivery])).toBe(delivery);
    expect(nextInvestigation([delivery, operation])).toBe(delivery);
});

test('a wait for changed evidence is due when ownership clears even without a pending brief', async () => {
    const { store, entry, candidate, fresh, read } = setup(true);
    await runInvestigation(candidate, entry, () => true, async () => ({ ...answer, briefTeam: false, revisitMinutes: 0 }));
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', nextAt: null });
    expect(latest(store)[0].pendingAdvice).toBeUndefined();
    expect(candidates(store, read)).toHaveLength(0);
    fresh();
    expect(candidates(store, read)).toHaveLength(1);
});

test('fresh ownership with changed guidance requires a new assessment of a deferred brief', async () => {
    const { store, entry, candidate, fresh, expire, read, commit } = setup();
    await runInvestigation(candidate, entry, () => true, async () => {
        expire();
        entry.finding = answer.finding;
        return answer;
    });
    fresh();
    store.state.knowledge!.followups![0].nextAction = 'Review another source';
    const retry = candidates(store, read)[0];
    const next = reserve(retry, commit)!;
    expect(next.attempts).toBe(1);
    expect(next.pendingAdviceEvidence).toBe(entry.evidence);
    expect(store.state.messages).toHaveLength(1);
    await runInvestigation(retry, next, () => true, async () => ({ ...answer, briefTeam: false }));
    expect(latest(store)[0].pendingAdvice).toBeUndefined();
});

test.each(['expired', 'incomplete'])('a new owner is still positive evidence under %s coverage', async loss => {
    const { store, entry, candidate, expire, sessions, job, read } = setup();
    await runInvestigation(candidate, entry, () => true, async current => {
        if (loss === 'expired') expire();
        else sessions.current.complete = false;
        sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
            ticket: job.key, status: 'waiting' } as never);
        expect(read()[0]).toMatchObject({ owner: 'unknown', coverage: 'positive' });
        expect(current()).toBe(false);
        return answer;
    });
    expect(latest(store)[0].state).toBe('interrupted');
    expect(store.state.messages).toHaveLength(1);
});

test('deferred admission checks live ownership again after the initial queue read', async () => {
    const { store, entry, candidate, expire, fresh, read } = setup();
    await runInvestigation(candidate, entry, () => true, async () => {
        expire();
        entry.finding = answer.finding;
        return answer;
    });
    fresh();
    expect(candidates(store, read, () => { expire(); return true; })).toHaveLength(0);
    expect(store.state.messages).toHaveLength(1);
    expect(latest(store)[0].pendingAdvice).toContain(answer.finding);
    fresh();
    expect(candidates(store, read)).toHaveLength(0);
    expect(store.state.messages.filter(m => m.from === 'knowledge')).toHaveLength(1);
});

test('a previously owned case needs a new assessment when coverage returns clear', async () => {
    const { store, candidate, entry, sessions, read, job, expire, fresh, commit } = setup();
    sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
        ticket: job.key, status: 'active' } as never);
    await runInvestigation(candidate, entry, () => true, async () => answer);
    const owned = candidates(store, read)[0], first = reserve(owned, commit)!;
    expect(first.owner).toBe('owned');
    await runInvestigation(owned, first, () => true, async () => undefined);
    expire();
    vi.spyOn(store.clock, 'now').mockReturnValue(new Date(latest(store)[0].nextAt!));
    const retry = candidates(store, read)[0], next = reserve(retry, commit)!;
    expect(next).toMatchObject({ attempts: 2, owner: 'unknown', previouslyOwned: true });
    await runInvestigation(retry, next, () => true, async current => {
        fresh();
        expect(current()).toBe(false);
        return answer;
    });
    expect(latest(store)[0].state).toBe('interrupted');
    expect(store.state.messages).toHaveLength(1);
});

test('the same owner returning during a retry preserves the deadline even with pending advice', async () => {
    const { store, candidate, entry, sessions, read, job, expire, fresh, commit } = setup();
    const owned = () => {
        fresh();
        sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
            ticket: job.key, status: 'active' } as never);
    };
    owned();
    await runInvestigation(candidate, entry, () => true, async () => answer);
    const first = candidates(store, read)[0];
    await runInvestigation(first, reserve(first, commit)!, () => true, async () => undefined);
    expire();
    const now = vi.spyOn(store.clock, 'now').mockReturnValue(new Date(latest(store)[0].nextAt!));
    const retry = candidates(store, read)[0], next = reserve(retry, commit)!;
    await runInvestigation(retry, next, () => true, async current => {
        owned();
        expect(current()).toBe(true);
        next.finding = answer.finding;
        return { ...answer, revisitMinutes: 5 };
    });
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', attempts: 2, pendingAdviceEvidence: next.evidence });
    expect(candidates(store, read)).toHaveLength(0);
    expect(store.state.messages).toHaveLength(1);
    now.mockReturnValue(new Date(latest(store)[0].nextAt!));
    const due = candidates(store, read)[0];
    const third = reserve(due, commit)!;
    expect(third.attempts).toBe(3);
    await runInvestigation(due, third, () => true, async () => undefined);
});

test.each(['clear', 'owned'])('changed guidance during an incomplete inventory retains known ownership when it returns %s', async returning => {
    const { store, candidate, entry, sessions, read, job, fresh, commit } = setup();
    const owned = () => {
        fresh();
        sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
            ticket: job.key, status: 'active' } as never);
    };
    owned();
    await runInvestigation(candidate, entry, () => true, async () => answer);
    const first = candidates(store, read)[0], previous = reserve(first, commit)!;
    expect(previous.owner).toBe('owned');
    await runInvestigation(first, previous, () => true, async () => undefined);

    fresh();
    sessions.current.complete = false;
    const now = vi.spyOn(store.clock, 'now').mockReturnValue(new Date(latest(store)[0].at));
    expect(candidates(store, read)).toHaveLength(0);
    store.state.knowledge!.followups![0].nextAction = 'New guidance';
    const retry = candidates(store, read)[0];
    expect(retry.lead).toMatchObject({ id: previous.id, episode: previous.episode, key: previous.key,
        owner: 'unknown', coverage: 'incomplete' });
    expect(retry.continuing).toBe(false);
    const next = reserve(retry, commit)!;
    expect(next).toMatchObject({ attempts: 1, previouslyOwned: true });

    await runInvestigation(retry, next, () => true, async current => {
        if (returning === 'clear') fresh();
        else owned();
        expect(current()).toBe(returning === 'owned');
        return { ...answer, briefTeam: false, revisitMinutes: 5 };
    });
    if (returning === 'clear') {
        expect(latest(store)[0]).toMatchObject({ state: 'interrupted' });
    } else {
        const deadline = latest(store)[0].nextAt!;
        expect(latest(store)[0]).toMatchObject({ state: 'waiting', attempts: 1,
            nextAt: new Date(store.clock.now().getTime() + 300_000).toISOString() });
        expect(candidates(store, read)).toHaveLength(0);
        now.mockReturnValue(new Date(deadline));
        expect(candidates(store, read)).toHaveLength(1);
    }
});

test('an ambiguous loaded session is not an empty inventory gap', async () => {
    const { store, entry, candidate, sessions, job, expire, read } = setup();
    await runInvestigation(candidate, entry, () => true, async current => {
        sessions.current.sessions.push({ id: 'other', project: store.project.id, cwd: store.project.repo,
            ticket: job.key, status: 'loaded' } as never);
        expire();
        expect(read()[0].owner).toBe('unknown');
        expect(current()).toBe(false);
        return answer;
    });
    expect(latest(store)[0].state).toBe('interrupted');
    expect(store.state.messages).toHaveLength(1);
});

test('a rolled-back referral leaves no phantom receipt and can be handed off once at the next check', async () => {
    const { store, entry, candidate, read, commit } = setup();
    const finish = store.finishClaim.bind(store);
    vi.spyOn(store, 'finishClaim').mockImplementationOnce((id, status) => {
        if (status === 'completed') throw Error('failed commit');
        finish(id, status);
    });
    await expect(runInvestigation(candidate, entry, () => true, async () => {
        entry.finding = answer.finding;
        entry.next = answer.next;
        return answer;
    })).rejects.toThrow('failed commit');
    const last = latest(store)[0];
    expect(last).toMatchObject({ state: 'interrupted', pendingAdviceEvidence: entry.evidence });
    expect(last.handoffId).toBeUndefined();
    expect(last.referredAdvice).toBeUndefined();
    expect(store.activeClaims()).toHaveLength(0);
    expect(store.state.messages).toHaveLength(1);
    vi.spyOn(store.clock, 'now').mockReturnValue(new Date(last.nextAt!));
    const retry = candidates(store, read)[0];
    await runInvestigation(retry, reserve(retry, commit)!, () => true, async () => answer);
    expect(store.state.messages.filter(m => m.body?.includes(answer.finding))).toHaveLength(1);
    expect(store.db.prepare('SELECT * FROM effects').all()).toEqual([]);
});
