import { expect, test, vi } from 'vitest';
import { previewReviews } from '../../../server/knowledge/review-eligibility';
import { captureLearning } from '../../../server/knowledge/learning-events';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { completedId, retiredId } from '../../../server/knowledge/retrospective-triggers';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { officeCapacity } from '../../../server/office/projects';
import { job, knowledgeStore } from './knowledge-fixture';

test('a stale scheduled claim checks accepted identities again before charging an attempt', async () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        captureLearning(store, { kind: 'investigation', id: 'it' }, '', 'it-investigation', 'one', { cause: 'timeout' }, 'Diagnosis');
        let calls = 0;
        const runner = (async () => { calls++; return { summary: 'irrelevant', lessons: [] }; }) as KnowledgeRunner;
        const [item] = scheduledRetrospectives(store, runner);
        expect(item.claimEligible!()).toBe(true);
        k.reviewedEvents = [...k.pending[0].review!.keys];
        expect(item.claimEligible!()).toBe(false);
        await runRetrospective(store, runner, item.work.id);
        expect(calls).toBe(0);
        expect(Object.values(k.learningAttempts || {})).toEqual([]);
        const before = structuredClone(k);
        expect(previewReviews(k)).toMatchObject([{ wait: 'Already reviewed' }]);
        expect(k).toEqual(before);
    } finally { close(); }
});

test('a per-producer rollback preserves historical due times and leaves other producers unchanged', () => {
    const { store, close } = knowledgeStore();
    try {
        vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job');
        captureLearning(store, { kind: 'job', id: 'one' }, '', 'review', 'stage', {}, 'Working');
        captureLearning(store, { kind: 'ticket', id: 'one' }, '', 'qa', 'stage', {}, 'Working');
        const k = store.state.knowledge!;
        expect(previewReviews(k)).toMatchObject([
            { format: 'historical', nextAt: '2026-11-06T15:30:00.000Z' },
            { format: 'material', wait: expect.stringContaining('Collecting') },
        ]);
    } finally { vi.unstubAllEnvs(); close(); }
});

test.each(['completed', 'cancelled'] as const)('a job becoming %s before claim spends one combined review', async status => {
    const { store, close } = knowledgeStore();
    try {
        const item = job(), k = store.state.knowledge!;
        store.state.coordination!.jobs!.push(item);
        captureLearning(store, { kind: 'job', id: item.id }, item.key, 'validate', 'one', { verified: true }, 'Verified');
        const runner = vi.fn(async () => ({ summary: 'Combined report', lessons: [] }));
        const run = runner as KnowledgeRunner;
        const [stale] = scheduledRetrospectives(store, run);
        expect(stale.claimEligible!()).toBe(true);

        item.status = status;
        expect(stale.claimEligible!()).toBe(false);
        const remaining = scheduledRetrospectives(store, run);
        const terminalId = status === 'completed' ? completedId(item) : retiredId(item);
        expect(remaining.filter(work => work.eligibility.state === 'runnable').map(work => work.work.id)).toEqual([terminalId]);

        if (status === 'completed') {
            await stale.execute();
        } else {
            const claim = store.claimWork(stale.work, 'fixture', 'retrospective', 'knowledge')!;
            const before = structuredClone(k.pending[0]);
            await stale.execute();
            expect(k.pending).toEqual([before]);
            expect(runner).not.toHaveBeenCalled();
            store.finishClaim(claim.id, 'completed');
            await new Scheduler(officeCapacity(), store.clock, 'knowledge').pump([{ store, items: remaining }]);
        }
        maintainLearning(store);
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.learningAttempts).toEqual({ '2026-11-06': 1 });
        expect(k.retrospectives).toMatchObject([{ trigger: status === 'completed' ? 'completed' : 'retired', eventIds: [k.learningConsumed![0], terminalId] }]);
        expect(previewReviews(k)).toEqual([]);
    } finally { close(); }
});

test.each([false, true])('routine progress preserves the historical deadline (completion before deadline: %s)', async completeEarly => {
    const { store, advance, close } = knowledgeStore();
    try {
        const item = job(), k = store.state.knowledge!, subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job');
        captureLearning(store, subject, item.key, 'implement', 'old', { outcome: 'passed' }, 'Historical result');
        const [{ id, nextAt }] = previewReviews(k);
        expect(nextAt).toBe('2026-11-06T15:30:00.000Z');

        vi.unstubAllEnvs();
        advance(10 * 60_000);
        captureLearning(store, subject, item.key, 'review', 'new', { outcome: 'passed' }, 'New result');
        expect(previewReviews(k)).toMatchObject([
            { id, format: 'historical', nextAt, references: 1 },
            { format: 'material', wait: expect.stringContaining('Collecting'), references: 1 },
        ]);
        const runner = vi.fn(async () => ({ summary: 'Reviewed evidence', lessons: [] }));
        const run = runner as KnowledgeRunner;
        const [historical, collecting] = scheduledRetrospectives(store, run);
        expect(historical.claimEligible?.()).toBe(false);
        expect(collecting.claimEligible?.()).toBe(false);
        if (!completeEarly) {
            advance(20 * 60_000);
            expect(scheduledRetrospectives(store, run).filter(work => work.eligibility.state === 'runnable').map(work => work.work.id)).toEqual([id]);
            expect(historical.claimEligible?.()).toBe(true);
            expect(collecting.claimEligible?.()).toBe(false);
            await historical.execute();
            expect(runner).toHaveBeenCalledTimes(1);
            expect(previewReviews(k)).toMatchObject([{ format: 'material', wait: expect.stringContaining('Collecting') }]);
            return;
        }
        item.status = 'completed';
        maintainLearning(store);
        expect(k.pending).toHaveLength(1);
        expect(k.pending[0].eventIds).toEqual(expect.arrayContaining([...k.learningConsumed!, completedId(item)]));
        await runRetrospective(store, run, k.pending[0].id);
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.retrospectives[0].eventIds).toHaveLength(3);
        expect(previewReviews(k)).toEqual([]);
    } finally { vi.unstubAllEnvs(); close(); }
});
