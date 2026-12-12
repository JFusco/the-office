import { expect, test, vi } from 'vitest';
import { deliveryMetrics } from '../../../server/knowledge/delivery-metrics';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { recordTrigger } from '../../../server/knowledge/record-trigger';
import { captureLearning } from '../../../server/knowledge/learning-events';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { acceptRetrospective } from '../../../server/knowledge/accept-retrospective';
import { retrospectiveFacts } from '../../../server/knowledge/retrospective-facts';
import { jobSubject } from '../../../server/knowledge/retrospective-subject';
import { unblockBrief } from '../../../server/knowledge/unblock-brief';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { job, knowledgeStore, result } from './knowledge-fixture';

const never = (async () => ({})) as KnowledgeRunner;
const event = { stage: 'review' as const, head: 'b'.repeat(40), steps: 1, reason: 'PR body invalid' };
const unblock = { known: 'The live PR body fails lint:pr.', decision: 'A metadata-only blocker is not a source repair.', next: 'Morgan republishes the validated body.' };

test('a park absorbed by an open learning batch still owes, asks for and saves an unblock brief', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, parked = job({ status: 'blocked', detail: 'PR body invalid' });
        store.state.coordination!.jobs!.push(parked);
        captureLearning(store, { kind: 'job', id: parked.id }, parked.key, 'review', '0', result('review'), 'Accepted review', 'work', true);
        const batch = k.pending.find(entry => entry.trigger === 'learning')!;
        recordTrigger(store, { id: `${parked.id}:parked:1`, jobId: parked.id, key: parked.key, trigger: 'parked', event });
        expect(k.pending).toHaveLength(1);
        expect(batch).toMatchObject({ trigger: 'learning', blockedBy: 'parked', nextAt: '' });
        expect(retrospectiveFacts(store, jobSubject(store, parked), batch).trigger.kind).toBe('parked');
        acceptRetrospective(store, batch, { catalog: { now: { kind: 'learning', ref: 'now', url: '', detail: 'Current run' } } }, { summary: 'Done', lessons: [], unblock }, 'claim');
        expect(unblockBrief(k, { kind: 'job', id: parked.id })).toContain(`Next: ${unblock.next}`);
    } finally { close(); }
});

test('blocked work runs before routine learning and is not held by the daily limit', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, routine = job({ status: 'completed' }), parked = job({ status: 'blocked' });
        store.state.coordination!.jobs!.push(routine, parked);
        recordTrigger(store, { id: `${routine.id}:completed`, jobId: routine.id, key: routine.key, trigger: 'completed', at: '2026-11-06T10:00:00Z', event });
        recordTrigger(store, { id: `${parked.id}:parked:1`, jobId: parked.id, key: parked.key, trigger: 'parked', at: '2026-11-06T14:00:00Z', event });
        k.learningAttempts = { '2026-11-06': 8 };
        const items = scheduledRetrospectives(store, never), find = (id: string) => items.find(item => item.work.id.startsWith(id))!;
        expect(find(routine.id)).toMatchObject({ rank: 3, eligibility: { state: 'waiting', reason: 'Daily learning attempt limit reached' } });
        expect(find(routine.id).claimEligible!()).toBe(false);
        expect(find(parked.id)).toMatchObject({ rank: 2, eligibility: { state: 'runnable' } });
        expect(find(parked.id).claimEligible!()).toBe(true);
    } finally { close(); }
});

test('a blocked retrospective runs at the daily limit, saves its brief and is not counted', async () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, parked = job({ status: 'blocked' });
        store.state.coordination!.jobs!.push(parked);
        recordTrigger(store, { id: `${parked.id}:parked:1`, jobId: parked.id, key: parked.key, trigger: 'parked', event });
        k.learningAttempts = { '2026-11-06': 8 };
        let calls = 0;
        const run = (async () => { calls++; return { summary: 'Blocked on the PR body.', lessons: [], unblock }; }) as KnowledgeRunner;
        await runRetrospective(store, run, `${parked.id}:parked:1`);
        expect(calls).toBe(1);
        expect(unblockBrief(store.state.knowledge!, { kind: 'job', id: parked.id })).toContain(`Next: ${unblock.next}`);
        expect(store.state.knowledge!.learningAttempts!['2026-11-06']).toBe(8);
    } finally { close(); }
});

