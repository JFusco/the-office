import { test, expect, vi } from 'vitest';
import { mkdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { freezeLearningPacket } from '../../../server/knowledge/learning-packet';
import { captureLearning, recordLearningOpportunity } from '../../../server/knowledge/learning-events';
import { retrospectiveFacts } from '../../../server/knowledge/retrospective-facts';
import { jobSubject } from '../../../server/knowledge/retrospective-subject';
import { configureKnowledge } from '../../../server/knowledge/lesson-commands';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { recordParked, recordTrigger } from '../../../server/knowledge/record-trigger';
import { previewReviews } from '../../../server/knowledge/review-eligibility';
import { runRetrospective, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { job, knowledgeStore, opportunity, result } from './knowledge-fixture';
test('retry reuses its original packet; changed or missing proof cannot be replaced with current source', () => {
    const f = knowledgeStore();
    try {
        recordLearningOpportunity(f.store, opportunity()); const pending = f.store.state.knowledge!.pending[0];
        const folder = `${f.store.dataRoot}/frozen`; mkdirSync(folder);
        const original = freezeLearningPacket(f.store, pending, folder, () => retrospectiveFacts(f.store, jobSubject(f.store, job()), pending));
        expect(freezeLearningPacket(f.store, pending, folder, () => { throw Error('must not rebuild'); })).toEqual(original);
        writeFileSync(`${folder}/facts.json`, '{}'); expect(() => freezeLearningPacket(f.store, pending, folder, () => original)).toThrow('changed');
        unlinkSync(`${folder}/facts.json`); expect(() => freezeLearningPacket(f.store, pending, folder, () => original)).toThrow('unavailable');
    } finally { f.close(); }
});

test('late evidence cannot edit a claimed input and merges in one successor', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        recordLearningOpportunity(store, opportunity('one'));
        const before = structuredClone(k.pending[0]);
        const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: before.id }, 'fixture', 'retrospective', 'knowledge');
        expect(claim).toBeTruthy();
        recordLearningOpportunity(store, opportunity('two'));
        recordLearningOpportunity(store, opportunity('three'));
        expect(k.pending).toHaveLength(2);
        expect(k.pending[0]).toEqual(before);
        expect(k.pending[1].eventIds).toEqual(['two', 'three']);
    } finally { close(); }
});

test.each(['claim', 'binding'])('legacy learning and trigger producers preserve an input held by a %s', held => {
    const { store, close } = knowledgeStore();
    try {
        vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job');
        const k = store.state.knowledge!, item = job(), subject = { kind: 'job' as const, id: item.id };
        recordLearningOpportunity(store, opportunity('first', { subject, phaseBoundary: false }));
        const first = k.pending[0];
        if (held === 'claim') expect(store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: first.id }, 'fixture', 'retrospective', 'knowledge')).toBeTruthy();
        else first.packetDigest = 'fixture-packet';
        const before = JSON.stringify(first);
        recordLearningOpportunity(store, opportunity('second', { subject, phaseBoundary: false }));
        expect(k.pending[1].nextAt).toBe('2026-11-06T15:30:00.000Z');
        recordTrigger(store, { id: item.id + ':parked:1', jobId: item.id, key: item.key, trigger: 'parked', event: { stage: 'review', head: item.head, steps: 1, reason: 'Owner needed' } });
        expect(JSON.stringify(k.pending[0])).toBe(before);
        expect(k.pending[1]).toMatchObject({ eventIds: ['second', item.id + ':parked:1'], nextAt: '', blockedBy: 'parked' });
    } finally { vi.unstubAllEnvs(); close(); }
});

test('routine evidence before freeze, during the terminal runner and after acceptance stays attributable', async () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, item = job({ status: 'completed' }), subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        maintainLearning(store);
        const terminal = k.pending[0];
        const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: terminal.id }, 'fixture', 'retrospective', 'knowledge')!;
        const observe = (id: string) => recordLearningOpportunity(store, opportunity(id, { subject, phaseBoundary: false }));
        const before = structuredClone(terminal);
        observe('before-freeze');
        expect(k.pending).toEqual([before]);

        const runner = vi.fn(async (prompt: string) => {
            expect(prompt).not.toContain('before-freeze');
            const frozen = structuredClone(k.pending[0]);
            observe('while-running');
            expect(k.pending).toEqual([frozen]);
            return { summary: 'Terminal report', lessons: [] };
        });
        await runRetrospective(store, runner as KnowledgeRunner, terminal.id);
        store.finishClaim(claim.id, 'completed');
        observe('after-acceptance');
        maintainLearning(store);
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.retrospectives[0].eventIds).toEqual(before.eventIds);
        expect(k.deferredObservations?.['job:' + item.id]).toEqual(['before-freeze', 'while-running', 'after-acceptance']);
        expect(previewReviews(k)).toEqual([]);
    } finally { close(); }
});

