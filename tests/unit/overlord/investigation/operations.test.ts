import { expect, test } from 'vitest';
import { coordination } from '../../../../server/scheduling/coordination';
import { available } from '../../../../server/overlord/supervision/inbox';
import { record } from '../../../../server/overlord/investigation/journal';
import { reserve } from '../../../../server/overlord/investigation/wake';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { admitIndependent, independentOperations } from '../../../../server/overlord/investigation/operations';
import { publishedParkFixture } from '../../../fixtures/published-park';
import { stopped } from '../recovery-fixture';
import type { TicketJob } from '../../../../src/shared';

function setup() {
    const { store, commit } = stopped();
    const state = store.state.coordination = coordination();
    state.enabled = true;
    const job: TicketJob = { id: 'job', key: 'GH-13', stage: 'implement', status: 'blocked', steps: [],
        worktree: '', branch: '', requestedAt: store.clock.now().toISOString(), head: commit, pr: 0, prUrl: '',
        detail: 'Unrecognized stop', prerequisites: [{ target: { projectId: store.project.id, kind: 'pr', id: '4' },
            condition: 'pr-merged', observedAt: store.clock.now().toISOString(), evidence: 'Required upstream change' }] };
    state.jobs = [job];
    const read = () => supplement(store, [], [], () => 'clear');
    const lead = read()[0], entry = reserve({ store, lead, read }, commit)!;
    const operations = () => independentOperations(store, read()[0], undefined, entry.claim);
    return { store, lead, job, state, entry, operations };
}

test('a case with no workflow offer can independently request the relevant prerequisite evidence once', () => {
    const { store, lead, entry, state, operations } = setup();
    expect(available(store, lead, undefined, entry.claim)).toBeUndefined();
    const tools = operations();
    expect(tools.map(t => t.action)).toEqual(['refresh', 'observe-dependencies']);
    const dependency = tools[1], receipt = admitIndependent(dependency, entry);
    expect(state.requests).toMatchObject([{ action: 'observe-dependencies', lane: 'operations', id: receipt }]);
    expect(() => admitIndependent(dependency, entry)).toThrow();
    expect(state.requests).toHaveLength(1);
    state.requests![0].status = 'completed';
    const prior = { ...entry, state: 'waiting' as const, intervention: { episode: lead.episode, action: dependency.action,
        revision: dependency.revision, receipt } };
    record(store, prior);
    store.finishClaim(entry.claim, 'completed');
    expect(independentOperations(store, lead, prior).map(t => t.action)).toEqual(['refresh']);
});

test('interrupted status alone does not offer ordinary operations', () => {
    const { store, job, entry, operations } = setup();
    expect(operations().map(o => o.action)).toEqual(['refresh', 'observe-dependencies']);
    store.finishClaim(entry.claim, 'completed');
    job.status = 'interrupted';
    const read = () => supplement(store, [], [], () => 'clear');
    const lead = read()[0], interrupted = reserve({ store, lead, read }, entry.release)!;
    expect(independentOperations(store, lead, undefined, interrupted.claim)).toEqual([]);
    store.finishClaim(interrupted.claim, 'completed');
});

test.each(['owner','held','different job','head','other worker','lost claim','uncertain effect'])(
    'an independent choice cannot ignore a change in %s', change => {
        const { store, state, lead, job, entry, operations } = setup();
        const choice = operations()[1];
        if (change === 'owner') choice.lead = { ...lead, owner: 'owned' };
        if (change === 'held') store.state.paused = true;
        if (change === 'different job') entry.work = { ...entry.work, id: 'replacement' };
        if (change === 'head') job.head = 'b'.repeat(40);
        if (change === 'other worker') store.state.workLog = [{ requestId: job.id, status: 'running' } as never];
        if (change === 'lost claim') store.finishClaim(entry.claim, 'interrupted');
        if (change === 'uncertain effect') store.putEffect({ id: 'attempt', work: lead.work, status: 'uncertain' } as never);
        expect(() => admitIndependent(choice, entry)).toThrow();
        expect(state.requests ?? []).toEqual([]);
    });

test('a model-authored correction remains bound to the published review and cited checks', async () => {
    const f = publishedParkFixture(), { store, job } = f;
    await f.park();
    const read = () => supplement(store, [], [], () => 'clear');
    const lead = read()[0], entry = reserve({ store, lead, read }, 'a'.repeat(40))!;
    const options = independentOperations(store, lead, undefined, entry.claim);
    expect(options.map(o => o.action)).toEqual(['refresh','reassess']);
    const proposal = options[1], context = proposal.assessment!.context!;
    const body = context.body + '\nChecked the current branch.';
    expect(() => admitIndependent(proposal, entry, { body, evidence: ['unknown'] })).toThrow();
    expect(job.parked!.metadata!.recheck).toBeUndefined();
    const suggestion = { body, evidence: [context.checks[0].id] };
    const receipt = admitIndependent(proposal, entry, suggestion);
    expect(job.parked!.metadata!.recheck).toMatchObject({ actor: 'overlord', receipt, suggestion });
    expect(job.status).toBe('queued');
    expect(() => admitIndependent(proposal, entry, suggestion)).toThrow();
});

test('one claim cannot switch subjects and a new provider outage can request another observation', () => {
    const { store, entry, state } = setup();
    let at = Date.parse(entry.at);
    store.clock = { ...store.clock, now: () => new Date(at) };
    const action = { id: 'github', title: 'Provider unavailable', status: 'open', ticket: '', detail: 'Timeout' };
    const read = () => supplement(store, [], [action as never], () => 'clear');
    const lead = read().find(x => x.work.kind === 'provider')!;
    expect(independentOperations(store, lead, undefined, entry.claim)).toEqual([]);
    store.finishClaim(entry.claim, 'completed');
    const first = reserve({ store, lead, read }, entry.release)!;
    const [op] = independentOperations(store, lead, undefined, first.claim);
    const receipt = admitIndependent(op, first);
    state.requests![0].status = 'completed';
    const prior = { ...first, state: 'verified' as const, intervention: { action: 'refresh' as const, revision: op.revision,
        episode: lead.episode, receipt } };
    record(store, prior);
    store.finishClaim(first.claim, 'completed');
    at += 60000;
    const next = reserve({ store, lead, read, last: prior }, first.release)!;
    expect(independentOperations(store, lead, prior, next.claim).map(x => x.action)).toEqual(['refresh']);
});
