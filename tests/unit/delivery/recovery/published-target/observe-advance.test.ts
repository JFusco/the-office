import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { scheduledWork } from '../../../../../server/scheduling/scheduled-work';
import { cleanupFakes } from '../../support/fake-github';
import { advanceFixture } from './advance-fixture';
import type { Store } from '../../../../../server/store/store';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

function journal(store: Store) {
    const tickets = join(store.dataRoot, 'ticket-work');
    return {
        files: readdirSync(tickets, { recursive: true, withFileTypes: true }).filter(file => file.isFile() && file.name.startsWith('publication-read-'))
            .map(file => [file.name, readFileSync(join(file.parentPath, file.name), 'utf8')]).sort(),
        attempts: store.db.prepare('SELECT * FROM attempts ORDER BY id').all(),
        claims: store.db.prepare('SELECT * FROM work_claims ORDER BY id').all(),
        effects: store.db.prepare('SELECT * FROM effects ORDER BY id').all(),
        workers: structuredClone(store.state.workLog),
        requests: structuredClone(store.state.coordination?.requests),
    };
}

test('the operator records one later fact while the failed grant, checkout, budgets and provider journals keep their history', async () => {
    const f = await advanceFixture(), { input, store } = f;
    const original = structuredClone(f.job), saved = journal(store), quota = f.quota(), model = vi.spyOn(f.engine.agents, 'run');
    const writes = () => f.state.mutations.filter(m => m.method !== 'GET');
    const mutations = structuredClone(writes());
    const selections = (s: Store) => scheduledWork({store: s, engine: f.engine, coordinator: {}} as never,
        new Map([[s.project.id, s]]), s.clock.now()).filter(item => item.work.id === f.job.id && item.eligibility.state === 'runnable');
    const failedAt = Date.parse(input.failureAt);
    expect(failedAt).toBeGreaterThan(Date.parse(f.episode.input.failureAt));
    expect(await f.call(input, store, 'another-project')).toEqual({kind: 'invalid-request'});
    f.setNow(failedAt);
    expect(await f.call()).toMatchObject({ observation: null, assessment: { reasons: expect.arrayContaining([expect.stringMatching(/later than.*failure/)]) } });
    expect(f.episode.observations).toBeUndefined();
    f.setNow(failedAt + 1000);
    const result = await f.call();
    expect(result, JSON.stringify(result.assessment)).toMatchObject({ kind: 'published-target-assessment',
        observation: { input, observedAt: new Date(failedAt + 1000).toISOString(), failure: f.job.staleDraftRefresh!.failure,
            parents: [f.episode.input.baseline, input.admittedTarget], push: f.episode.input.push, pr: {number: 192, head: input.published, base: input.target, conflicting: true},
            writer: {id: input.worker, claim: input.claim}, ancestry: {from: input.admittedTarget, to: input.target, relationship: 'advanced'} },
        assessment: { status: 'held', evidence: 'verified', spentGrant: {episode: input.episode, claim: input.claim},
            allowance: {used: 4, limit: 3, remaining: 0}, reasons: expect.arrayContaining(['Original incomplete worker needs readback',
                expect.stringMatching(/separately authorized/), expect.stringMatching(/exhausted/)]) } });
    expect(f.controls.boardReads).toBeGreaterThanOrEqual(2);
    expect(f.quota()).toEqual(quota);
    expect(journal(store)).toEqual(saved);
    const withoutObservation = structuredClone(f.job);
    delete withoutObservation.publishedTargets!.at(-1)!.observations;
    expect(withoutObservation).toEqual(original);
    expect(f.git(['rev-parse', 'HEAD']).trim()).toBe(input.retained);
    expect(f.git(['status', '--porcelain'])).toBe('');
    expect(selections(store)).toEqual([]);
    expect(await f.call()).toEqual(result);
    expect(journal(store)).toEqual(saved);

    const reopened = f.reopen();
    reopened.store.clock = f.clock;
    const newModel = vi.spyOn(reopened.engine.agents, 'run');
    f.setNow(failedAt + 2000);
    const inspect = () => f.call(input, reopened.store);
    expect(await inspect()).toMatchObject({ observation: result.observation, assessment: {evidence: 'verified', assessedAt: f.clock.now().toISOString()} });
    f.controls.ownerAdded = true;
    expect(await inspect()).toMatchObject({ observation: result.observation, assessment: {evidence: 'unverified',
        reasons: expect.arrayContaining([expect.stringMatching(/ownership/)])} });
    f.controls.refuse = true;
    const callsBefore = f.calls.length, quotaBeforeRefusal = f.quota();
    expect(await inspect()).toMatchObject({ observation: result.observation, assessment: {status: 'held', evidence: 'unverified',
        assessedAt: f.clock.now().toISOString(), allowance: result.assessment.allowance} });
    expect(f.calls.length).toBeGreaterThan(callsBefore);
    expect(f.quota()).toEqual(quotaBeforeRefusal);
    expect(journal(reopened.store)).toEqual(saved);
    expect(reopened.delivery.jobs[0].publishedTargets!.at(-1)!.observations).toEqual([result.observation]);
    expect(selections(reopened.store)).toEqual([]);
    expect(writes()).toEqual(mutations);
    expect(model).not.toHaveBeenCalled();
    expect(newModel).not.toHaveBeenCalled();
});

