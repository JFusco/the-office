import { expect, test, vi } from 'vitest';
import { candidates, nextInvestigation, projectLeads, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { latest } from '../../../../server/overlord/investigation/journal';
import { leads } from '../../../../server/overlord/investigation/sources';
import { LANES } from '../../../../server/incidents/observe-projects';
import { coordination } from '../../../../server/scheduling/coordination';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';
import type { LiveSession } from '../../../../server/workers/session-bridge';
import { markAwaitingRepair, unmark } from '../../incidents/repair/mark-fixture';
import { stopped } from '../recovery-fixture';

const answer = { finding: 'Unclear result', next: 'Read source', briefTeam: true, revisitMinutes: 0, command: '', read: '' };

test('single claim, no repeated paid turn, and completed IT nudge reopens investigation of the same unresolved source', async () => {
    const { store, blocked, commit } = stopped();
    const nudge = { id: 'check', status: 'working' };
    const item = { id: 'maintenance:stop', source: { kind: 'maintenance', id: 'stop' }, nudgeId: nudge.id,
        disposition: 'unresolved', key: '', nextAction: 'Check the file', history: [] };
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [item as never];
    blocked[0].work = { projectId: store.project.id, kind: 'maintenance', id: 'stop' };
    store.state.maintenance = { runs: [{ id: 'stop', status: 'blocked' }] } as never;
    store.state.coordination = { requests: [nudge] } as never;
    const read = () => leads(store, blocked, [], () => 'owned');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    expect(reserve(candidate, commit)).toBeUndefined();
    await runInvestigation(candidate, entry, () => true, async () => answer);
    expect(store.activeClaims()).toHaveLength(0);
    expect(latest(store)[0].state).toBe('waiting');
    expect(candidates(store, read)).toHaveLength(0);
    nudge.status = 'completed';
    expect(candidates(store, read)[0].lead.id).toBe(entry.id);
    expect(store.state.messages).toHaveLength(1);
});

test('changed evidence or a paused project prevents a stale worker from directing the team', async () => {
    const { store, blocked, commit } = stopped();
    const read = () => leads(store, blocked, [], () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    const run = vi.fn(async () => { blocked[0].stage = 'new-stop'; return answer; });
    await runInvestigation(candidate, entry, () => true, run);
    expect(latest(store)[0].state).toBe('interrupted');
    expect(candidates(store, read)).toHaveLength(1);
    const retry = candidates(store, read)[0], next = reserve(retry, commit)!;
    store.state.paused = true;
    await runInvestigation(retry, next, () => true, run);
    expect(run).toHaveBeenCalledTimes(1);
    expect(store.activeClaims()).toHaveLength(0);
});

test('Harper passes evidence to the assigned team once without touching delivery or external effects', async () => {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    const job = { id: blocked[0].work.id, key: 'GH-22', status: 'blocked', steps: [] };
    store.state.coordination = { jobs: [job], checkpoints: [], requests: [] } as never;
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'job:' + job.id, source: { kind: 'job', id: job.id },
        disposition: 'unresolved', key: job.key, nextAction: 'Check the file', history: [] } as never];
    const read = () => leads(store, blocked, [], () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    entry.finding = 'Evidence file changed';
    await runInvestigation(candidate, entry, () => true, async () => answer);
    const original = store.state.messages.find(m => m.id === latest(store)[0].handoffId);
    expect(original?.body).toContain('Evidence file changed');
    expect(original?.to).toBe('pm');
    expect(store.db.prepare('SELECT * FROM effects').all()).toEqual([]);
    expect(job.status).toBe('blocked');
});

test('only a fresh, unowned and unheld maintenance/checkpoint pair can refer advice', async () => {
    const { store, blocked, commit } = stopped('native');
    const run = store.state.maintenance!.runs[0];
    run.checkpointId = 'companion';
    store.state.coordination = coordination();
    store.state.coordination.checkpoints = [{ id: run.checkpointId, runId: run.id, status: 'blocked',
        detail: run.error, endedAt: run.endedAt }] as never;
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.followups = [{ id: 'maintenance:' + run.id, source: { kind: 'maintenance', id: run.id },
        key: '', disposition: 'unresolved', nextAction: 'Check the exact run', history: [] } as never];

    const inventory = { fresh: false, complete: true, project: store.project.id, sessions: [] as Partial<LiveSession>[] };
    const offices = { projection: (_: unknown, lane: string) => lane === 'delivery' ? blocked : [],
        incidents: { current: () => [] }, sessions: { forProject: () => inventory } };
    const read = () => projectLeads(offices as never, { store } as never, () => 'unknown');
    const turn = async (owner: string, count: number) => {
        const candidate = candidates(store, read)[0];
        expect(candidate.lead.owner).toBe(owner);
        const entry = reserve(candidate, commit)!;
        entry.finding = 'Read back the original run record';
        await runInvestigation(candidate, entry, () => true, async () => answer);
        expect(store.state.messages).toHaveLength(count);
    };
    await turn('unknown', 0);
    inventory.fresh = true;
    inventory.sessions = [{ id: 'competitor', requestId: run.checkpointId, status: 'active' }];
    await turn('owned', 0);
    inventory.sessions = [];
    const at = store.clock.now().toISOString();
    markAwaitingRepair(store.state, store.project.id, { kind: 'checkpoint', id: run.checkpointId }, 'checkpoint', { since: at, progressAt: at });
    await turn('held', 0);
    unmark(store.state);
    const competing = store.claimWork({ projectId: store.project.id, kind: 'maintenance', id: run.id }, 'Morgan', run.stage)!;
    await turn('owned', 0);
    store.finishClaim(competing.id, 'interrupted');
    await turn('clear', 1);
    expect(store.state.messages[0].body).toContain('Read back the original run record');
});

test('later material advice can be sent once after settlement without resetting the ordinary Jira handoff', async () => {
    const { store, blocked, commit } = stopped();
    const ticket = { key: 'ABC-10', runId: 'pilot-original', stage: 'qa', pilot: true,
        parked: { marker: 'park-1', reason: 'Read the candidate' } };
    store.state.tickets = [ticket] as never;
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + ticket.key };
    store.state.knowledge!.enabled = true;

    const requests = () => store.state.messages.filter(message => message.from === 'knowledge');
    reconcileBlockerFollowups(store);
    expect(requests()).toHaveLength(1);
    requests()[0].status = 'answered';
    const item = store.state.knowledge!.followups!.find(item => item.source.kind === 'ticket')!;
    const ordinaryKey = item.handoffMaterialKey;
    const request = { id: 'input', status: 'queued' };
    store.state.coordination = { ...coordination(), requests: [request] as never };
    item.nudgeId = request.id;
    const read = () => leads(store, blocked, [], () => 'clear');
    const refer = async (finding: string, count: number) => {
        const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
        entry.finding = finding;
        entry.next = 'Read the recorded result';
        await runInvestigation(candidate, entry, () => true, async () => answer);
        expect(requests()).toHaveLength(count);
        expect(item.handoffMaterialKey).toBe(ordinaryKey);
    };

    await refer('Original advice', 2);
    await refer('Changed while pending', 2);
    requests()[1].status = 'answered';
    await refer('Original  advice', 2);
    reconcileBlockerFollowups(store);
    reconcileBlockerFollowups(store);
    expect(requests()).toHaveLength(2);

    request.status = 'completed';
    await refer('New diagnosis from the team answer', 3);
    requests()[2].status = 'answered';
    await refer('Original advice', 3);
    expect(requests()[2].body).toContain('New diagnosis from the team answer');
    expect(latest(store)[0].referredAdvice).toHaveLength(2);
});