test.each([true, false])('a published stop and matching accepted blocker keep one actionable brief in either order, direct first %s', async directFirst => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, parked = job({ status: 'blocked', stage: 'review' });
        store.state.coordination!.jobs!.push(parked);
        const direct = () => recordTrigger(store, { id: parked.id + ':parked:1', jobId: parked.id, key: parked.key, trigger: 'parked', event });
        const observe = (identity: string) => captureLearning(store, { kind: 'job', id: parked.id }, parked.key, 'review', identity,
            result('review', { outcome: 'blocked', commit: event.head, blocker: 'New wording ' + identity }), 'Rejected');
        if (directFirst) direct();
        observe('one');
        if (!directFirst) direct();
        expect(k.pending).toHaveLength(1);
        const [batch] = k.pending;
        expect(batch.review?.keys).toHaveLength(1);
        let calls = 0;
        const runner = (async () => { calls++; return { summary: 'Reviewed.', lessons: [], unblock }; }) as KnowledgeRunner;
        await runRetrospective(store, runner, batch.id);
        expect(calls).toBe(1);
        expect(deliveryMetrics(store, new Date('2026-11-01'), new Date('2026-11-08'))).toMatchObject({ parked: 1, retrospectives: 1 });
        const brief = structuredClone(k.unblockBriefs);
        observe('two');
        expect(k.pending).toHaveLength(0);
        expect(unblockBrief(k, { kind: 'job', id: parked.id })).toContain(unblock.next);

        const later = k.learningConsumed!.at(-1);
        parked.status = 'completed';
        maintainLearning(store);
        expect(k.pending).toHaveLength(1);
        expect(k.pending[0].eventIds).toContain(later);
        await runRetrospective(store, runner, k.pending[0].id);
        expect(calls).toBe(2);
        expect(k.retrospectives[1]).toMatchObject({ trigger: 'completed', eventIds: expect.arrayContaining([later]) });
        expect(k.unblockBriefs).toEqual(brief);
    } finally { close(); }
});

test('a published park matches a reviewed structured blocker after reload, and changed facts get a fresh brief', async () => {
    const { store, close } = knowledgeStore();
    try {
        const parked = job({ status: 'blocked', stage: 'review' });
        store.state.coordination!.jobs!.push(parked);
        const subject = { kind: 'job' as const, id: parked.id };
        const observe = (id: string, cause: string, decision: string) =>
            captureLearning(store, subject, parked.key, 'review', id,
                { outcome: 'blocked', commit: event.head, cause, decision, blocker: 'Read ' + id }, 'Rejected');
        let calls = 0;
        const runner = (async () => ({
            summary: 'Reviewed stop.', lessons: [], unblock: { ...unblock, next: 'Owner action ' + ++calls },
        })) as KnowledgeRunner;
        observe('first', 'missing-source', 'find owner');
        await runRetrospective(store, runner, store.state.knowledge!.pending[0].id);

        const k = store.state.knowledge = structuredClone(store.state.knowledge!);
        const parkId = parked.id + ':parked:1';
        recordTrigger(store, { id: parkId, jobId: parked.id, key: parked.key, trigger: 'parked', event });
        await runRetrospective(store, runner, parkId);
        expect(calls).toBe(1);
        expect(k.pending).toEqual([]);
        expect(k.consumed).toContain(parkId);

        observe('new-cause', 'permissions', 'find owner');
        await runRetrospective(store, runner, k.pending[0].id);
        expect(calls).toBe(2);
        const previousKeys = k.retrospectives.at(-1)!.review!.keys;
        observe('new-decision', 'permissions', 'ask owner to grant access');
        expect(k.pending[0].review!.keys).not.toEqual(previousKeys);
        await runRetrospective(store, runner, k.pending[0].id);
        observe('rephrased', 'permissions', 'ask owner to grant access');
        expect(k.pending).toEqual([]);
        expect(calls).toBe(3);
        expect(unblockBrief(k, subject)).toContain('Owner action 3');
    } finally { close(); }
});

