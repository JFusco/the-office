import type { KnowledgeState } from '../../../src/contracts/knowledge';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';
import type { GitHubRun } from '../../../src/shared';
import { positiveProviderId } from '../../github/workflow-comparison';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { checkedProjectKey, lessonInProject } from '../lesson-for-project';
import { corroborationSource, methodKey } from '../outcomes/observed';
import { deliveryMethods, currentMethod, type RegisteredMethod } from './methods';
import { usableMethod } from './eligible';

export interface Support {
    id: string;
    repository: number;
    project: string;
    head: string;
    input: string;
    change: string;
    workflow: number;
    sharedFailure: boolean;
}

function current(knowledge: KnowledgeState, row: ObservedAction, method: RegisteredMethod) {
    const item = knowledge.lessons.find(lesson => lesson.id === row.lesson.id);
    if (!item || !currentMethod(item, method) || !lessonInProject(item, row.project) || item.status !== 'active') return false;
    // The promotion itself moves a new hypothesis forward by one revision. A later edit needs fresh proof.
    return item.revision === row.lesson.revision || (item.revision === row.lesson.revision + 1 &&
        knowledge.lessonHistory?.some(past => past.id === item.id && past.revision === row.lesson.revision &&
            past.status === 'active' && currentMethod(past, method) && lessonInProject(past, row.project) && past.tier !== item.tier));
}

function retained(knowledge: KnowledgeState, row: ObservedAction, method: RegisteredMethod) {
    const matches = (item: KnowledgeState['lessons'][number]) =>
        item.id === row.lesson.id && item.revision === row.lesson.revision &&
        currentMethod(item, method) && lessonInProject(item, row.project);
    return knowledge.lessons.some(matches) || knowledge.lessonHistory?.some(matches);
}

/** A bounded run list may have aged out the original. Only a conflicting observation removes its credit. */
function superseded(proof: NonNullable<ObservedAction['corroboration']>, runs: GitHubRun[]) {
    return runs.some(run => {
        if (run.id === proof.workflow) return run.head !== proof.head || run.attempt > proof.attempt ||
            run.attempt === proof.attempt && (run.status !== 'completed' || run.conclusion !== 'success');
        return proof.workflowId !== undefined && run.workflowId === proof.workflowId &&
            run.head === proof.head && run.id > proof.workflow;
    });
}

/** Save revocations with the provider inventory that established them. */
export function rememberSupersededProofs(store: Store, runs: GitHubRun[]) {
    const local = store.state.knowledge, project = checkedProjectKey(store.project);
    if (!local?.observedActions || !project) return;
    const revoked = new Set(local.supersededProofs);
    const count = revoked.size;
    for (const row of local.observedActions) {
        if (row.project === project && row.result === 'confirmed' && row.corroboration &&
            !revoked.has(row.id) && superseded(row.corroboration, runs)) revoked.add(row.id);
    }
    if (revoked.size > count) local.supersededProofs = [...revoked];
}

/** Do not read uncommitted evidence from the writer's own SQLite connection. Check both the durable
 * decision and any newer in-memory revocation before committing a second database. */
export function committedProofs(store: Store, method: RegisteredMethod): Support[] {
    const local = store.state.knowledge;
    const project = checkedProjectKey(store.project);
    if (!local?.observedActions?.some(item => item.corroboration?.family === method.registered.family) || !project ||
        !store.db?.isOpen || store.db.isTransaction) return [];
    const part = store.db.prepare("SELECT body FROM state_parts WHERE key='knowledge'").get();
    if (typeof part?.body !== 'string') return [];
    const saved: KnowledgeState = JSON.parse(part.body);
    const prior = store.db.prepare("SELECT json_extract(body, '$.runs') AS runs FROM state_parts WHERE key='github'").get();
    const runs: GitHubRun[] = typeof prior?.runs === 'string' ? JSON.parse(prior.runs) : [];
    const revoked = new Set([...(saved.supersededProofs ?? []), ...(local.supersededProofs ?? [])]);
    const key = methodKey(method), proofs: Support[] = [];
    const delivery = deliveryMethods.some(m => m.registered.family === method.registered.family);
    for (const row of saved.observedActions || []) {
        const proof = row.corroboration;
        if (delivery && (!row.delivery || row.delivery.head!==proof?.head || row.delivery.change!==proof.change)) continue;
        if (!proof || row.subject.kind !== 'job' || row.lesson.scope !== 'project' || row.project !== project ||
            row.method !== key || row.conditions !== method.when || row.action !== method.statement || row.check !== method.check ||
            row.stage !== method.stage || proof.family !== method.registered.family || proof.version !== method.registered.version ||
            !Number.isSafeInteger(proof.repository) || proof.repository < 1 || !Number.isSafeInteger(proof.workflow) || proof.workflow < 1 ||
            !Number.isSafeInteger(proof.attempt) || proof.attempt < 1 || !/^[a-f0-9]{40}$/.test(proof.head) ||
            !/^[a-f0-9]{64}$/.test(proof.change) || !/^[a-f0-9]{64}$/.test(row.inputSha256) || !/^[a-f0-9]{64}$/.test(row.resultSha256) ||
            (delivery ? row.delivery?.binding : row.source) !== corroborationSource(row.inputSha256, proof, row.resultSha256, row.lesson) ||
            row.id !== digest([project, row.subject, row.assignmentId, row.inputSha256, key]) ||
            !local.observedActions.some(live => live.id === row.id && digest(live) === digest(row))) continue;
        const sharedFailure = row.result === 'contradicted' && proof.failure === 'shared';
        if (sharedFailure) {
            if (!retained(saved, row, method) || !retained(local, row, method)) continue;
        } else if (row.result !== 'confirmed' || proof.failure || !positiveProviderId(proof.workflowId) ||
            !saved.enabled || !local.enabled || revoked.has(row.id) ||
            superseded(proof, runs) || superseded(proof, store.state.github?.runs ?? []) ||
            !current(saved, row, method) || !current(local, row, method) ||
            !usableMethod(saved, method, project) || !usableMethod(local, method, project) ||
            ![saved, local].every(k => k.lessons.some(l => l.id === row.lesson.id && l.tier === 'guidance'))) continue;
        proofs.push({ id: row.id, project, repository: proof.repository, head: proof.head, input: row.inputSha256, change: proof.change, workflow: proof.workflow, sharedFailure });
    }
    return proofs;
}

/** Count independent repositories and independent inputs. Searching for the pair avoids a greedy alias collision. */
export function independentPair(proofs: Support[]): string[] {
    const candidates = proofs.filter(row => !row.sharedFailure).sort((a, b) => a.id.localeCompare(b.id));
    for (const left of candidates) {
        const right = candidates.find(other => other.id !== left.id && other.repository !== left.repository &&
            other.project !== left.project && other.head !== left.head && other.input !== left.input &&
            other.change !== left.change && other.workflow !== left.workflow);
        if (right) return [left.id, right.id];
    }
    return [];
}
