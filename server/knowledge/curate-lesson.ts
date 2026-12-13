import { eligibleMethod } from './sharing/eligible';
import type { KnowledgeState, Lesson, LessonEvidence } from '../../src/contracts/knowledge';
import { retainLesson } from './lesson-history';

type CurationAction = 'add' | 'update' | 'supersede' | 'share';
export const normalizeStatement = (text: string) => text.trim().replace(/\s+/g, ' ').toLowerCase();

export const curationTarget = (knowledge: KnowledgeState, id: string, project?: string) =>
    knowledge.lessons.find(lesson => lesson.id === id && !lesson.employeeProposal && lesson.status === 'active' && lesson.scope === 'project' &&
        eligibleMethod(knowledge, lesson, project));
export const preservesLesson = (lesson: Lesson) => lesson.tier !== 'hypothesis' || !!lesson.checkedStage;

type Curation = 'added' | 'updated' | 'superseded' | 'shared' | 'skipped';

/** New proofs join the target's; a proof already held is not repeated. */
const mergeEvidence = (known: LessonEvidence[], proposed: LessonEvidence[]): LessonEvidence[] => [...known, ...proposed.filter(proof => !known.some(item => item.ref === proof.ref))];

/**
 * Harper can revise a hypothesis. An untested rewrite of approved guidance stays separate
 * until an independent check supports that exact method. Sharing files a proposal only.
 */
export function curateLesson(knowledge: KnowledgeState, proposed: Lesson, action: CurationAction, targetId: string, elsewhere: ReadonlySet<string>, now: string, project?: string): Curation {
    if (action === 'add') { knowledge.lessons.push({ ...proposed, tier: 'hypothesis' }); return 'added'; }
    if (action === 'share') return elsewhere.has(targetId) ? 'shared' : 'skipped';
    const target = curationTarget(knowledge, targetId, project);
    if (!target) return 'skipped';
    if (preservesLesson(target)) {
        const key = normalizeStatement(proposed.statement);
        if ([...knowledge.lessons, ...(knowledge.officeLessons || [])].some(item => normalizeStatement(item.statement) === key))
            return 'skipped';
        knowledge.lessons.push({ ...proposed, tier: 'hypothesis' });
        return 'added';
    }
    retainLesson(knowledge, target);
    if (action === 'update') {
        const { when, statement, check, detail, kind, stages, paths, validUntil } = proposed;
        Object.assign(target, { when, statement, check, detail, kind, stages, paths, validUntil, revision: target.revision + 1, updatedAt: now,
            evidence: mergeEvidence(target.evidence, proposed.evidence) });
        return 'updated';
    }
    Object.assign(target, { status: 'retired', retiredAt: now, retiredBy: 'harper', supersededBy: proposed.id, revision: target.revision + 1, updatedAt: now });
    knowledge.lessons.push({ ...proposed, tier: 'hypothesis', supersedes: target.id });
    return 'superseded';
}
