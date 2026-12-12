import { expect, test } from 'vitest';
import { curateLesson } from '../../../server/knowledge/curate-lesson';
import { knowledgeSnapshot } from '../../../server/knowledge/knowledge-snapshot';
import { reactivateLesson, retireLesson } from '../../../server/knowledge/lesson-commands';
import { retainLesson } from '../../../server/knowledge/lesson-history';
import { knowledgeStore, learningLesson } from './knowledge-fixture';

test('unverified rewrites cannot remove approved advice or inherit its tier', () => {
    const f = knowledgeStore();
    try {
        const knowledge = f.store.state.knowledge!;
        const approved = learningLesson('prior');
        knowledge.lessons = [approved, learningLesson('receipt', { statement: 'Keep the receipt' })];
        const before = structuredClone(knowledge.lessons);
        expect(curateLesson(knowledge, learningLesson('x', { statement: 'Keep  the   receipt' }), 'update',
            'receipt', new Set(), 'now')).toBe('skipped');
        expect(knowledge.lessons).toEqual(before);
        for (const action of ['update', 'supersede'] as const) {
            expect(curateLesson(knowledge, learningLesson(action), action, approved.id, new Set(), 'now')).toBe('added');
            expect(knowledge.lessons.at(-1)?.tier).toBe('hypothesis');
        }
        expect(approved).toEqual(learningLesson('prior'));
    } finally { f.close(); }
});

test('immutable historical revisions survive retirement and reactivation and stay out of public snapshots', () => {
    const f = knowledgeStore();
    try {
        const knowledge = f.store.state.knowledge!;
        const prior = learningLesson('prior', { evidence: [{ kind: 'step', ref: 'private', url: '', detail: 'original' }] });
        knowledge.lessons = [prior];
        retainLesson(knowledge, prior);
        retireLesson(f.store, prior.id);
        reactivateLesson(f.store, prior.id);
        prior.evidence[0].detail = 'replacement';
        expect(knowledge.lessonHistory?.map(row => row.revision)).toEqual([1, 2]);
        expect(knowledge.lessonHistory?.[0].evidence[0].detail).toBe('original');
        expect(knowledgeSnapshot(f.store.project.id, knowledge)).not.toHaveProperty('lessonHistory');
    } finally { f.close(); }
});
