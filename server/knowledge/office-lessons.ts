import { randomUUID } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { checkedProjectKey, lessonForProject } from './lesson-for-project';
import { eligibleMethod, methodSuspensions, settleSuspensions, versionKey } from './sharing/eligible';
import { reconcileMethods, withholdCommittedFailures } from './sharing/reconcile';
import type { KnowledgeState, Lesson, OfficeKnowledge } from '../../src/shared';
import type { Store } from '../store/store';
import { normalizeStatement } from './accept-retrospective';
import type { RollupResult } from './retrospective-result';

/** The control store surface this module needs; tests pass an in-memory stand-in. */
export interface OfficeKnowledgeStore {
    readonly db?: Pick<DatabaseSync, 'isTransaction'>;
    knowledge(): OfficeKnowledge;
    updateKnowledge<T>(mutate: (knowledge: OfficeKnowledge) => T): T;
    clock: { now(): Date };
}
const DECLINED_RETENTION = 90 * 86400000;

/** Harper proposes; Joe decides. Duplicates of any open proposal or office lesson are skipped.
 * A retrospective's share carries the proofs the harness already resolved; a roll-up names ids in `evidence`. */
export function proposeOfficeLessons(control: OfficeKnowledgeStore, projectId: string, rollupId: string, proposals: (Omit<RollupResult['officeProposals'][number], 'evidenceIds'> & { evidenceIds?: string[]; evidence?: import('../../src/shared').LessonEvidence[] })[], evidence: Record<string, import('../../src/shared').LessonEvidence> = {}): string[] {
    return control.updateKnowledge(knowledge => {
        const now = control.clock.now(), seen = new Set([...knowledge.lessons.filter(lesson => lesson.status !== 'retired'), ...knowledge.proposals.filter(proposal => proposal.status !== 'declined')].map(item => normalizeStatement(item.statement)));
        knowledge.proposals = knowledge.proposals.filter(proposal => proposal.status !== 'declined' || now.getTime() - Date.parse(proposal.decidedAt || proposal.createdAt) < DECLINED_RETENTION);
        const ids: string[] = [];
        for (const proposal of proposals) {
            const key = normalizeStatement(proposal.statement);
            if (!key || seen.has(key)) continue;
            seen.add(key);
            const id = randomUUID();
            knowledge.proposals.push({ evidence: proposal.evidence ? structuredClone(proposal.evidence) : (proposal.evidenceIds || []).filter(id => Object.hasOwn(evidence, id)).map(id => structuredClone(evidence[id])), id, projectId, rollupId, kind: proposal.kind, when: proposal.when.trim(), statement: proposal.statement.trim(), check: proposal.check.trim(), detail: proposal.detail.trim(), stages: proposal.stages.length ? [...new Set(proposal.stages)] : ['any'], status: 'proposed', createdAt: now.toISOString() });
            ids.push(id);
        }
        return ids;
    });
}

/** Accepting turns the proposal into an active office lesson that every project's prompts include. */
export function decideOfficeProposal(control: OfficeKnowledgeStore, proposalId: unknown, accept: boolean, projectId?: string): void {
    if (typeof proposalId !== 'string' || !proposalId) throw new Error('Proposal ID is required');
    control.updateKnowledge(knowledge => {
        const proposal = knowledge.proposals.find(item => item.id === proposalId);
        if (!proposal) throw new Error('Office proposal not found');
        if(accept&&projectId&&proposal.projectId!==projectId)throw Error('Office proposal belongs to another project');
        if (proposal.status !== 'proposed') return;
        const now = control.clock.now().toISOString();
        proposal.status = accept ? 'accepted' : 'declined';
        proposal.decidedAt = now;
        if (accept) knowledge.lessons.push({ id: proposal.id, scope: 'office', originProjectId:proposal.projectId, tier: 'guidance', revision: 1, kind: proposal.kind, when: proposal.when, statement: proposal.statement, check: proposal.check, detail: proposal.detail, stages: proposal.stages, paths: [], status: 'active',
            evidence: [...(proposal.evidence || []), { kind: 'rollup', ref: `${proposal.projectId}:${proposal.rollupId}`, url: '', detail: `Proposed by Harper from ${proposal.projectId}, ${proposal.rollupId.startsWith('rollup:') ? proposal.rollupId.replace('rollup:', 'week ending ') : 'a retrospective that learned it again'}` }],
            sourceRetrospectiveId: proposal.rollupId, createdAt: now, updatedAt: now });
    });
}