test('repeat observations and a direct alias leave a claimed blocker intact', async () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, item = job({ status: 'blocked', stage: 'review', parked: { stage: 'review', reason: 'Decision needed', at: '', published: true } });
        store.state.coordination!.jobs!.push(item);
        const subject = { kind: 'job' as const, id: item.id };
        const observe = (id: string) => captureLearning(store, subject, item.key, 'review', id,
            { outcome: 'blocked', cause: 'missing-owner', commit: item.head, blocker: id }, 'Accepted blocker');
        observe('first');
        const first = k.pending[0];
        const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: first.id }, 'fixture', 'retrospective', 'knowledge')!;
        const before = structuredClone(first);
        observe('claimed-repeat');
        recordParked(store, item, 'Decision needed');
        const parkId = item.id + ':parked:0';
        configureKnowledge(store, { enabled: false });
        configureKnowledge(store, { enabled: true });
        expect(k.consumed).not.toContain(parkId);
        expect(k.pending).toEqual([before]);

        const runner = vi.fn(async () => {
            const frozen = structuredClone(k.pending[0]);
            observe('frozen-repeat');
            expect(k.pending).toEqual([frozen]);
            return { summary: 'Reviewed.', lessons: [] };
        });
        await runRetrospective(store, runner as KnowledgeRunner, first.id);
        store.finishClaim(claim.id, 'completed');
        expect(k.consumed).toContain(parkId);
        expect(k.retrospectives[0].review?.triggerIds).toContain(parkId);
        expect(k.pending).toEqual([]);
        item.status = 'completed';
        maintainLearning(store);
        expect(k.pending[0].eventIds).toEqual(expect.arrayContaining(k.learningConsumed!.slice(1)));
        await runRetrospective(store, runner.mockResolvedValue({ summary: 'Completed.', lessons: [] }) as KnowledgeRunner, k.pending[0].id);
        expect(runner).toHaveBeenCalledTimes(2);
        expect(k.pending).toEqual([]);
    } finally { close(); }
});

test('replaying a held park alias after accepted progress leaves the next collection waiting', async () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!, item = job({ status: 'blocked', stage: 'review' });
        const subject = { kind: 'job' as const, id: item.id };
        store.state.coordination!.jobs!.push(item);
        captureLearning(store, subject, item.key, 'review', 'blocked', { outcome: 'blocked', commit: item.head }, 'Owner needed');
        const [first] = k.pending;
        const claim = store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: first.id }, 'fixture', 'retrospective', 'knowledge')!;
        recordParked(store, item, 'Owner needed');
        const parkId = item.id + ':parked:0';
        expect(Object.values(k.reviewAliases ?? {}).flat()).toContain(parkId);

        captureLearning(store, subject, item.key, 'review', 'resumed', { outcome: 'passed', commit: item.head }, 'Owner answered');
        const successor = structuredClone(k.pending[1]);
        recordParked(store, item, 'Owner needed');
        const runner = vi.fn(async () => ({ summary: 'Reviewed the first stop', lessons: [] }));
        await runRetrospective(store, runner as KnowledgeRunner, first.id);
        store.finishClaim(claim.id, 'completed');
        expect(runner).toHaveBeenCalledTimes(1);
        expect(k.retrospectives[0].review?.triggerIds).toContain(parkId);
        expect(k.pending).toEqual([successor]);
        expect(previewReviews(k)[0].wait).toMatch(/Collecting/);
        expect(k.learningAttempts).toEqual({});

        item.steps.push({ stage: 'review', result: result('review') });
        const nextPark = item.id + ':parked:1';
        recordParked(store, item, 'Owner needed again');
        expect(k.pending).toMatchObject([{ blockedBy: 'parked', review: { triggerIds: [nextPark] } }]);
        await runRetrospective(store, runner as KnowledgeRunner, successor.id);
        expect(runner).toHaveBeenCalledTimes(2);
        expect(k.pending).toEqual([]);
    } finally { close(); }
});
