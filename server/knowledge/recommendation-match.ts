import type { KnowledgeImprovement, Lesson } from '../../src/contracts/knowledge';
import { digest } from './digest';

type Change = Pick<KnowledgeImprovement, 'cause' | 'change' | 'regression' | 'acceptance'>;
const sorted = (values: string[]) => [...new Set(values.map(value => value.trim()))].sort();

/** Literal, case-sensitive instructions only. Paths, commands and their arguments can be case-sensitive. */
export function improvementKey(destination: string, item: Change) {
    return digest(JSON.stringify([destination, item.cause.trim(), item.change.trim(), item.regression.trim(), sorted(item.acceptance)]));
}

export const improvementRepository = (item: KnowledgeImprovement) => item.repository ?? item.manifest?.destination;

export type InstructionWording = Pick<Lesson, 'scope' | 'statement' | 'stages' | 'paths'>;

export function instructionKey(repository: string, lesson: Lesson) {
    return digest(JSON.stringify([repository, lesson.scope, (lesson.when ?? '').trim(), lesson.statement.trim(),
        (lesson.check ?? '').trim(), sorted(lesson.stages), sorted(lesson.paths), lesson.validUntil || '']));
}

/** A collision calls for a read or a decision. It never proves equivalence, ownership or a deployed fix. */
export function possibleOverlap(action: string, text: string) {
    const normalized = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');
    const wanted = normalized(action), candidate = normalized(text);
    if (!wanted || !candidate) return false;
    if (candidate.includes(wanted)) return true;
    const paths = (value: string) => value.match(/(?:[a-z0-9_.-]+\/)+[a-z0-9_-]+\.[a-z0-9.]+\b/g) ?? [];
    const wantedPaths = paths(wanted), files = new Set(paths(candidate));
    const words = (value: string) => new Set(value.replace(/\S+\/\S+/g, ' ').match(/[a-z]{4,}/g));
    const requested = words(wanted), found = words(candidate);
    const shared = [...requested].filter(word => found.has(word)).length;
    if (wantedPaths.length || files.size) return shared >= 2 && wantedPaths.some(file => files.has(file));
    return shared >= 3 && shared / (requested.size + found.size - shared) >= 0.8;
}

export function instructionOverlap(left: InstructionWording, right: InstructionWording) {
    return left.scope === right.scope && JSON.stringify(sorted(left.paths)) === JSON.stringify(sorted(right.paths)) &&
        left.stages.some(stage => stage === 'any' || right.stages.includes('any') || right.stages.includes(stage)) &&
        (possibleOverlap(left.statement, right.statement) || possibleOverlap(right.statement, left.statement));
}

export function relatedInstruction(repository: string, left: Lesson, right: Lesson) {
    if (instructionKey(repository, left) === instructionKey(repository, right)) return 'same';
    if (instructionOverlap(left, right)) return 'review';
}
