import { readFileSync, statSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import type { Lesson } from '../../src/contracts/knowledge';
import { lessonIdentity, type VisibleLesson } from '../../src/knowledge/lesson-groups';
import { digest } from './digest';

/** A reviewed set of equivalent public instructions. Invalid or overlapping sets leave every variant separate. */
export function readLessonGroups(path?: string): ReadonlyMap<string, string> {
    if (!path) return new Map();
    try {
        if (!isAbsolute(path)) throw Error();
        const stat = statSync(path);
        if (!stat.isFile() || stat.size > 65536) throw Error();
        const data = JSON.parse(readFileSync(path, 'utf8'));
        if (data?.version !== 1 || !Array.isArray(data.groups)) throw Error();
        const index = new Map<string, string>();
        for (const group of data.groups) {
            if (!Array.isArray(group) || group.length < 2) throw Error();
            const id = digest(JSON.stringify([...group].sort()));
            for (const member of group) {
                if (typeof member !== 'string' || !/^[a-f0-9]{64}$/.test(member) || index.has(member)) throw Error();
                index.set(member, id);
            }
        }
        return index;
    } catch {
        console.warn('Office lesson groups unavailable. Only identical instructions will be grouped.');
        return new Map();
    }
}

const reviewed = readLessonGroups(process.env.OFFICE_LESSON_GROUPS);

/** Only active shared advice qualifies. A change to any reviewed field invalidates the match. */
export function visibleLesson(lesson: Lesson, groups = reviewed): VisibleLesson {
    const { reviewedGroup: _prior, ...original } = lesson as VisibleLesson;
    if (original.scope !== 'office' || original.tier !== 'guidance' || original.status !== 'active' || !groups.size) return original;
    const reviewedGroup = groups.get(digest(lessonIdentity(original)));
    return reviewedGroup ? { ...original, reviewedGroup } : original;
}
