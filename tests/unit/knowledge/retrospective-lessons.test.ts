import { expect, test } from 'vitest';
import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import { retrospectiveLessons } from '../../../server/knowledge/retrospective-lessons';
import { jobSubject } from '../../../server/knowledge/retrospective-subject';
import { retrospectiveFacts, PACKET_LIMIT } from '../../../server/knowledge/retrospective-facts';
import { appendLearningFacts } from '../../../server/knowledge/learning-facts';
import { job, knowledgeStore, learningLesson, opportunity, result } from './knowledge-fixture';

test('reserve the checked lesson only at its exact worker stage, before grouping', () => {
    const { store, close } = knowledgeStore();
    try {
        const state = store.state.knowledge!;
        const ordinary = learningLesson('ordinary', { stages: ['implement'] });
        const project = checkedProjectKey(store.project);
        state.lessons = [ordinary, { ...ordinary, checkedStage: 'github-implement', checkedProject: project, id: 'checked', updatedAt: '2026-11-01' }];
        const one = (stage: string) => retrospectiveLessons(state, 'github', [stage], 1, project).activeLessons;
        expect(one('publish')).toMatchObject([{ id: 'ordinary' }]);
        expect(one('github-publish')).toMatchObject([{ id: 'ordinary' }]);
        expect(one('implement')).toMatchObject([{ id: 'checked', checkedStage: 'github-implement' }]);
    } finally { close(); }
});

test('a mixed-stage retrospective reserves guidance applicable at a stage without an exception', () => {
    const { store, close } = knowledgeStore();
    try {
        const state = store.state.knowledge!, project = checkedProjectKey(store.project);
        const implement = learningLesson('implement', { stages: ['implement'], updatedAt: '2026-11-01' });
        state.lessons = [implement, learningLesson('review', { stages: ['review'] })];
        state.stageExceptions = [{ id: implement.id, revision: implement.revision, stage: 'github-implement', project }];
        const one = (...stages: string[]) => retrospectiveLessons(state, 'github', stages, 1, project).activeLessons;
        expect(one('implement', 'review')).toMatchObject([{ id: 'review' }]);
        expect(one('publish')).toMatchObject([{ id: 'implement' }]);
    } finally { close(); }
});

test('Harper retains project guidance and hypotheses ahead of a full shared list, through both packet trims', () => {
    const { store, close } = knowledgeStore();
    try {
        const state = store.state.knowledge!;
        state.lessons = [
            learningLesson('project'), learningLesson('idea', { tier: 'hypothesis' }),
            learningLesson('unrelated', { tier: 'hypothesis', stages: ['maintenance'], updatedAt: '2026-11-11' }),
        ];
        state.officeLessons = Array.from({ length: 30 }, (_, i) => learningLesson('shared' + i, {
            statement: 'Distinct shared advice ' + i + 'x'.repeat(1300), scope: 'office',
        }));
        state.officeLessons.push(learningLesson('unrelated-shared', { scope: 'office', stages: ['maintenance'] }));
        const selected = retrospectiveLessons(state, 'github', ['github-review'], 20);
        expect(selected.activeLessons).toHaveLength(20);
        expect(selected.omitted).toBe(14);
        expect(selected.activeLessons.map(entry => entry.id)).not.toContain('unrelated');
        const source = job(), pending = {
            id: 'batch', jobId: source.id, key: source.key, trigger: 'learning' as const, event: { stage: 'closeout', steps: 0, reason: '', head: '' },
            createdAt: '', attempts: 0, nextAt: '', lastError: '', opportunities: Array.from({ length: 8 }, (_, i) => opportunity('event' + i, {
                stage: 'github-review', evidence: [{ kind: 'learning', ref: 'proof' + i, url: '', detail: 'x'.repeat(1500) }],
            })),
        };
        const raw = retrospectiveFacts(store, jobSubject(store, source), pending);
        const packet = appendLearningFacts(raw, pending);
        expect(packet.activeLessons.length).toBeLessThan(raw.activeLessons.length);
        for (const item of [raw, packet]) {
            expect(JSON.stringify(item).length).toBeLessThanOrEqual(PACKET_LIMIT);
            expect(item.activeLessons.map(entry => entry.id)).toEqual(expect.arrayContaining(['project', 'idea']));
            expect(item.activeLessons.some(entry => entry.scope === 'office')).toBe(true);
            expect(item.omitted.activeLessons + item.activeLessons.length).toBe(34);
        }
    } finally { close(); }
});

test('unrelated local advice yields to every review step and catalog reference', () => {
    const { store, close } = knowledgeStore();
    try {
        const state = store.state.knowledge!;
        state.lessons = [];
        const subject = jobSubject(store, job({
            stage: 'review',
            steps: Array.from({ length: 11 }, () => ({
                stage: 'review',
                result: result('review', { summary: 's'.repeat(1300) }),
            })),
        }));
        const pending = {
            id: 'review', trigger: 'completed' as const,
            event: { stage: 'review', steps: subject.steps.length, reason: '', head: '' },
        };
        const initial = retrospectiveFacts(store, subject, pending);
        const omitted = { activeLessons: 1 };
        subject.steps[0].result.blocker = 'b'.repeat(PACKET_LIMIT - JSON.stringify({ ...initial, omitted }).length);
        const baseline = retrospectiveFacts(store, subject, pending);
        expect(baseline.steps).toHaveLength(subject.steps.length);
        expect(JSON.stringify({ ...baseline, omitted })).toHaveLength(PACKET_LIMIT);

        state.lessons = [learningLesson('maintenance-only', { stages: ['maintenance'] })];
        const packet = retrospectiveFacts(store, subject, pending);
        expect(packet.steps).toEqual(baseline.steps);
        expect(packet.catalog).toEqual(baseline.catalog);
        expect(packet.activeLessons).toEqual([]);
        expect(packet.omitted.activeLessons).toBe(1);
        expect(JSON.stringify(packet).length).toBeLessThanOrEqual(PACKET_LIMIT);
    } finally { close(); }
});

test('distinct applicable groups fill the list before duplicates or unrelated Office entries', () => {
    const { store, close } = knowledgeStore();
    try {
        const state = store.state.knowledge!;
        state.lessons = [];
        state.officeLessons = [learningLesson('a', { scope: 'office' }), learningLesson('b', { scope: 'office', statement: 'Guidance a' }),
            learningLesson('c', { scope: 'office' }), learningLesson('d', { scope: 'office', stages: ['repair'] })];
        const selected = retrospectiveLessons(state, 'github', ['review'], 2);
        expect(selected.activeLessons.map(entry => entry.id).sort()).toEqual(['a', 'c']);
        expect(selected.omitted).toBe(2);
    } finally { close(); }
});