test('an IT-lane stop without an incident is revalidated against the same lane before a handoff', async () => {
    const { store, blocked, incident, commit } = stopped();
    const row = blocked[0];
    row.stage = 'it-investigation';
    row.work.id = 'investigation-original';
    incident.subjects[0] = { ...incident.subjects[0], kind: 'investigation', id: row.work.id };
    const projection = vi.fn((_: unknown, lane: string) => lane === 'it' ? [row] : []);
    const incidents = { current: vi.fn(() => [] as typeof incident[]) };
    const read = () => projectLeads({ projection, incidents } as never, { store } as never, () => 'unknown');
    expect(read()).toMatchObject([{ work: { id: row.work.id, kind: 'investigation' }, signals: [] }]);
    expect(projection.mock.calls.map(([, lane]) => lane)).toEqual(LANES);
    incidents.current.mockReturnValue([incident]);
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    expect(read()).toHaveLength(1);
    expect(read()[0].signals).toHaveLength(1);
    await runInvestigation(candidate, entry, () => true, async (current) => {
        for (const state of ['waiting', 'runnable', 'running', 'terminal'] as const) {
            row.eligibility.state = state;
            expect(current()).toBe(false);
        }
        return answer;
    });
    expect(latest(store)[0].state).toBe('interrupted');
    expect(store.state.messages.filter(message => message.from === 'knowledge')).toHaveLength(0);
});

