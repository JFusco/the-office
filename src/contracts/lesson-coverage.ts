import type { Lesson } from './knowledge';

export interface LessonCoverage {
    id: string;
    project: string;
    repository: string;
    target: string;
    revision: number;
    inputs: string;
    checkedAt: string;
    verdict: 'checking' | 'unknown' | 'covered' | 'gap';
    observed: string;
    existing: string;
    conclusion: string;
    head?: string;
    path?: string;
    line?: number;
    evidenceRef?: string;
}

export const reviewWindow = 24 * 60 * 60 * 1000;

/** A missing historical assessment is never implicit evidence of a gap. */
export function filingGap(lesson: Lesson, project: { id: string; repository: string; target: string; provider: string }, now: number) {
    const review = lesson.repositoryInstruction?.coverage;
    if (project.provider !== 'github' || lesson.status !== 'active' || lesson.scope !== 'project' ||
        lesson.repositoryInstruction?.status !== 'proposed' || review?.verdict !== 'gap' ||
        review.project !== project.id || review.repository !== project.repository || review.target !== project.target ||
        review.revision !== lesson.revision || lesson.employeeProposal && lesson.employeeProposal.repository !== project.repository ||
        !review.id || !review.inputs || !/^[a-f0-9]{40}$/.test(review.head ?? '') || !review.path ||
        !Number.isSafeInteger(review.line) || !(review.line! > 0) ||
        !review.evidenceRef || !lesson.evidence.some(item => item.ref === review.evidenceRef && item.detail.trim()) ||
        ![review.observed, review.existing, review.conclusion].every(text => typeof text === 'string' && text.trim().length >= 12)) return;
    const age = now - Date.parse(review.checkedAt);
    if (age >= 0 && age < reviewWindow) return review;
}
