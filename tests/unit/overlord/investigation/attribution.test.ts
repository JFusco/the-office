import { expect, test } from 'vitest';
import { coordination } from '../../../../server/scheduling/coordination';
import { attribution, type InterventionAction } from '../../../../server/overlord/investigation/attribution';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { candidates, reserve } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { projectCases } from '../../../../server/overlord/cases/projection';
import { digest } from '../../../../server/overlord/repair-case';
import { stopped } from '../recovery-fixture';

function setup(action: InterventionAction) {
    const { store, blocked, commit } = stopped();
    blocked[0].work.kind = 'delivery';
    const state = store.state.coordination = coordination();
    state.jobs = [{ id: blocked[0].work.id, key: 'GH-7', status: 'blocked', steps: [] } as never];
    store.state.knowledge!.enabled = true;
    const job = state.jobs[0];
    const read = () => leads(store, blocked, [], () => 'clear');
    const entry = reserve(candidates(store, read)[0], commit)!;
    store.finishClaim(entry.claim, 'completed');
    entry.state = 'waiting';
    entry.finding = 'Rechecked the original result.';
    entry.intervention = { episode: entry.episode, action, receipt: 'original', revision: 'saved' };
    record(store, entry);
    return { store, job, state, entry };
}

test('a confirmed request and an assisted completion stay distinct through replay, the case panel and Harper', () => {
    const { store, job, state, entry } = setup('reconcile-validation');
    const request = { id: 'original', key: job.key, action: 'reconcile-validation', head: 'worker', requestedAt: entry.at, status: 'queued' };
    state.requests = [request as never];
    const work = { id: request.head, requestId: 'other', ticket: job.key };
    store.state.workLog = [work as never];
    expect(attribution(store, entry).result).toBe('requested');
    request.status = 'completed';
    expect(attribution(store, entry).result).toBe('requested');
    work.requestId = job.id;
    job.writerRestarts = [{ quotaDecision: { proof: 'operator' } } as never];
    job.status = 'queued';
    observe(store, latest(store), []);
    expect(latest(store)[0].attribution).toBeUndefined();
    job.status = 'completed';
    observe(store, latest(store), []);
    const saved = latest(store)[0];
    expect(saved.attribution).toEqual({ action: request.action, result: 'reconciled', operatorAssisted: true, proof: expect.stringMatching(/^[a-f0-9]{64}$/) });
    expect(attribution(store, entry)).toEqual(saved.attribution);
    state.requests = [];
    expect(projectCases(store)[0].next).toContain('Operator assisted');
    const learnings = store.state.knowledge!.pending.flatMap(b => b.opportunities ?? []);
    expect(learnings).toHaveLength(1);
    expect(JSON.parse(learnings[0].evidence[0].detail).attribution).toEqual(saved.attribution);
    expect(learnings[0].summary).toContain('Operator assisted');
    expect(learnings[0].summary).toContain('reconciliation Overlord requested');
});

test('only the fresh observation of the requested invocation proves a read', () => {
    const { store, state, entry } = setup('refresh');
    const observation = { request: 'different', claim: 'reader', observedAt: entry.at, outcome: 'fresh' };
    state.requests = [{ id: 'original', action: 'refresh', key: '', head: '', status: 'completed', requestedAt: entry.at, observation } as never];
    expect(attribution(store, entry).result).toBe('requested');
    observation.request = 'original';
    expect(attribution(store, entry).result).toBe('fresh-read');
    observation.outcome = 'partial';
    expect(attribution(store, entry).result).toBe('requested');
    expect(attribution(store, { ...entry, episode: 'returned' }).result).toBe('observed');
});

test.each(['initial', 'retry'])('only matching publication of the %s effect earns authorship credit', attempt => {
    const { store, job, entry } = setup('reassess');
    const recheck = { actor: 'overlord', receipt: 'original', head: 'head', suggestion: { body: 'reviewed' } };
    job.releasedParks = [{ at: entry.at, metadata: { recheck } } as never];
    const binding = { projectId: store.project.id, jobId: job.id, head: 'head', publishedPark: { at: entry.at, suggestion: recheck.suggestion } };
    job.prMetadataRepair = { id: 'repair', binding } as never;
    const id = 'harness:' + job.id + ':pr-metadata:repair';
    const effect = { id: attempt === 'retry' ? id + ':retry-1' : id, operation: 'github-pr-metadata', work: { ...entry.work }, dispatchedAt: entry.at, status: 'uncertain',
        receipt: { head: binding.head, body: 'reviewed' } };
    if (attempt === 'retry') store.putEffect({ id, status: 'rejected', work: entry.work } as never);
    const save = () => store.db.prepare('INSERT OR REPLACE INTO effects VALUES(?,?,?,?)').run(effect.id, 'test', effect.status, JSON.stringify(effect));
    const requested = { result: 'requested', proof: null };
    save();
    expect(attribution(store, entry)).toMatchObject(requested);
    effect.status = 'verified';
    save();
    expect(attribution(store, entry)).toMatchObject({ result: 'published-description', proof: digest(effect) });
    effect.dispatchedAt = '';
    save();
    expect(attribution(store, entry)).toMatchObject(requested);
    effect.dispatchedAt = entry.at;
    effect.work.id = 'different';
    save();
    expect(attribution(store, entry)).toMatchObject(requested);
    effect.work.id = job.id;
    effect.receipt.head = 'changed';
    save();
    expect(attribution(store, entry)).toMatchObject(requested);
    effect.receipt.head = binding.head;
    effect.receipt.body = 'operator edit';
    save();
    expect(attribution(store, entry)).toMatchObject(requested);
});

test('a brief, an unadopted repair and an unknown legacy outcome never imply a successful fix', () => {
    const { store, entry } = setup('repair');
    expect(attribution(store, entry).result).toBe('requested');
    entry.intervention!.action = 'brief';
    expect(attribution(store, entry).result).toBe('observed');
    delete entry.intervention;
    expect(attribution(store, entry).result).toBe('observed');
});
