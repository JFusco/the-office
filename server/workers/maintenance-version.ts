import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, Role } from '../../src/shared';
import type { Store } from '../store/store';
import { LaunchQualificationRefusal } from './launch-qualification';
import { policyId, providerFor, type MaintenanceEnrollment, type MaintenanceLaunchPolicy } from './maintenance-launch';

const stages = {
    'vendor-review': { role: 'pm', kind: 'reader' },
    'proposal-issue': { role: 'developer', kind: 'reader' },
    'proposal-plan': { role: 'developer', kind: 'reader' },
    'proposal-plan-review': { role: 'lead', kind: 'reader' },
    proposal: { role: 'developer', kind: 'editor' },
    'proposal-review': { role: 'lead', kind: 'reader' },
    'package-verification': { role: 'qa', kind: 'checks' },
    'browser-verification': { role: 'qa', kind: 'checks' },
    'draft-pr': { role: 'developer', kind: 'reader' },
} as const;

export const enrolledMaintenanceStage = (stage: string): boolean => Object.hasOwn(stages, stage);
const SHA256 = /^[a-f0-9]{64}$/;
const CMS_PROJECT = 'cms-field-vocabulary';

export function maintenanceEnrollment(projectId: string, run: Pick<MaintenanceRun, 'publicationVersion' | 'acceptancePolicy' | 'id'>): MaintenanceEnrollment | undefined {
    if (projectId === CMS_PROJECT && run.publicationVersion === 2 && run.acceptancePolicy && SHA256.test(run.acceptancePolicy))
        return { projectId, runId: run.id, policySha256: run.acceptancePolicy };
}

/** One v2 stage, role and launch policy, shared by live admission and offline original-session read-back. */
export function maintenanceVersionMatches(projectId: string, run: Pick<MaintenanceRun, 'publicationVersion' | 'acceptancePolicy' | 'id'>,
    stage: string, role: Role, policy: MaintenanceLaunchPolicy): boolean {
    const expected = stages[stage as keyof typeof stages], enrollment = maintenanceEnrollment(projectId, run);
    if (!expected || !enrollment || policy.version !== 2 || !isDeepStrictEqual(policy.enrollment, enrollment)
        || expected.role !== role || expected.kind !== policy.kind || !!policy.browser !== (stage === 'browser-verification')) return false;
    if (policy.kind === 'editor') return policy.isolation === 'private' && !!policy.attemptId && Array.isArray(policy.registry) && policy.registry.length === 0;
    return policy.isolation === undefined && policy.registry === undefined && policy.attemptId === undefined && policy.source === undefined
        && (policy.kind === 'checks' ? !!policy.candidate : policy.candidate === undefined);
}

/** Refuse mixed, unknown and weaker weekly launch routes before starting any provider work. */
export function assertMaintenanceVersion(store: Pick<Store, 'project' | 'state'>, requestId: string | undefined, stage: string, role: Role,
    policy: MaintenanceLaunchPolicy | undefined): void {
    const runs = store.state.maintenance?.runs.filter(entry => entry.id === requestId) ?? [];
    const run = runs.length === 1 ? runs[0] : undefined;
    if (enrolledMaintenanceStage(stage) && (runs.length > 1 || run?.publicationVersion !== undefined && ![1, 2].includes(run.publicationVersion)))
        throw new LaunchQualificationRefusal(stage, 'maintenance-v2-route', 'the maintenance run or publication version is ambiguous or unsupported');
    if (policy?.version === 2 || run?.publicationVersion === 2 && (policy || enrolledMaintenanceStage(stage))) {
        if (store.project.repository === 'JFusco/cms-field-vocabulary' && run && policy
            && maintenanceVersionMatches(store.project.id, run, stage, role, policy)) return;
        throw new LaunchQualificationRefusal(stage, 'maintenance-v2-route', 'the worker is not bound to its enrolled run and exact v2 route');
    }
    if (policy && (policy.version !== 1 || policy.enrollment !== undefined || policy.attemptId !== undefined || run?.publicationVersion !== undefined && run.publicationVersion !== 1))
        throw new LaunchQualificationRefusal(stage, policyId(providerFor(role), policy), 'the maintenance launch policy version is unsupported or mixed');
}
