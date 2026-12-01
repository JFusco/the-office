import { z } from 'zod';
import type { MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import { HOST_ENVIRONMENT, type QualificationEnvironment } from '../../workers/launch-qualification';
import { assertDependencyPolicyCurrent, assertSupplyPolicyDispatchCurrent } from '../dependencies/proposal-supply';
import { acceptanceHold } from './attempt';
import { readVerificationPolicy } from '../verification/policy';
import { assertRoleQualification } from './role-qualification';
import { enrollmentExists, protectedInput } from './protected-input';

const digest = z.string().regex(/^[0-9a-f]{64}$/);
const enrollment = z.object({
    version: z.literal(2), project: z.literal('cms-field-vocabulary'), repository: z.literal('JFusco/cms-field-vocabulary'),
    state: z.enum(['approved', 'withdrawn']), policyDigest: digest, qualificationDigest: digest,
}).strict();
function currentEnrollment(store: Store) {
    const record = enrollment.parse(JSON.parse(protectedInput(store.dataRoot, ['enrollment.json']).toString()));
    if (record.state !== 'approved' || record.project !== store.project.id || record.repository !== store.project.repository)
        return acceptanceHold('CMS v2 acceptance enrollment is withdrawn or belongs to a different project');
    return record;
}

/** Only a new eligible weekly run selects a policy. Saved runs always keep their recorded version. */
export function admittedMaintenanceVersion(store: Store, weekly: boolean): Pick<MaintenanceRun, 'publicationVersion' | 'acceptancePolicy' | 'acceptanceQualification'> {
    if (!weekly || store.project.id !== 'cms-field-vocabulary') return {};
    if (!enrollmentExists(store.dataRoot)) {
        if (store.state.maintenance?.runs.some(run => run.publicationVersion === 2))
            return acceptanceHold('Previously selected CMS v2 enrollment is missing');
        return {};
    }
    const current = currentEnrollment(store);
    return { publicationVersion: 2, acceptancePolicy: current.policyDigest, acceptanceQualification: current.qualificationDigest };
}

export function assertAcceptancePolicy(store: Store, run: MaintenanceRun, environment: QualificationEnvironment = HOST_ENVIRONMENT) {
    const selected = currentEnrollment(store);
    if (run.publicationVersion !== 2 || selected.policyDigest !== run.acceptancePolicy || selected.qualificationDigest !== run.acceptanceQualification) return acceptanceHold('The CMS v2 policy changed since admission');
    const bytes = protectedInput(store.dataRoot, ['verification', selected.policyDigest + '.json'], selected.policyDigest);
    const base = z.object({ base: z.string().regex(/^[a-f0-9]{40}$/) }).parse(JSON.parse(bytes.toString())).base;
    const policy = readVerificationPolicy(store.dataRoot, selected.policyDigest, base, [store.project.repo]);
    const supply = assertDependencyPolicyCurrent(store, selected.policyDigest);
    const times = assertRoleQualification(store, selected, environment, supply.nativeRequired);
    return { ...selected, ...times, supply, editorWatch: policy.editorWatch };
}

export type PolicyStamp = ReturnType<typeof assertAcceptancePolicy>;

/** Check the selected epoch and sample trusted time after expensive content, QA and claim readbacks. */
export function assertDispatchPolicy(store: Store, run: MaintenanceRun, stamp: PolicyStamp, supplyExpires = Infinity) {
    const supplyPolicyExpires = assertSupplyPolicyDispatchCurrent(store, stamp.policyDigest, stamp.supply);
    const current = currentEnrollment(store);
    const now = store.clock.now().getTime();
    if (current.qualificationDigest !== stamp.qualificationDigest || current.policyDigest !== stamp.policyDigest ||
        current.policyDigest !== run.acceptancePolicy || current.qualificationDigest !== run.acceptanceQualification || !(stamp.validFrom <= now && now < Math.min(stamp.expires, supplyPolicyExpires, supplyExpires)))
        return acceptanceHold('The selected maintenance authority changed or expired before dispatch');
}

export function v2ChainRefusal(store: Store, run: MaintenanceRun, environment: QualificationEnvironment = HOST_ENVIRONMENT,
    candidate?: () => number): string | undefined {
    if (run.publicationVersion !== 2) return;
    try {
        const stamp = assertAcceptancePolicy(store, run, environment);
        const expiry = candidate?.() ?? Infinity;
        assertDispatchPolicy(store, run, stamp, expiry);
    } catch (error) { return 'CMS v2 requires current QA, lifecycle and dependency qualification: ' + (error as Error).message; }
}