test('a failed local save rolls back the append and never reports a newly persisted observation', async () => {
    const f = await advanceFixture();
    vi.spyOn(f.store, 'save').mockImplementationOnce(() => { throw new Error('Simulated persistence failure'); });
    expect(await f.call()).toMatchObject({ observation: null, assessment: { evidence: 'unverified', reasons: expect.arrayContaining(['Simulated persistence failure']) } });
    expect(f.episode.observations).toBeUndefined();
    const {store, delivery} = f.reopen();
    store.clock = f.clock;
    expect(delivery.jobs[0].publishedTargets!.at(-1)!.observations).toBeUndefined();
    expect((await f.call(f.input, store)).observation.id).toMatch(/^[a-f0-9]{64}$/);
});

test('history advances only from its last observed tip, including competing requests with the same predecessor', async () => {
    const f = await advanceFixture();
    const first = await f.call(), B = first.observation, A = f.input.admittedTarget;
    const next = {...f.input, previous: B.id};
    expect((await f.call(next)).observation).toEqual(B);
    expect(f.episode.observations).toHaveLength(1);
    const C = f.advance('successor-C.md');
    f.git(['checkout', '-q', '-b', 'sibling', A]);
    const sibling = f.commit({'sibling.md': 'side'}, 'docs: sibling to B');
    f.git(['checkout', '-q', f.job.branch]);
    f.controls.target = f.controls.base = sibling;
    expect(await f.call({...next, target: sibling})).toMatchObject({observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/strict descendant/)])}});
    expect(f.controls.compareBase).toBe(B.input.target);
    expect(f.episode.observations).toHaveLength(1);
    const D = f.advance('successor-D.md'), other = f.reader();
    f.controls.target = f.controls.base = C;
    other.controls.target = other.controls.base = D;
    const results = await Promise.all([f.call({...next, target: C}), other.call({...next, target: D})]);
    expect(results.filter(r => r.observation)).toHaveLength(1);
    const observations = f.episode.observations!;
    expect(observations).toHaveLength(2);
    expect(observations[1]).toMatchObject({ input: {previous: B.id, retained: f.head}, ancestry: {from: B.input.target} });
    expect(results.every(r => r.assessment.allowance.used === 4)).toBe(true);
});

test('the original receipt binds the first retained SHA as well as later observations', async () => {
    const f = await advanceFixture();
    f.git(['commit', '--amend', '-q', '-m', 'a replacement merge']);
    const different = f.git(['rev-parse', 'HEAD']).trim(), original = f.head;
    expect(f.git(['show', '-s', '--format=%T %P', different])).toBe(f.git(['show', '-s', '--format=%T %P', original]));
    expect(await f.call({...f.input, retained: different})).toMatchObject({observation: null,
        assessment: {reasons: expect.arrayContaining([expect.stringMatching(/original retained head/)])}});
    expect(f.episode.observations).toBeUndefined();
    f.git(['reset','--hard',original]);
    const {observation} = await f.call();
    const C = f.advance('successor.md');
    f.git(['reset','--hard',different]);
    f.controls.target = f.controls.base = C;
    expect(await f.call({...f.input, previous: observation.id, target: C, retained: different})).toMatchObject({
        observation: null, assessment: {reasons: expect.arrayContaining([expect.stringMatching(/original retained head/)])}
    });
    expect(f.episode.observations).toEqual([observation]);
});

test('a successor arriving during replay and a later provider rewind cannot reverify historical B', async () => {
    const f = await advanceFixture(), B = (await f.call()).observation;
    const C = f.advance('later.md'), next = f.reader();
    next.controls.base = next.controls.target = C;
    f.controls.onCompare = async () => {
        const successor = await next.call({...f.input, previous: B.id, target: C});
        expect(successor.assessment.evidence).toBe('verified');
    };
    const held = {observation: B, assessment: { evidence: 'unverified', allowance: {used: 4}, reasons: expect.arrayContaining([expect.stringMatching(/later saved observation/)]) }};
    expect(await f.call()).toMatchObject(held);
    f.controls.onCompare = () => {};
    expect(await f.call()).toMatchObject(held);
    expect(f.episode.observations?.map(o => o.input.target)).toEqual([f.input.target, C]);
});