test('a blocked brief survives a silent worker and reaches Harper once without a new model turn', async () => {
    const { store, blocked, commit } = stopped();
    const ticket = { key: 'ABC-23', runId: 'blocked-run', stage: 'qa', pilot: true,
        parked: { marker: 'parked', reason: 'Check the deployment' } };
    store.state.tickets = [ticket] as never;
    blocked[0].work = { projectId: store.project.id, kind: 'delivery', id: 'ticket:' + ticket.key };
    store.state.knowledge!.enabled = true;
    reconcileBlockerFollowups(store);
    const request = store.state.messages.find(message => message.from === 'knowledge')!;
    request.status = 'answered';
    const worker = { requestId: request.requestId, status: 'running' };
    store.state.workLog = [worker] as never;
    const read = () => leads(store, blocked, [], () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    entry.finding = 'Compare the build id';
    await runInvestigation(candidate, entry, () => true, async () => answer);
    expect(candidates(store, read)).toHaveLength(0);
    expect(latest(store)[0].pendingAdvice).toContain(entry.finding);
    worker.status = 'completed';
    candidates(store, read, () => false);
    candidates(store, () => leads(store, blocked, [], () => 'owned'));
    expect(store.state.messages.filter(message => message.from === 'knowledge')).toHaveLength(1);
    expect(candidates(store, read)).toHaveLength(0);
    candidates(store, read);
    expect(latest(store)[0].pendingAdvice).toBeUndefined();
    expect(store.state.messages.filter(message => message.from === 'knowledge' && message.body.includes(entry.finding))).toHaveLength(1);
});

test('current delivery work precedes historical operations across projects, including an unfamiliar stage', async () => {
    const background = stopped(), delivery = stopped('native');
    const project = (row: typeof background, lane: string) => {
        const { store, blocked } = row;
        const projection = (_: unknown, requested: string) => requested === lane ? blocked : [];
        const offices = { projection, incidents: { current: () => [] } };
        const read = () => projectLeads(offices as never, { store } as never, () => 'unknown');
        return () => candidates(store, read);
    };
    background.blocked[0].stage = 'refresh';
    background.blocked[0].work.kind = 'reconciliation';
    delivery.blocked[0].stage = 'unfamiliar';
    delivery.blocked[0].work.kind = 'assessment';
    const operations = project(background, 'operations'), active = project(delivery, 'delivery');
    const candidate = active()[0];
    expect(candidate.store.project.id).not.toBe(background.store.project.id);
    for (const queue of [[...operations(), candidate], [candidate, ...operations()]]) {
        expect(nextInvestigation(queue)).toBe(candidate);
        expect(queue).toHaveLength(2);
    }
    const entry = reserve(candidate, delivery.commit)!;
    await runInvestigation(candidate, entry, () => true, async () => ({ ...answer, briefTeam: false, revisitMinutes: 5 }));
    expect(active()).toHaveLength(0);
    expect(nextInvestigation([...active(), ...operations()]).store).toBe(background.store);

    const now = Date.parse(latest(delivery.store)[0].nextAt!);
    vi.spyOn(delivery.store.clock, 'now').mockReturnValue(new Date(now));
    expect(active()).toHaveLength(1);
    expect(nextInvestigation([...active(), ...operations()]).store).toBe(background.store);
    delivery.blocked[0].eligibility.reason = 'Fresh evidence';
    expect(nextInvestigation([...operations(), ...active()]).store).toBe(delivery.store);
});

test('a continuing delivery keeps its place after a slice, with new deliveries first', async () => {
    const { store, blocked, commit } = stopped();
    const operation = { ...blocked[0], stage: 'poll', work: { ...blocked[0].work, id: 'prior' } };
    const projection = (_: unknown, requested: string) => requested === 'delivery' ? blocked : requested === 'operations' ? [operation] : [];
    const offices = { projection, incidents: { current: () => [] } };
    const read = () => projectLeads(offices as never, { store } as never, () => 'clear');
    const candidate = nextInvestigation(candidates(store, read));
    const entry = reserve(candidate, commit)!;
    await runInvestigation(candidate, entry, () => true, async () => undefined);
    vi.spyOn(store.clock, 'now').mockReturnValue(new Date(latest(store)[0].nextAt!));
    expect(nextInvestigation(candidates(store, read)).lead.id).toBe(entry.id);
    blocked.push({ ...blocked[0], work: { ...blocked[0].work, id: 'new' } });
    expect(nextInvestigation(candidates(store, read)).lead.work.id).toBe('new');
    expect(nextInvestigation([])).toBeUndefined();
});
