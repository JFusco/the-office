import { dashboardBlock, dashboardDisposition } from '../../delivery/intake/dependency-bots/dashboard-identity';
import { activeEffectId } from '../../delivery/harness/effect';
import { readBackOrThrow } from '../../delivery/harness/read-retry';
import { isDeepStrictEqual } from 'node:util';
import { maintenanceEffect, maintenanceEffectBase, ownershipRefusal, type MaintenanceOwner } from '../publication/maintenance-effect';
import { readRepairIssue } from './repair-ownership';
import type { Store } from '../../store/store';
import type { EffectIntent, BrainFollowupRouting } from '../../../src/shared';
import type { Execute } from '../../delivery/board/project-graphql';

type Issue = NonNullable<BrainFollowupRouting['issue']>;
type LegacyAssignment = { add: string[]; keep: string[] };
const logins = (value: unknown): value is string[] => Array.isArray(value) && value.every(login => typeof login === 'string' && !!login);

export function legacyRepairAssignment(store: Store, runId: string, issue: Issue, effect: Readonly<EffectIntent>) {
    const key = `assign:${issue.number}`, base = maintenanceEffectBase(runId, 'followup', key);
    const payload = effect.payload as Partial<LegacyAssignment> | null;
    if (!payload || !logins(payload.add) || payload.add.length !== 1 || !logins(payload.keep) ||
        effect.id !== activeEffectId(store, base) || effect.operation !== 'github-issue-assign' ||
        effect.work.kind !== 'maintenance' || effect.work.projectId !== store.project.id || effect.work.id !== runId ||
        effect.attemptId !== runId || effect.authorization !== 'office-harness' || effect.target !== issue.url ||
        !isDeepStrictEqual(effect.expectedState, { key })) return;
    return { add: payload.add, keep: payload.keep };
}

export function recordedLegacyAssignment(store: Store, runId: string, issue: Issue) {
    const id = activeEffectId(store, maintenanceEffectBase(runId, 'followup', `assign:${issue.number}`));
    const effect = store.getEffect(id);
    if (!effect) return;
    const payload = legacyRepairAssignment(store, runId, issue, effect);
    if (!payload) throw new Error(`The original assignment for GH-${issue.number} has no matching saved intent`);
    return { effect, payload };
}

export async function readBackLegacyRepairAssignment(store: Store, execute: Execute, issue: Issue, payload: LegacyAssignment, createAuthor?: string) {
    const current = await readRepairIssue(store, execute, issue);
    if (createAuthor && current.live.user?.login !== createAuthor) return null;
    return [...payload.add, ...payload.keep].every(login => current.logins.includes(login)) ? { assignees: current.logins } : null;
}

/** A still-prepared historical write keeps its old payload. An attempted one keeps its original read-back. */
export async function settleLegacyAssignment(store: Store, execute: Execute, owner: MaintenanceOwner, issue: Issue, payload: LegacyAssignment, createAuthor?: string) {
    const readBack = async () => {
        const result = await readBackLegacyRepairAssignment(store, execute, issue, payload, createAuthor);
        const refusal = ownershipRefusal(store, owner);
        if (refusal) throw new Error(refusal);
        return result;
    };
    await maintenanceEffect(store, owner, {
        key: `assign:${issue.number}`, operation: 'github-issue-assign', target: issue.url, payload,
        guard: async () => {
            const current = await readRepairIssue(store, execute, issue, createAuthor);
            const repository = store.project.repository;
            const excluded = dashboardBlock(repository, `GH-${issue.number}`, dashboardDisposition(repository, current.live));
            if (excluded) throw new Error(excluded);
            if (!isDeepStrictEqual(current.logins, [...payload.keep].sort())) throw new Error(`#${issue.number} changed owners before the assignment`);
        },
        dispatch: async () => {
            await execute('gh', ['api', `repos/${store.project.repository}/issues/${issue.number}/assignees`, '--method', 'POST', '--input', '-'],
                { cwd: store.project.repo, input: JSON.stringify({ assignees: payload.add }), timeout: 60000 });
            return readBackOrThrow(readBack, `Assignment of #${issue.number}`);
        },
        readBack,
    });
}