export function retireOfficeLesson(control: OfficeKnowledgeStore, lessonId: unknown): void {
    if (typeof lessonId !== 'string' || !lessonId) throw new Error('Lesson ID is required');
    control.updateKnowledge(knowledge => {
        const lesson = knowledge.lessons.find(item => item.id === lessonId);
        if (!lesson) throw new Error('Office lesson not found');
        if (lesson.status === 'retired' && (!lesson.automatic || lesson.retiredBy === 'human')) return;
        const now = control.clock.now().toISOString();
        const family = lesson.automatic && lesson.checkedMethod?.family;
        for (const item of knowledge.lessons) {
            if (item !== lesson && (!family || item.checkedMethod?.family !== family || !item.automatic || item.status !== 'active')) continue;
            Object.assign(item, { revision: item.revision + 1, status: 'retired', retiredAt: now, retiredBy: 'human', updatedAt: now } satisfies Partial<Lesson>);
        }
    });
}

const unsaved = new WeakSet<Store>();
export const hasUnsavedOfficeMirror = (store: Store) => unsaved.has(store);

/** Redact before saving a mirror. Update all in-memory revocations before any fallible disk write. */
export function mirrorOfficeKnowledge(control: Pick<OfficeKnowledgeStore, 'knowledge'>, stores: Iterable<Store>): void {
    const knowledge = control.knowledge(), active = knowledge.lessons.filter(lesson => lesson.status === 'active');
    const suspended = [...new Set([...(knowledge.suspendedMethods || []),
        ...knowledge.lessons.flatMap(item => item.checkedMethod && item.retiredBy === 'human' ? [item.checkedMethod.family] : [])])];
    const writes: Store[] = [], mirrors: KnowledgeState[] = [];
    for (const store of stores) {
        const local = store.state.knowledge;
        if (!local) continue;
        mirrors.push(local);
        const proposals = knowledge.proposals.filter(proposal => proposal.projectId === store.project.id && proposal.status === 'proposed');
        const view = { ...local, officeLessons: active,
            suspendedMethods: methodSuspensions(local, suspended) };
        const project = checkedProjectKey(store.project);
        const visible = active.filter(item => (!item.automatic || !!project) && eligibleMethod(view, item, project))
            .map(item => lessonForProject(store.project.id, item));
        // The local version takes precedence in the briefing. Keep its sharing status visible to the author.
        const shared = active.flatMap(item => item.automatic && item.checkedMethod && !item.automatic.suspended &&
            local.lessons.some(l => l.status === 'active' && l.tier === 'guidance' && l.checkedProject === project &&
                l.checkedMethod && versionKey(l.checkedMethod) === versionKey(item.checkedMethod!))
            ? [versionKey(item.checkedMethod)] : []);
        if (!unsaved.has(store) && JSON.stringify(local.sharedMethods ?? []) === JSON.stringify(shared) && JSON.stringify(local.officeLessons || []) === JSON.stringify(visible) &&
            JSON.stringify(local.suspendedMethods || []) === JSON.stringify(suspended) &&
            JSON.stringify(local.officeProposals || []) === JSON.stringify(proposals)) continue;
        if (shared.length) local.sharedMethods = shared;
        else delete local.sharedMethods;
        local.officeLessons = structuredClone(visible);
        local.suspendedMethods = [...suspended];
        local.officeProposals = structuredClone(proposals);
        unsaved.add(store);
        writes.push(store);
    }
    for (const store of writes) { store.save(); unsaved.delete(store); }
    for (const local of mirrors) settleSuspensions(local);
}

export function synchronizeMethods(control: OfficeKnowledgeStore, projects: Iterable<Store>) {
    const stores = [...projects];
    if (control.db?.isTransaction || stores.some(store => store.db?.isTransaction)) {
        withholdCommittedFailures(stores);
        return false;
    }
    reconcileMethods(control, stores);
    mirrorOfficeKnowledge(control, stores);
    return true;
}
