import type { Lesson } from '../../src/contracts/knowledge';
import { writerSuccessor } from '../github/identity/writer-successor';
import type { Store } from '../store/store';
import { installedLesson } from './lesson-procedures';
import { hasIssueBody } from '../github/issue-publication';
import { improvementRepository, instructionKey, instructionOverlap, possibleOverlap, relatedInstruction, type InstructionWording } from './recommendation-match';

export interface LessonIssuePayload {
    title: string;
    marker: string;
    assignAfterCreate?: boolean;
    bodyDigest?: string;
    revision?: number;
    instructionKey?: string;
    wording?: InstructionWording;
}

/** Keep later observations private, including same-statement inputs that would otherwise be discarded. */
export function linkInstruction(store: Store, lesson: Lesson) {
    if (lesson.repositoryInstruction?.status !== 'proposed') return;
    const { repository } = store.project;
    const candidates = store.state.knowledge!.lessons.filter(candidate => candidate.id !== lesson.id &&
        candidate.repositoryInstruction && lessonIssueInRepository(store, candidate));
    const key = instructionKey(repository, lesson);
    const exact = candidates.find(candidate => instructionKey(repository, candidate) === key);
    const earlier = exact ?? candidates.find(candidate => candidate.repositoryInstruction!.status !== 'declined' &&
        instructionOverlap(candidate, lesson));
    if (!earlier) return;
    recordInstructionEvidence(earlier, lesson);
    if (exact) return 'same';
    lesson.repositoryInstruction.review = 'Compare with ' + (earlier.repositoryInstruction!.issueUrl || earlier.id) + ' before filing.';
    return 'review';
}

export function recordInstructionEvidence(earlier: Lesson, lesson: Lesson) {
    const links = earlier.repositoryInstruction!.related ??= [];
    const source = lesson.sourceRetrospectiveId;
    if (!links.some(link => link.source === source && link.revision === earlier.revision &&
        JSON.stringify(link.evidence) === JSON.stringify(lesson.evidence)))
        links.push({ source, revision: earlier.revision, evidence: structuredClone(lesson.evidence) });
}

const TITLE_PREFIX = 'Team learning: ';
const TITLE_LIMIT = 240;
export const lessonIssueTitle = (statement: string) => (TITLE_PREFIX + statement).slice(0, TITLE_LIMIT);
export const matchesSavedLessonTitle = (title: string, statement: string) =>
    title === lessonIssueTitle(statement) || title === statement.slice(0, TITLE_LIMIT) || title === statement;

export function overlapsSavedLessonTitle(statement: string, title: string) {
    const original = title.startsWith(TITLE_PREFIX) ? title.slice(TITLE_PREFIX.length) : title;
    return possibleOverlap(statement, original) || possibleOverlap(original, statement);
}

const lessonIssueIntent = (store: Store, lesson: Lesson) =>
    store.getEffect<LessonIssuePayload>(writerSuccessor(store, 'lesson-issue:' + lesson.id));

export function lessonIssueInRepository(store: Store, lesson: Lesson, target = lessonIssueIntent(store, lesson)?.target) {
    const filed = lesson.repositoryInstruction?.issueUrl?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/issues\/[1-9]\d*$/i)?.[1];
    const repository = store.project.repository.toLowerCase();
    return (!filed || filed.toLowerCase() === repository) && (!target || target.toLowerCase() === repository);
}

export function pendingLessonIssue(store: Store, lesson: Lesson) {
    const intent = lessonIssueIntent(store, lesson);
    if (intent && lessonIssueInRepository(store, lesson, intent.target) &&
        (intent.dispatchedAt || ['prepared', 'verified'].includes(intent.status))) return intent.payload;
}

/** Re-evaluate on the live Store inside Effect admission and claim, including both sides of an uncertain write. */
export function instructionConflict(store: Store, lesson: Lesson) {
    const { repository } = store.project, knowledge = store.state.knowledge!;
    const key = instructionKey(repository, lesson);
    for (const other of knowledge.lessons) {
        if (other.id === lesson.id) continue;
        const pending = pendingLessonIssue(store, other), instruction = other.repositoryInstruction;
        const matchesSaved = pending && (pending.instructionKey === key || (pending.wording
            ? instructionOverlap(lesson, pending.wording) : overlapsSavedLessonTitle(lesson.statement, pending.title)));
        if (!matchesSaved && !relatedInstruction(repository, lesson, other)) continue;
        if (pending || instruction?.status === 'filed' && lessonIssueInRepository(store, other))
            return 'Related lesson already filed or awaiting read-back. Check ' + (instruction?.issueUrl || other.id);
        if (other.status === 'active' && ['procedure', 'rule'].includes(other.tier) && installedLesson(other))
            return 'Compare the recommendation with installed guidance ' + other.implementationRef;
    }
    for (const item of knowledge.improvements ?? []) {
        const destination = improvementRepository(item);
        if (item.destination === store.project.id && (!destination || destination === repository)
            && (item.manifest || item.providerId || item.effectIds.length)
            && (possibleOverlap(lesson.statement, item.change) || possibleOverlap(item.change, lesson.statement)))
            return 'Compare the recommendation with improvement ' + (item.url || item.id);
    }
}

interface ProviderItem { number: number; state: string; html_url: string; title: string; body: string | null; pull_request?: unknown }

export function validateInstructionInventory(repository: string, items: ProviderItem[]) {
    for (const item of items) {
        const expected = 'https://github.com/' + repository + (item?.pull_request ? '/pull/' : '/issues/') + item?.number;
        if (!item || !Number.isSafeInteger(item.number) || item.number < 1 || item.html_url !== expected ||
            !['closed', 'open'].includes(item.state) || typeof item.title !== 'string' || !hasIssueBody(item))
            throw Error('Incomplete lesson issue inventory');
    }
}

/** GET /issues includes pull requests. Historical closed work needs a coverage decision, never automatic adoption. */
export function checkInstructionInventory(repository: string, lesson: Lesson, items: ProviderItem[]) {
    validateInstructionInventory(repository, items);
    const marker = 'Office instruction ' + instructionKey(repository, lesson);
    for (const item of items) {
        const text = item.title + '\n' + (item.body ?? '');
        if (text.includes(marker) || possibleOverlap(lesson.statement, item.title) || possibleOverlap(lesson.statement, text))
            throw Error('Possible existing issue or pull request. Review coverage at ' + item.html_url);
    }
}
