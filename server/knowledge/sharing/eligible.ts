import type { KnowledgeState, Lesson } from '../../../src/contracts/knowledge';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';
import { lessonInProject } from '../lesson-for-project';
import { currentMethod, equivalentAdvice, methods, ordinaryApproval, type RegisteredMethod } from './methods';

export const versionKey = (method: { family: string; version: string }) => method.family + '@' + method.version;

// Keep the withdrawal effective in readers until the control decision and mirrors are saved.
const pendingSuspensions = new WeakMap<KnowledgeState, Set<string>>();

export function withholdVersions(local: KnowledgeState, versions: string[]) {
    const pending = pendingSuspensions.get(local) ?? new Set<string>();
    for (const version of versions) pending.add(version);
    pendingSuspensions.set(local, pending);
}

export function settleSuspensions(local: KnowledgeState) {
    const pending = pendingSuspensions.get(local);
    if (!pending) return;
    for (const version of local.suspendedMethods ?? []) pending.delete(version);
    if (!pending.size) pendingSuspensions.delete(local);
}

export function methodSuspensions(local: KnowledgeState, durable = local.suspendedMethods) {
    const pending = pendingSuspensions.get(local);
    return pending ? [...new Set([...(durable ?? []), ...pending])] : durable;
}

function suspended(local: KnowledgeState, method: RegisteredMethod) {
    return methodSuspensions(local)?.some(key => key === method.registered.family || key === versionKey(method.registered));
}

/** Preserve the original approval and citations. Only its exact contradicted use is withheld. */
export function suspendedApprovalAtStage(local: KnowledgeState, item: Lesson, stage?: string, project?: string) {
    return methods.some(method => method.stage === stage && equivalentAdvice(item, method) &&
        (methodSuspensions(local)?.includes(versionKey(method.registered)) ||
            (item.scope === 'office' && project && contradicted(local, method, project))));
}

/** Only fresh local guidance after explicit review clears a local contradiction. */
function reconfirmed(local: KnowledgeState, row: ObservedAction, method: RegisteredMethod) {
    const item = local.lessons.find(candidate => candidate.id === row.lesson.id && candidate.status === 'active' &&
        candidate.tier === 'guidance' && currentMethod(candidate, method) && lessonInProject(candidate, row.project));
    return item && local.lessonHistory?.some(past => past.id === item.id && past.status === 'retired' &&
        past.scope === 'project' && past.checkedProject === row.project &&
        past.revision >= row.lesson.revision && past.revision < item.revision);
}

function contradicted(local: KnowledgeState, method: RegisteredMethod, project?: string) {
    const { family, version } = method.registered;
    return local.observedActions?.some(row => (!project || row.project === project) && row.result === 'contradicted' &&
        (row.corroboration?.family === family && row.corroboration.version === version ||
            row.delivery && local.lessons.some(l => l.id === row.lesson.id && currentMethod(l,method))) &&
        (row.corroboration?.failure === 'shared' || !reconfirmed(local, row, method)));
}

/** Shared approval never overrides a stronger, narrower decision by the recipient. */
export function usableMethod(local: KnowledgeState, method: RegisteredMethod, project?: string) {
    const { family } = method.registered;
    return !suspended(local, method) &&
        !local.lessons.some(item => item.retiredBy === 'human' && (!project || lessonInProject(item, project)) &&
            (item.checkedMethod?.family === family || ordinaryApproval(item, method))) &&
        !contradicted(local, method, project);
}

/** Applies in addition to existing tier, stage and installation checks, including on a stale mirror. */
export function eligibleMethod(local: KnowledgeState, item: Lesson, project?: string, registry = methods) {
    if (!item.checkedMethod) return !item.automatic;
    const method = registry.find(candidate => currentMethod(item, candidate));
    if (!method || !usableMethod(local, method, project)) return false;
    if (local.lessons.some(row => row.status === 'active' && ordinaryApproval(row, method))) return false;
    if (local.officeLessons?.some(row => row.status === 'active' && row.scope === 'office' &&
        (row.stages.includes('any') || row.stages.includes(method.purpose)) && equivalentAdvice(row, method))) return false;
    if (item.scope === 'project') return lessonInProject(item, project);
    return item.status === 'active' && item.tier === 'guidance' && !!item.automatic && !item.automatic.suspended &&
        new Set(item.automatic.proofs).size >= 2 &&
        !local.lessons.some(row => row.status === 'active' && row.tier === 'guidance' &&
            (!project || lessonInProject(row, project)) && currentMethod(row, method));
}
