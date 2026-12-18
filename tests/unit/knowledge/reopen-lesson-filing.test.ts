import { afterEach, expect, test, vi } from 'vitest';
import { reopenLessonFiling } from '../../../server/knowledge/reopen-lesson-filing';
import { declineLessonIssue } from '../../../server/knowledge/lesson-commands';
import { commandRoute } from '../../../server/office/http/commands';
import { enqueueRequest } from '../../../server/scheduling/requests';
import * as processTools from '../../../server/workers/process';
import type { Lesson } from '../../../src/shared';
import { knowledgeStore, learningLesson } from './knowledge-fixture';

const cleanup: (() => void)[] = [];
afterEach(() => { cleanup.splice(0).forEach(fn => fn()); vi.restoreAllMocks(); });
function setup(overrides: Partial<Lesson> = {}) {
    const { store, close } = knowledgeStore();
    cleanup.push(close);
    const knowledge = store.state.knowledge!;
    const lesson = learningLesson('proposal', {
        repositoryInstruction: { status: 'declined', review: 'Compare the existing procedure.',
            related: [{ source: 'other', revision: 1, evidence: [] }] }, ...overrides,
    });
    knowledge.lessons = [lesson];
    const submit = async (revision: unknown, project = 'brain') => {
        const url = new URL('http://localhost/api/commands' + (project && '?project=' + project));
        return (await commandRoute(new Request(url, { method: 'POST', body: JSON.stringify({
            action: 'reopen-lesson-filing', lessonId: lesson.id, lessonRevision: revision,
        }) }), url, { store, project: store.project.id } as Parameters<typeof commandRoute>[2]))!;
    };
    return { store, lesson, knowledge, submit };
}

test.each(['guidance', 'hypothesis'] as const)('returns a declined %s filing to local review only', async tier => {
    const execute = vi.spyOn(processTools, 'command').mockRejectedValue(new Error('Unexpected provider call'));
    const { store, lesson, knowledge, submit } = setup({ tier });
    const before = structuredClone(lesson);
    const exclusion = { id: lesson.id, revision: 1, stage: 'review', project: 'github:jfusco/brain' };
    knowledge.stageExceptions = [exclusion];
    expect((await submit(1)).status).toBe(200);
    expect(knowledge.lessonHistory).toEqual([before]);
    expect(lesson).toEqual({ ...before, revision: 2, updatedAt: store.clock.now().toISOString(),
        repositoryInstruction: { ...before.repositoryInstruction, status: 'proposed' } });
    expect(knowledge.stageExceptions).toEqual([exclusion, { ...exclusion, revision: 2 }]);
    expect((await submit(1)).status).toBe(409);
    expect((await submit(2)).status).toBe(409);
    expect(store.state.events.filter(event => event.kind === 'lesson-filing-reopened')).toHaveLength(1);
    declineLessonIssue(store, lesson.id);
    expect((await submit(1)).status).toBe(409);
    expect((await submit(2)).status).toBe(200);
    expect(knowledge.lessonHistory?.map(row => row.revision)).toEqual([1, 2]);
    expect(store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(store.getEffect('lesson-issue:' + lesson.id)).toBeFalsy();
    expect(execute).not.toHaveBeenCalled();
});

test('requires the exact project, current numeric revision and a unique active local suggestion', async () => {
    const { store, knowledge, lesson, submit } = setup();
    for (const project of ['', 'other', 'brain&project=other', 'brain&project=brain'])
        expect((await submit(1, project)).status).toBe(400);
    expect(store.state.events.some(event => event.kind === 'lesson-filing-reopened')).toBe(false);
    expect(lesson.repositoryInstruction?.status).toBe('declined');
    for (const revision of [undefined, null, '1', 0, 2]) expect((await submit(revision)).status).toBe(409);
    const invalid: Partial<Lesson>[] = [
        { status: 'retired' }, { supersededBy: 'new' }, { scope: 'office' }, { originProjectId: 'other' },
        { checkedStage: 'implement', checkedProject: 'github:other/project' },
        { employeeProposal: { repository: 'other/project', category: 'test', inquiry: 'i' } },
        { repositoryInstruction: undefined }, { repositoryInstruction: { status: 'filed' } },
        { repositoryInstruction: { status: 'declined', issueUrl: 'https://github.com/example/project/issues/1' } },
    ];
    for (const row of invalid) {
        knowledge.lessons = [{ ...lesson, ...row }];
        expect(() => reopenLessonFiling(store, lesson.id, 1)).toThrow();
    }
    knowledge.lessons = [lesson, structuredClone(lesson)];
    expect((await submit(1)).status).toBe(409);
    expect(knowledge.lessonHistory ?? []).toHaveLength(0);
    knowledge.lessons = [lesson];
    knowledge.lessonHistory = [structuredClone(lesson)];
    expect((await submit(1)).status).toBe(409);
    expect(lesson.repositoryInstruction?.status).toBe('declined');
});

test('an existing filing or uncertain receipt requires reconciliation', async () => {
    const { store, lesson, submit } = setup();
    const request = enqueueRequest(store, 'file-lesson-issue', '', lesson.id, 'operations', undefined, undefined, 1);
    for (const status of ['queued', 'working', 'completed'] as const) {
        request.status = status;
        expect((await submit(1)).status).toBe(409);
    }
    store.state.coordination!.requests = [];
    const id = 'lesson-issue:' + lesson.id;
    store.putEffect({
        id, work: { projectId: 'brain', kind: 'retrospective', id: lesson.id }, attemptId: lesson.id,
        operation: 'github-issue-create', target: store.project.repository, authorization: 'joe-approved-lesson-issue',
        payload: {}, expectedState: { status: 'proposed' }, status: 'uncertain', createdAt: lesson.createdAt,
        dispatchedAt: lesson.createdAt, verifiedAt: '', receipt: null, error: 'timeout', elapsedMs: 0,
    });
    expect((await submit(1)).status).toBe(409);
    expect(store.getEffect(id)?.status).toBe('uncertain');
    expect(lesson.repositoryInstruction?.status).toBe('declined');
});
