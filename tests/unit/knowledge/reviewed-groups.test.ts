import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test, vi } from 'vitest';
import { digest } from '../../../server/knowledge/digest';
import { lessonIdentity, matchingSources } from '../../../src/knowledge/lesson-groups';
import { lessonsView } from '../../../src/knowledge/lessons-view';
import { knowledgeStore, learningLesson } from './knowledge-fixture';

const variants = (verb: string, count: number) => Array.from({ length: count }, (_, i) => {
    const id = verb + i;
    return learningLesson(id, {
        sourceRetrospectiveId: 'review-' + id, scope: 'office', originProjectId: 'brain',
        stages: i === 1 ? ['review', 'validate'] : ['review'], statement: verb + ' catalog variant' + i,
        evidence: [{ kind: 'job', ref: 'source-' + id, url: 'https://example.invalid/' + id, detail: 'Original report' }],
    });
});
const fingerprint = (lesson: ReturnType<typeof learningLesson>) => digest(lessonIdentity(lesson));
const records = [variants('Inspect', 7), variants('Assign', 5)];
const groups = records.map(group => group.map(fingerprint));

test('a checked stage narrows the action without invalidating historical grouping digests', () => {
    const original = learningLesson('general', { stages: ['implement'] });
    const checked = { ...original, id: 'checked', checkedStage: 'github-implement' };
    expect(lessonIdentity(original)).toBe(JSON.stringify([
        'project', null, 'guidance', 'process', null, [], ['implement'], null,
        original.when, original.statement, original.check, original.detail,
    ]));
    expect(lessonIdentity(original)).not.toBe(lessonIdentity(checked));
    const visible = [original, checked].map(item => ({ ...item, reviewedGroup: 'same wording' }));
    expect(matchingSources(visible, { id: original.id, scope: 'project', revision: original.revision })).toEqual([]);
});

test('a reviewed map folds twelve variants into two actions across search, expansion, prompts and the lookup catalog', async () => {
    const { store, close } = knowledgeStore();
    try {
        const file = resolve(store.dataRoot, 'groups.json');
        writeFileSync(file, JSON.stringify({ version: 1, groups }));
        vi.stubEnv('OFFICE_LESSON_GROUPS', file);
        vi.resetModules();
        const { knowledgeSnapshot, officeKnowledgeSnapshot } = await import('../../../server/knowledge/knowledge-snapshot');
        const { selectLessons } = await import('../../../server/knowledge/lesson-selection');
        const { officeSearch } = await import('../../../server/knowledge/retrieval');
        const { catalogLine } = await import('../../../server/knowledge/lookup/catalog-line');
        const { retrospectiveLessons } = await import('../../../server/knowledge/retrospective-lessons');
        const state = store.state.knowledge!;
        state.officeLessons = records.flat();
        state.lessons = [learningLesson('catalog idea', { tier: 'hypothesis' }), learningLesson('catalog procedure', { tier: 'procedure' })];
        state.retrospectives = state.officeLessons.map(lesson => ({ id: lesson.sourceRetrospectiveId,
            jobId: lesson.id, key: 'one', trigger: 'learning', attemptId: '', summary: 'Source of ' + lesson.id,
            lessonIds: [], at: lesson.createdAt, subject: 'investigation' }));
        const previous = { id: 'Inspect5', scope: 'office' as const, revision: 1 };
        state.exposures = [{ id: 'prior', at: '', stage: 'review', eligible: [previous], digest: '', selected: [previous], omitted: [] }];
        const original = structuredClone(state);
        const control = { proposals: [], lessons: state.officeLessons };
        const snapshot = knowledgeSnapshot('brain', state)!;
        const view = lessonsView(snapshot, officeKnowledgeSnapshot('brain', control));
        expect(view.officeLessons.map(l => l.related.length + 1)).toEqual([5, 7]);
        expect(view.recent.map(l => l.related.length + 1)).toEqual([5, 7]);
        expect(snapshot.exposures).toEqual(state.exposures);
        expect(lessonsView(state).officeLessons).toHaveLength(12);
        const selection = selectLessons(store, { stage: 'review' });
        expect(selection.selected).toHaveLength(2);
        expect(selection.omitted.map(item => item.reason)).toEqual(Array(10).fill('grouped'));
        expect(selection.text).toContain('Omitted 10 of 12');
        expect(selection.text).not.toContain('catalog idea');
        expect(selectLessons(store, { stage: 'validate' }).selected.map(ref => ref.id)).toEqual(['Assign1', 'Inspect1']);
        expect(catalogLine(state, { selected: [] })).toContain('2 more lessons');
        expect(catalogLine(state, selection)).not.toContain('more lesson');
        const packet = retrospectiveLessons(state, 'github', ['review'], 20);
        expect(packet.activeLessons.filter(item => item.scope === 'office')).toHaveLength(2);
        const context = { stores: new Map([['brain', store]]), brain: { snapshot: async () => '', search: async () => [], read: async () => ({ text: '', contentSha256: '' }) } };
        const hits = officeSearch(context, 'brain', 'catalog', 2);
        expect(hits.map(hit => hit.reference.lesson?.id)).toEqual(['Assign0', 'Inspect0']);
        expect(officeSearch(context, 'brain', 'variant5')[0].reference.lesson).toEqual(previous);
        const sources = hits.flatMap(hit => {
            const ref = hit.reference.lesson!;
            const members = matchingSources(snapshot.officeLessons!, ref);
            expect(members.every(lesson => lesson.evidence[0].url.endsWith(lesson.id))).toBe(true);
            return members.map(item => item.id);
        });
        expect(sources.sort()).toEqual(state.officeLessons.map(l => l.id).sort());
        const foreign = officeKnowledgeSnapshot('other', control)!;
        expect(lessonsView(undefined, foreign).officeLessons).toHaveLength(2);
        expect(foreign.lessons.every(item => !item.evidence.length && !item.sourceRetrospectiveId)).toBe(true);
        expect(state).toEqual(original);
    } finally { vi.unstubAllEnvs(); vi.resetModules(); close(); }
});

test('only reviewed public wording qualifies and overlapping mappings fail closed', async () => {
    const { store, close } = knowledgeStore();
    try {
        const { readLessonGroups, visibleLesson } = await import('../../../server/knowledge/reviewed-groups');
        const file = resolve(store.dataRoot, 'groups.json');
        writeFileSync(file, JSON.stringify({ version: 1, groups }));
        const index = readLessonGroups(file);
        const first = records[0][0];
        expect(visibleLesson(first, index).reviewedGroup).toBeTruthy();
        for (const edit of [{ when: 'Only with sign-off' }, { statement: 'Reverse the change' }, { check: 'Another result' },
            { status: 'retired' as const }, { scope: 'project' as const }, { tier: 'hypothesis' as const }]) {
            expect(visibleLesson({ ...first, ...edit }, index).reviewedGroup).toBeUndefined();
        }
        expect(visibleLesson(visibleLesson(first, index), new Map()).reviewedGroup).toBeUndefined();
        writeFileSync(file, JSON.stringify({ version: 1, groups: [...groups, groups[0]] }));
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        try { expect(readLessonGroups(file).size).toBe(0); expect(warn).toHaveBeenCalledOnce(); }
        finally { warn.mockRestore(); }
    } finally { close(); }
});
