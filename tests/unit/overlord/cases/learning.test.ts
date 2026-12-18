import { expect, test } from 'vitest';
import { projectCases } from '../../../../server/overlord/cases/projection';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { claimed } from './fixture';

test('Harper gets one recovery observation after original cleanup, even without a prior handoff', () => {
    const { store, job, entry } = claimed();
    const knowledge = store.state.knowledge!;
    const check = () => observe(store, latest(store), []);
    store.finishClaim(entry.claim, 'completed');
    record(store, { ...entry, state: 'waiting', finding: 'Check current evidence before the next review.' });
    job.status = 'completed';
    check();
    expect(projectCases(store)[0].state).toBe('waiting');
    expect(knowledge.pending).toHaveLength(0);
    job.candidateCleanup.status = 'done';
    check();
    check();
    expect(projectCases(store)[0].state).toBe('verified');
    expect(knowledge.pending).toHaveLength(1);
    expect(knowledge.pending[0].source).toEqual({ kind: 'job', id: job.id });
});

test('lesson delivery requires a dispatched assignment carrying the exact project lesson revision', () => {
    const { store, job, entry } = claimed();
    store.finishClaim(entry.claim, 'completed');
    job.status = 'completed';
    job.candidateCleanup.status = 'done';
    observe(store, latest(store), []);
    const knowledge = store.state.knowledge!;
    knowledge.retrospectives.push({ id: 'review', jobId: job.id, lessonIds: ['lesson'], summary: 'Verified change' } as never);
    knowledge.retrospectives.push({ id: 'elsewhere', jobId: job.id, subject: 'maintenance', lessonIds: [], summary: 'Other subject' } as never);
    const lesson = { id: 'lesson', scope: 'project', revision: 1, status: 'active', sourceRetrospectiveId: 'review', statement: 'Read the changed file.', check: 'Check the revision.' };
    knowledge.lessons.push(lesson as never);
    const selected = [{ scope: 'project', id: 'lesson', revision: 1 }];
    const exposure = { id: 'second', project: 'github:' + store.project.repository, selected, dispatchedAt: '' };
    knowledge.exposures = [exposure] as never;
    expect(projectCases(store)[0]).toMatchObject({ retrospective: 'Verified change', lessons: [{ delivered: false }] });
    exposure.dispatchedAt = entry.at;
    expect(projectCases(store)[0].lessons[0].delivered).toBe(true);
    exposure.dispatchedAt = new Date(Date.parse(projectCases(store)[0].at) + 1000).toISOString();
    knowledge.observedActions = [{ project: exposure.project, offered: true, lesson: selected[0], subject: { kind: 'job', id: 'later' },
        assignmentId: exposure.id, at: exposure.dispatchedAt, result: 'confirmed' }] as never;
    expect(projectCases(store)[0].lessons[0].application).toBe('confirmed');
    lesson.revision++;
    expect(projectCases(store)[0].lessons[0].delivered).toBe(false);
});
