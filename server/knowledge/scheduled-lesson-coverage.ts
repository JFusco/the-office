import { randomUUID } from 'node:crypto';
import type { LessonCoverage } from '../../src/contracts/lesson-coverage';
import type { ScheduledWork } from '../scheduling/scheduler';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { easternDay } from '../office/clock';
import { RETROSPECTIVE_TIMEOUT, type KnowledgeRunner } from './run-retrospective';
import { assessLessonGap } from './assess-lesson-gap';
import { coverageInputs } from './filing-eligibility';
import { attemptedFiling } from './attempted-filing';
import { checkedProjectKey } from './lesson-for-project';
import { appliesToProject } from './lesson-selection';
import { instructionConflict } from './instruction-coverage';

function candidate(store: Store, id: string) {
    const lesson = store.state.knowledge?.lessons.find(row => row.id === id);
    if (store.project.provider === 'github' && lesson?.scope === 'project' && lesson.status === 'active' &&
        lesson.repositoryInstruction?.status === 'proposed' && !attemptedFiling(store, id) &&
        appliesToProject(store.state.knowledge, lesson, checkedProjectKey(store.project)) &&
        (!lesson.employeeProposal || lesson.employeeProposal.repository === store.project.repository)) return lesson;
}

export function recheckLessonCoverage(store: Store, id: string, revision: number, reviewId: string) {
    const lesson = candidate(store, id), coverage = lesson?.repositoryInstruction?.coverage;
    if (!lesson || !coverage || coverage.id !== reviewId || lesson.revision !== revision ||
        coverage.verdict === 'checking' && store.clock.now().getTime() - Date.parse(coverage.checkedAt) < RETROSPECTIVE_TIMEOUT ||
        store.state.coordination?.requests?.some(r => r.action === 'file-lesson-issue' && r.head === id && ['queued','working'].includes(r.status)))
        throw Error('This suggestion is unavailable or already being checked.');
    store.transition('lesson-coverage-requested', 'Harper will check current coverage again.', () => {
        delete lesson.repositoryInstruction!.coverage;
    }, 'knowledge');
}

/** One automatic review per proposal revision. A failed check requires an explicit retry. */
export function scheduledLessonCoverage(store: Store, run: KnowledgeRunner, execute: typeof command): ScheduledWork[] {
    const knowledge = store.state.knowledge;
    if (!knowledge?.enabled || store.project.provider !== 'github') return [];
    const day = () => easternDay(store.clock.now());
    const room = () => !store.state.paused && !store.state.draining && (store.state.knowledge?.learningAttempts?.[day()] ?? 0) < 8;
    if (!room()) return [];
    return knowledge.lessons.flatMap(({ id, revision, repositoryInstruction, updatedAt }) => {
        if (repositoryInstruction?.status !== 'proposed' || repositoryInstruction.coverage?.revision === revision || !candidate(store, id)) return [];
        const due = () => {
            const lesson = candidate(store, id);
            return !!store.state.knowledge?.enabled && room() && lesson?.revision === revision && lesson.repositoryInstruction?.coverage?.revision !== revision;
        };
        const key = 'lesson-coverage:' + id + ':' + revision;
        return [{ store, work: { projectId: store.project.id, kind: 'retrospective' as const, id: key }, stage: 'retrospective',
            rank: 3, enqueuedAt: updatedAt, eligibility: { state: 'runnable' as const, owner: 'Harper', reason: 'Check existing coverage', nextCheckAt: null },
            claimEligible: due, identity: () => JSON.stringify([key, due()]),
            execute: async () => {
                if (!due()) return;
                const lesson = candidate(store, id)!;
                const { id: project, repository, target } = store.project;
                const review: LessonCoverage = { id: randomUUID(), revision, project, repository, target,
                    checkedAt: store.clock.now().toISOString(), inputs: coverageInputs(store.state.knowledge!, lesson, checkedProjectKey(store.project)),
                    verdict: 'checking', observed: '', existing: '', conclusion: 'Harper is checking guidance and existing work.' };
                store.transition('lesson-coverage-started', review.conclusion, () => {
                    const attempts = store.state.knowledge!.learningAttempts ??= {};
                    attempts[day()] = (attempts[day()] ?? 0) + 1;
                    lesson.repositoryInstruction!.coverage = review;
                }, 'knowledge');
                const stillCurrent = () => {
                    const row = candidate(store, id);
                    return !!store.state.knowledge?.enabled && !store.state.paused && !store.state.draining &&
                        row?.revision === revision && row.repositoryInstruction?.coverage?.id === review.id &&
                        store.project.id === project && store.project.repository === repository && store.project.target === target &&
                        coverageInputs(store.state.knowledge, row, checkedProjectKey(store.project)) === review.inputs;
                };
                let result: LessonCoverage;
                try {
                    result = await assessLessonGap(store, lesson, review, run, execute, stillCurrent);
                } catch (error) {
                    const duplicate = (error instanceof Error ? error.message : '').match(/^Possible existing issue or pull request\. Review coverage at https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(issues|pull)\/\d+$/);
                    result = { ...review, verdict: 'unknown', conclusion: duplicate?.[0] ?? 'Harper could not verify the evidence and current repository. Check again when available.' };
                }
                const current = candidate(store, id);
                if (current?.revision !== revision || current.repositoryInstruction?.coverage?.id !== review.id) return;
                if (!stillCurrent() || result.verdict === 'gap' && instructionConflict(store, current))
                    result = { ...review, verdict: 'unknown', conclusion: 'The proposal or guidance changed during review. Check again.' };
                store.transition('lesson-coverage-checked', 'Harper finished checking existing coverage.', () => {
                    current.repositoryInstruction!.coverage = { ...result, checkedAt: store.clock.now().toISOString() };
                }, 'knowledge');
            } }];
    });
}
