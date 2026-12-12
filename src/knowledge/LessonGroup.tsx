import type { ReactNode } from 'react';
import { officeTime } from '../contracts/office-time';
import type { Lesson } from '../shared';
import { interactive, cx } from '../ui';
import { LessonCard } from './LessonCard';
import type { Group } from './lesson-groups';

type Actions = (source: Lesson) => ReactNode;

export function RelatedLessons({ sources, actions }: { sources: Lesson[]; actions?: Actions }) {
    if (!sources.length) return null;
    return <details className="mb-3">
        <summary className={cx('cursor-pointer text-11 font-semibold', interactive)}>Related lessons ({sources.length})</summary>
        {sources.map(source => <LessonCard key={source.id} lesson={source} actions={actions?.(source)} footer={officeTime(source.createdAt)} />)}
    </details>;
}

/** Grouping changes presentation only. Each action still addresses exactly one original lesson. */
export function LessonGroup({ lesson, actions }: { lesson: Group<Lesson>; actions: Actions }) {
    return <div>
        <LessonCard lesson={lesson} actions={actions(lesson)} footer={lesson.related.length ? officeTime(lesson.createdAt) : undefined} />
        <RelatedLessons sources={lesson.related} actions={actions} />
    </div>;
}
