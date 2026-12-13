import type { Lesson } from '../../src/contracts/knowledge';

export function checkedProjectKey(project: { provider: string; repository: string }): string | undefined {
    const repository = project.repository.trim().toLowerCase().replace(/\.git$/, '');
    if (project.provider === 'github' && repository) return 'github:' + repository;
}

export function lessonInProject(lesson: Lesson, project?: string): boolean {
    return !lesson.checkedStage || (lesson.scope === 'project' && !!project && lesson.checkedProject === project);
}

/** Another project's office lesson travels as approved text only: its evidence and origin stay with its home project. */
export function lessonForProject(project: string, lesson: Lesson): Lesson {
    return lesson.scope === 'office' && lesson.originProjectId !== project ? { ...lesson, evidence: [], sourceRetrospectiveId: '', sourceSubject: undefined, repositoryInstruction: undefined } : lesson;
}
