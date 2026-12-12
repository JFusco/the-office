import type { KnowledgeImprovement } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { lessonIssueInRepository, overlapsSavedLessonTitle, pendingLessonIssue } from './instruction-coverage';
import { improvementKey, improvementRepository, possibleOverlap } from './recommendation-match';
import { installedLesson } from './lesson-procedures';
import { improvementIncidentKey } from './improvement-incident';
import { improvementMarker } from './improvement-publication';

export type ExistingWork = { key: string; text: string; url: string };

function completedRepairCoverage(store: Store, item: KnowledgeImprovement) {
    if (store.project.provider !== 'github') return;
    const { id: projectId, repository } = store.project;
    const coordination = store.state.coordination;
    const incidents = new Set(item.incidents.map(id => improvementIncidentKey(store, id)));
    for (const link of coordination?.continuations ?? []) {
        if (link.status !== 'completed' || !link.runId || !link.nativeRunId || !link.nativeAuthorId ||
            link.original.projectId !== projectId || link.original.kind !== 'maintenance' ||
            !incidents.has('maintenance:' + link.original.id) ||
            link.repair.projectId !== projectId || link.repair.kind !== 'delivery') continue;
        const key = 'GH-' + link.repairIssue;
        const repair = coordination?.jobs?.find(job => job.id === link.repair.id && job.key === key && job.status === 'completed');
        if (!repair) continue;

        const url = `https://github.com/${repository}/issues/${link.repairIssue}`;
        if (repair.prUrl && !repair.prUrl.startsWith(`https://github.com/${repository}/pull/`)) continue;
        const matches = (text: string) => possibleOverlap(item.change, text);
        const related = item.evidence.some(proof => proof.ref === 'job:' + repair.id || proof.url === url) ||
            coordination?.listener?.reviews.some(review => review.key === key && review.url === url && matches(review.summary)) ||
            matches(repair.detail) || repair.steps.some(step => matches(step.result.summary));
        if (related) return 'Review coverage from verified completed repair ' + key + ' for incident ' + link.original.id + '.';
    }
}

/** A closed match may be a failed attempt. Never infer confirmed recovery, or new publication authority, from it. */
export function improvementConflict(store: Store, item: KnowledgeImprovement) {
    const knowledge = store.state.knowledge!;
    for (const other of knowledge.improvements ?? []) {
        const repository = improvementRepository(other);
        if (other.id === item.id || item.destination !== other.destination ||
            repository && repository !== store.project.repository) continue;
        if (!(other.providerId || other.manifest || other.effectIds.length || other.status === 'closed')) continue;
        if (possibleOverlap(item.change, other.change) || possibleOverlap(other.change, item.change))
            return 'Compare with existing recommendation ' + (other.url || other.id) + ' before publishing.';
    }
    for (const lesson of knowledge.lessons) {
        const pending = pendingLessonIssue(store, lesson);
        const overlaps = (statement: string) => possibleOverlap(item.change, statement) || possibleOverlap(statement, item.change);
        const earlierIssue = 'Check an earlier lesson issue for ' + lesson.id + ' before publishing.';
        if (pending && (pending.wording ? overlaps(pending.wording.statement)
            : overlapsSavedLessonTitle(item.change, pending.title))) return earlierIssue;
        if (!overlaps(lesson.statement)) continue;
        if (lesson.status === 'active' && ['procedure', 'rule'].includes(lesson.tier) && installedLesson(lesson))
            return 'Check the installed implementation ' + lesson.implementationRef;
        if (pending || lesson.repositoryInstruction?.status === 'filed' && lessonIssueInRepository(store, lesson)) return earlierIssue;
    }
    return completedRepairCoverage(store, item);
}

function knownImprovement(store: Store, item: KnowledgeImprovement, row: ExistingWork) {
    const { provider, repository } = store.project;
    const other = store.state.knowledge?.improvements?.find(candidate => candidate.id !== item.id &&
        candidate.destination === item.destination && candidate.providerId === row.key && candidate.url === row.url &&
        candidate.manifest?.provider === provider && candidate.manifest.destination === repository &&
        improvementRepository(candidate) === repository);
    if (!other || improvementKey(other.destination, other) === improvementKey(item.destination, item)) return;
    const payload = other.manifest?.items.find(entry => entry.id === other.id)?.operations.find(op => op.kind === 'create')?.payload;
    const title = provider === 'github' ? payload?.title : payload?.summary;
    const body = provider === 'github' ? payload?.body : payload?.description;
    const marker = improvementMarker(other.id);
    if (typeof body !== 'string' || body.split('\n', 1)[0] !== marker ||
        title !== other.change.slice(0, 200) || !body.includes('\n\nProposed change: ' + other.change + '\n\nRegression scenario: ')) return;
    const savedText = provider === 'github' ? [title, body].join('\n') : [title, body, marker].join('\n');
    if (row.text === savedText || row.text === body) return other;
}

export function checkExistingWork(store: Store, item: KnowledgeImprovement, rows: ExistingWork[]) {
    if (!Array.isArray(rows) || rows.some(row => !row?.key || !row.url || typeof row.text !== 'string' || !row.text.trim()))
        throw Error('Incomplete provider coverage. Wait for a fresh read.');
    const match = rows.find(row => {
        const known = knownImprovement(store, item, row);
        if (known) return possibleOverlap(item.change, known.change) || possibleOverlap(known.change, item.change);
        return row.text.includes(item.problemKey) || row.text.toLowerCase().includes(item.cause.toLowerCase()) ||
            possibleOverlap(item.change, row.text.split('\n', 1)[0]) || possibleOverlap(item.change, row.text);
    });
    if (match) throw Error('An existing provider item may cover the requested change. Check ' + match.url);
}
