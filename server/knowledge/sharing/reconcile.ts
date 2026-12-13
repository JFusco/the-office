import type { Lesson, OfficeKnowledge } from '../../../src/contracts/knowledge';
import type { Store } from '../../store/store';
import type { OfficeKnowledgeStore } from '../office-lessons';
import { methodKey } from '../outcomes/observed';
import { currentMethod, deliveryMethods, methods, type RegisteredMethod } from './methods';
import { committedProofs, independentPair } from './committed-proof';
import { versionKey, withholdVersions } from './eligible';

function withhold(stores: Store[], versions?: string[]) {
    if (!versions?.length) return;
    for (const { state } of stores)
        if (state.knowledge) withholdVersions(state.knowledge, versions);
}

/** A transaction can defer control and mirror writes even when another project's proof is committed. */
export function withholdCommittedFailures(stores: Store[]) {
    const versions = methods.filter(method => stores.some(store =>
        committedProofs(store, method).some(row => row.sharedFailure))).map(method => versionKey(method.registered));
    withhold(stores, versions);
}

/** Original Office approvals and their citations are never rewritten by the automatic path. */
function revise(office: OfficeKnowledge, stores: Store[], registry: RegisteredMethod[], at: string) {
    let changed = false;
    const stop = (item: Lesson, reason: 'invalid-check' | 'replaced') => {
        if (!item.automatic || item.status === 'retired') return;
        item.status = 'retired';
        item.retiredAt = item.updatedAt = at;
        item.retiredBy = 'harper';
        item.automatic.suspended = reason;
        item.revision++;
        changed = true;
    };
    for (const lesson of office.lessons)
        if (lesson.automatic && !registry.some(candidate => currentMethod(lesson, candidate))) stop(lesson, 'replaced');

    for (const method of registry) {
        const proofs = stores.flatMap(store => committedProofs(store, method));
        const key = versionKey(method.registered);
        if (proofs.some(row => row.sharedFailure) && !office.suspendedMethods?.includes(key)) {
            (office.suspendedMethods ??= []).push(key);
            changed = true;
        }
        const family = office.lessons.filter(item => item.checkedMethod?.family === method.registered.family);
        const existing = family.find(item => currentMethod(item, method));
        if (office.suspendedMethods?.includes(key)) {
            if (existing) stop(existing, 'invalid-check');
            continue;
        }
        // A later local contradiction or superseded receipt can invalidate one of the two supports.
        if (existing?.automatic && deliveryMethods.includes(method) &&
            !family.some(item => item.retiredBy === 'human') &&
            !office.lessons.some(item => !item.automatic && item.statement === method.statement &&
                item.when === method.when && item.check === method.check)) {
            const pair = independentPair(proofs);
            if (!pair.length) stop(existing, 'replaced');
            else if (existing.automatic.suspended === 'replaced' ||
                existing.status === 'active' && !existing.automatic.proofs.every(id => pair.includes(id))) {
                existing.automatic = { proofs: pair };
                existing.status = 'active';
                delete existing.retiredAt;
                delete existing.retiredBy;
                existing.revision++;
                existing.updatedAt = at;
                changed = true;
            }
        }
        if (existing || family.some(item => item.retiredBy === 'human') ||
            office.lessons.some(item => !item.automatic && item.statement === method.statement &&
                item.when === method.when && item.check === method.check)) continue;
        const pair = independentPair(proofs);
        if (!pair.length) continue;
        const id = 'verified-' + methodKey(method);
        if (office.lessons.some(item => item.id === id)) continue;
        office.lessons.push({
            id, scope: 'office', kind: 'process', status: 'active', tier: 'guidance', revision: 1,
            checkedStage: method.stage, checkedMethod: { ...method.registered }, automatic: { proofs: pair },
            stages: [method.purpose], paths: [], statement: method.statement, when: method.when,
            check: method.check, detail: '', evidence: [], sourceRetrospectiveId: '', createdAt: at, updatedAt: at,
        });
        changed = true;
    }
    return changed;
}

/** Project commits precede this step. Re-evaluate the local decision while holding the control lock.
 * Restart repeats only a missing step. A subsequent mirror failure requires no new promotion. */
export function reconcileMethods(control: OfficeKnowledgeStore, stores: Store[], registry = methods): boolean {
    if (stores.some(store => store.db?.isTransaction)) return false;
    const office = control.knowledge();
    if (!office.lessons.some(item => item.automatic) &&
        !stores.some(store => store.state.knowledge?.observedActions?.some(action => action.corroboration))) return false;
    const at = control.clock.now().toISOString();
    const next = structuredClone(office);
    if (!revise(next, stores, registry, at)) return false;
    // A committed contradiction takes effect in readers even if the control write fails.
    withhold(stores, next.suspendedMethods?.filter(key => !office.suspendedMethods?.includes(key)));
    return control.updateKnowledge(current => revise(current, stores, registry, at));
}
