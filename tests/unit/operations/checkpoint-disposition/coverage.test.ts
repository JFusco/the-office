import { afterEach, expect, test } from 'vitest';
import { groupCandidates } from '../../../../server/incidents/candidates';
import { frozenKey, planSync } from '../../../../server/incidents/plan-sync';
import { stoppedRecord } from '../../../../server/incidents/sources/stopped-record';
import { stoppedCoverage } from '../../../../server/incidents/stopped-coverage';
import { applyCheckpointDisposition } from '../../../../server/operations/checkpoint-disposition/operation';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import { subjectKey } from '../../../../src/contracts/incidents';
import { candidate } from '../../incidents/incident-fixture';
import { dispositionFixture, episode } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

test.each(['paused', 'draining'] as const)('a compatible disposition removes just its two subjects from %s and frozen coverage', async state => {
    const f = fixture();
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    const request = f.requests()[0], receipt = f.checkpoint().disposition;
    request.status = 'interrupted';
    const projectId = f.project.id;
    const checkpoint = { projectId, kind: 'checkpoint' as const, id: f.checkpoint().id };
    const reconciliation = { projectId, kind: 'reconciliation' as const, id: request.id };
    const unrelatedFrozen = { projectId, kind: 'delivery' as const, id: 'unrelated-frozen' };
    const open = planSync([], groupCandidates([checkpoint, reconciliation, unrelatedFrozen].map(work => candidate(work))), new Date(episode.endedAt)).incidents;
    expect(open.flatMap(incident => incident.subjects)).toHaveLength(3);
    const frozen = new Set([frozenKey(projectId, 'stopped-work')]);
    const inspect = (progression = [...f.items(), ...f.items('delivery')]) =>
        [...stoppedCoverage({ projectId, state: f.store.state, progression }, null, open, frozen)].sort();
    const assertStanding = (state: 'terminal' | 'blocked', standing: 'ignored' | 'stopped') => {
        const items = [...f.items(), ...f.items('delivery')];
        for (const work of [checkpoint, reconciliation]) {
            const item = items.find(row => subjectKey(row.work) === subjectKey(work))!;
            expect(item.eligibility.state).toBe(state);
            expect(stoppedRecord(f.store.state, work, item.stage)?.standing).toBe(standing);
        }
    };
    const committed = await f.post();
    expect(committed?.status).toBe(200);
    expect((await committed!.json()).receipt).toEqual(receipt);
    assertStanding('terminal', 'ignored');
    expect(inspect([])).toEqual([subjectKey(unrelatedFrozen)]);

    const savedAlert = structuredClone(f.action());
    f.requests().push({ ...request, action: 'check-it' });
    await expect(f.post()).rejects.toThrow('does not match');
    assertStanding('blocked', 'stopped');
    expect(inspect([])).toEqual([checkpoint, reconciliation, unrelatedFrozen].map(subjectKey).sort());
    expect(f.action()).toEqual(savedAlert);
    f.requests().pop();
    f.reopen();

    const unrelatedCheckpoint = { ...checkpoint, id: 'unrelated-checkpoint' };
    const unrelatedRequest = { ...reconciliation, id: 'unrelated-reconciliation' };
    f.store.state.coordination!.checkpoints.push({
        ...f.checkpoint(), id: unrelatedCheckpoint.id, disposition: undefined, detail: 'Independent stopped checkpoint.',
    });
    f.requests().push({ ...f.requests()[0], id: unrelatedRequest.id, status: 'interrupted', action: 'check-it' });
    f.store.state[state] = true;
    const unrelated = [unrelatedCheckpoint, unrelatedRequest, unrelatedFrozen].map(subjectKey);
    expect(inspect()).toEqual([...unrelated].sort());
    f.requests().push({ ...f.requests()[0], action: 'check-it' });
    expect(inspect()).toEqual([...unrelated, subjectKey(checkpoint), subjectKey(reconciliation)].sort());
});

test.each(['missing', 'malformed', 'unrelated action', 'changed canonical intent'] as const)(
    'a %s receipt request loses standing while its exact resolved action remains saved',
    async invalid => {
        const f = fixture();
        expect((await f.post())?.status).toBe(202);
        await f.pump();
        const request = f.requests()[0], savedAlert = structuredClone(f.action()), receipt = structuredClone(f.checkpoint().disposition);
        const attempted = structuredClone(request);
        if (invalid === 'missing') f.requests().splice(0, 1);
        if (invalid === 'malformed') delete request.checkpointDisposition;
        if (invalid === 'unrelated action') request.action = 'check-it';
        if (invalid === 'changed canonical intent') {
            request.checkpointDisposition!.intent.caseId = 'other-case';
            request.head = canonicalDigest(request.checkpointDisposition!.intent);
        }
        await expect(f.post()).rejects.toThrow('does not match');
        expect(f.action()).toEqual(savedAlert);
        expect(() => applyCheckpointDisposition(f.store, attempted)).toThrow('missing or ambiguous');
        expect(f.checkpoint().disposition).toEqual(receipt);
        f.store.emit('operation-finished', 'Persist the projection after disposition standing was lost.');
        expect(f.action().status).toBe('open');
        f.reopen();
        expect(f.action().status).toBe('open');
        expect(f.checkpoint().disposition).toEqual(receipt);
    },
);
