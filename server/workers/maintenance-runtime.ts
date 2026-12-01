import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { digest, sha } from '../store/readback-evidence';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from './claude';
import { maintenanceInvocation, type MaintenanceInvocation } from './maintenance-invocation';
import { maintenanceRoots } from './qualification/policy-templates';
import { ISOLATED_EDITOR_V2, policyId, type MaintenanceLaunchPolicy } from './maintenance-launch';
import { LaunchQualificationRefusal, type QualificationEnvironment } from './launch-qualification';
import { unenforceableRefusal } from './qualification/unenforceable-policies';
import { V2LaunchProof } from './maintenance-launch-proof';
import type { Store } from '../store/store';
import type { Role } from '../../src/shared';
import type { EditorNativeCommandBinding, EditorNativeObserver } from './editor-native-observation';

/** What a #612 maintenance launch adds to `WorkerRuntime.run`: its explicit policy and, for an editor or checks worker, its fresh private scratch. */
export interface MaintenanceLaunchInput {
    policy: MaintenanceLaunchPolicy;
    scratch?: string;
    assertCurrent?: () => void;
    nativeObserver?: EditorNativeObserver;
}

/** The admitted editor invocation alone carries the in-memory supervisor into the native command. */
export function maintenanceEditorObserver(maintenance: MaintenanceLaunchInput | undefined, invocation: Pick<MaintenanceInvocation, 'policyId'> | undefined,
    stage: string | undefined, role: Role, workerId: string): EditorNativeCommandBinding | undefined {
    if (!maintenance?.nativeObserver || invocation?.policyId !== ISOLATED_EDITOR_V2 || stage !== 'proposal' || role !== 'developer') return undefined;
    return { workerId, observer: maintenance.nativeObserver };
}

/** The policy a maintenance worker's `assignment.json` records beside its historical capability profile. */
export const maintenanceAssignment = (maintenance: MaintenanceLaunchInput | undefined, claude: boolean) =>
    maintenance ? { maintenancePolicy: { ...maintenance.policy, id: policyId(claude ? 'claude' : 'codex', maintenance.policy), scratch: maintenance.scratch || null } } : {};

/**
 * Refuses a maintenance launch whose policy this build cannot enforce, before anything starts for it: no model-route
 * helper, briefing or provider (`unenforceable-policies.ts`). Launch admission checks the same list again.
 */
export function refuseUnenforceable(stage: string, claude: boolean, maintenance: MaintenanceLaunchInput | undefined, environment: QualificationEnvironment): void {
    if (!maintenance) return;
    const policy = policyId(claude ? 'claude' : 'codex', maintenance.policy), blocked = unenforceableRefusal(policy, environment.unenforceable);
    if (blocked) throw new LaunchQualificationRefusal(stage, policy, blocked);
}

/**
 * The qualified invocation of one maintenance worker, built from its template and admitted by its host record
 * (`maintenance-invocation.ts`), with the admitted launch retained in the session directory. Throws
 * `LaunchQualificationRefusal` before anything starts.
 */
interface QualifiedLaunchInput { store: Store; dir: string; id: string; stage: string; claude: boolean; maintenance: MaintenanceLaunchInput; schema: string; schemaPath: string;
    route?: { model: string; effort: string }; environment: QualificationEnvironment }

function currentInvocation(input: QualifiedLaunchInput): MaintenanceInvocation {
    if (input.maintenance.policy.version === 2) {
        if (!input.maintenance.assertCurrent) throw new LaunchQualificationRefusal(input.stage, 'maintenance-v2-route', 'the v2 launch has no current enrollment guard');
        input.maintenance.assertCurrent();
    }
    return maintenanceInvocation({ dataRoot: input.store.dataRoot, stage: input.stage, provider: input.claude ? 'claude' : 'codex', policy: input.maintenance.policy, session: input.id,
        schema: input.schema, schemaPath: input.schemaPath, scratch: input.maintenance.scratch, route: input.route, roots: maintenanceRoots(), environment: input.environment });
}

/** Recheck after the account preflight and before spawning the original v2 worker. */
export function recheckQualifiedLaunch(input: QualifiedLaunchInput, admitted: MaintenanceInvocation): void {
    if (input.maintenance.policy.version !== 2) return;
    const current = currentInvocation(input);
    if (current.qualified.recordSha256 !== admitted.qualified.recordSha256 || digest(current.args) !== digest(admitted.args))
        throw new LaunchQualificationRefusal(input.stage, admitted.policyId, 'the launch changed after the original qualification was retained');
}

export function qualifiedLaunch(input: QualifiedLaunchInput): MaintenanceInvocation {
    const invocation = currentInvocation(input);
    let v2;
    if (input.maintenance.policy.version === 2) {
        v2 = V2LaunchProof.parse({ policySha256: digest(maintenanceAssignment(input.maintenance, input.claude).maintenancePolicy),
            build: input.environment.build?.(), schemaSha256: sha(input.schema),
            route: input.route ?? { model: DEVELOPER_MODEL, effort: DEVELOPER_EFFORT } });
        writeFileSync(resolve(input.dir, 'maintenance-qualification.json'), invocation.qualified.recordText, { mode: 0o600, flag: 'wx' });
    }
    writeFileSync(resolve(input.dir, 'maintenance-launch.json'), JSON.stringify({ workerId: input.id, stage: input.stage, policy: invocation.policyId, executable: invocation.qualified.executable,
        recordSha256: invocation.qualified.recordSha256, args: invocation.args, cwd: invocation.spawnCwd, at: input.store.clock.now().toISOString(), ...(v2 ? { v2 } : {}) }, null, 2), { mode: 0o600, flag: 'wx' });
    return invocation;
}