test.each(['writable', 'claimed', 'progress first'] as const)('a historical park keeps one brief per stop after switching formats (%s)', async mode => {
    const { store, close } = knowledgeStore();
    try {
        const parked = job({ status: 'blocked', stage: 'review' }), id = parked.id + ':parked:1';
        const subject = { kind: 'job' as const, id: parked.id };
        store.state.coordination!.jobs!.push(parked);
        vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job');
        recordTrigger(store, { id, jobId: parked.id, key: parked.key, trigger: 'parked', event });
        const k = store.state.knowledge = structuredClone(store.state.knowledge!);
        expect(k.pending).toMatchObject([{ id, trigger: 'parked' }]);
        expect(k.pending[0].review).toBeUndefined();
        const claim = mode === 'claimed'
            ? store.claimWork({ projectId: store.project.id, kind: 'retrospective', id }, 'fixture', 'retrospective', 'knowledge') : undefined;
        if (mode === 'claimed') expect(claim).toBeTruthy();
        const original = structuredClone(k.pending[0]);
        vi.unstubAllEnvs();

        const stop = (observation: string, cause?: string) => captureLearning(store, subject, parked.key, 'review',
            observation, { outcome: 'blocked', commit: event.head, blocker: 'Read ' + observation, cause }, 'Blocked');
        const progress = () => captureLearning(store, subject, parked.key, 'implement', 'new-work',
            { outcome: 'passed', commit: event.head }, 'Accepted implementation');
        if (mode === 'progress first') progress();
        stop('first');
        const acceptedRef = k.learningConsumed!.at(-1)!;
        if (claim) {
            expect(k.pending).toEqual([original]);
            expect(k.deferredObservations?.['job:' + parked.id]).toEqual([acceptedRef]);
            store.finishClaim(claim.id, 'interrupted');
        }
        const runner = vi.fn(async () => ({ summary: 'Reviewed stop.', lessons: [], unblock }));
        const run = runner as KnowledgeRunner;
        const drain = async () => {
            for (const slot of scheduledRetrospectives(store, run)) {
                if (slot.claimEligible?.()) await slot.execute();
            }
        };
        if (mode === 'progress first') {
            expect(k.pending).toHaveLength(2);
            await drain();
            expect(runner).toHaveBeenCalledTimes(2);
            expect(k.retrospectives.map(report => report.eventIds)).toEqual([[id], k.learningConsumed]);
            return;
        }
        const readbackId = parked.id + ':parked:2';
        recordTrigger(store, { id: readbackId, jobId: parked.id, key: parked.key, trigger: 'parked', event: { ...event, steps: 2 } });
        expect(k.pending.map(batch => batch.id)).toEqual([id]);
        expect(k.consumed).not.toContain(readbackId);
        await drain();
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.retrospectives).toMatchObject([{ id, eventIds: claim ? [id, readbackId] : [id, acceptedRef, readbackId] }]);
        expect(k.consumed).toContain(readbackId);
        expect(Object.keys(k.unblockBriefs || {})).toEqual(['job:' + parked.id]);
        expect(unblockBrief(k, subject)).toContain(unblock.next);
        stop('same');
        await drain();
        expect(runner).toHaveBeenCalledTimes(1);
        stop('changed', 'permissions');
        await drain();
        expect(runner).toHaveBeenCalledTimes(2);
        if (claim) expect(k.retrospectives[1].eventIds).toContain(acceptedRef);
        progress();
        stop('after-progress');
        await drain();
        expect(runner).toHaveBeenCalledTimes(3);
    } finally { vi.unstubAllEnvs(); close(); }
});

test('a blocker passes an unclaimed routine retry at the daily limit', async () => {
    const { store, close } = knowledgeStore();
    try {
        const item = job(), k = store.state.knowledge!, subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        captureLearning(store, subject, item.key, 'validate', 'verified', { verified: true }, 'Verified');
        const routine = k.pending[0];
        k.learningAttempts = { '2026-11-06': 7 };
        const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: routine.id }, 'fixture', 'retrospective', 'knowledge')!;
        const fail = (async () => { throw new Error('Routine review interrupted'); }) as KnowledgeRunner;
        await runRetrospective(store, fail, routine.id);
        expect(routine).toMatchObject({ attempts: 1, frozen: true, packetDigest: expect.any(String) });
        expect(Date.parse(routine.nextAt)).toBeGreaterThan(store.clock.now().getTime());

        const retry = structuredClone(routine), parkId = item.id + ':parked:1';
        item.status = 'blocked';
        recordTrigger(store, { id: parkId, jobId: item.id, key: item.key, trigger: 'parked', event });
        let calls = 0;
        const runner = (async () => { calls++; return { summary: 'Blocked.', lessons: [], unblock }; }) as KnowledgeRunner;
        const blocker = () => scheduledRetrospectives(store, runner).find(work => work.work.id === parkId)!;
        expect(blocker().claimEligible!()).toBe(false);
        await blocker().execute();
        expect(calls).toBe(0);
        store.finishClaim(claim.id, 'completed');

        expect(blocker().claimEligible!()).toBe(true);
        await blocker().execute();
        expect(calls).toBe(1);
        expect(unblockBrief(k, subject)).toContain(unblock.next);
        expect(k.learningAttempts).toEqual({ '2026-11-06': 8 });
        expect(k.pending).toEqual([retry]);
    } finally { close(); }
});
