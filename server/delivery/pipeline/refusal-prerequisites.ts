import type { Prerequisite, TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { PrerequisitesSchema, validatePrerequisites, type DependencyStores } from './dependencies';

/** Prove that the configured provider can observe this condition, including the exact local record for a job. */
export function dependencyKey(dependency: Prerequisite, stores: DependencyStores): string {
    const { target, condition } = dependency, store = stores.get(target.projectId);
    if (!store || store.project.id !== target.projectId) throw new Error('Prerequisite project is unavailable');
    let id = target.id;
    if (condition === 'job-completed') {
        const matches = target.kind === 'delivery'
            ? store.state.coordination?.jobs?.filter(job => job.id === id || job.key === id)
            : target.kind === 'maintenance' ? store.state.maintenance?.runs.filter(run => run.id === id) : [];
        if (matches?.length !== 1) throw new Error('Prerequisite must identify exactly one delivery or maintenance run');
        id = matches[0].id;
    } else if (store.project.provider === 'github') {
        const kind = condition === 'pr-merged' ? 'pr' : 'issue';
        const number = kind === 'pr' ? /^(?:pr:)?([1-9]\d*)$/.exec(id) : /^(?:GH-|issue:)?([1-9]\d*)$/.exec(id);
        if (target.kind !== kind || !number || !Number.isSafeInteger(Number(number[1]))) throw new Error('Invalid GitHub prerequisite target');
        id = number[1];
    } else if (target.kind !== 'issue' || condition !== 'issue-closed' || !/^[A-Z][A-Z0-9_]+-[1-9]\d*$/.test(id)) {
        throw new Error('The configured work-item reader cannot establish this prerequisite');
    }
    return JSON.stringify([target.projectId, target.kind, id, condition]);
}

export function refusalPrerequisites(store: Store, job: TicketJob, existing: Prerequisite[], proposed: Prerequisite[], stores: DependencyStores) {
    if (stores.get(store.project.id) !== store) throw new Error('The current delivery project is unavailable');
    const proposal = PrerequisitesSchema.parse(proposed);
    if (!proposal?.length) throw new Error('No structured prerequisite was supplied');
    const combined = [...existing], keys = new Set(existing.map(dep => dependencyKey(dep, stores)));
    for (const dependency of proposal) {
        const key = dependencyKey(dependency, stores);
        if (!keys.has(key)) { combined.push(dependency); keys.add(key); }
    }
    PrerequisitesSchema.parse(combined);
    const invalid = validatePrerequisites(combined, { projectId: store.project.id, kind: 'delivery', id: job.id }, stores, true);
    if (invalid) throw new Error(invalid);
    return combined;
}
