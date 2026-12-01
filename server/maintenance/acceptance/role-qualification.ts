import { z } from 'zod';
import type { Store } from '../../store/store';
import type { QualificationEnvironment } from '../../workers/launch-qualification';
import { acceptanceHold } from './attempt';
import { protectedInput } from './protected-input';

const digest = z.string().regex(/^[0-9a-f]{64}$/);
const roles = ['qa', 'lifecycle', 'supply'] as const;
const confined = ['sealed-input', 'private-output', 'network-working-control', 'endpoint-working-control', 'repo-denied', 'ambient-home-denied',
    'cache-denied', 'credentials-denied', 'office-data-denied', 'unrelated-path-denied', 'trusted-write-denied', 'network-denied', 'endpoint-denied'];
export const requiredAcceptanceControls = {
    qa: confined,
    lifecycle: [...confined, 'verified-package', 'native-compatibility'],
    supply: ['authenticated-metadata', 'locked-integrity', 'current-policy', 'cold-admission', 'lifecycle-disabled', 'origin-restricted'],
} as const;
const qualification = z.object({
    version: z.literal(2), project: z.string(), policyDigest: digest, build: digest,
    host: z.object({ hostname: z.string(), platform: z.string(), arch: z.string(), release: z.string() }).strict(),
    qualifiedAt: z.string().datetime(), expiresAt: z.string().datetime(),
    roles: z.array(z.object({ role: z.enum(roles), evidenceDigest: digest }).strict()).length(roles.length),
}).strict();
const receipt = z.object({
    role: z.enum(roles), policyDigest: digest, build: digest, controls: z.array(z.object({
        id: z.string(), passed: z.literal(true), evidence: digest, pairedWith: z.string().optional(),
    }).strict()),
}).strict();

/** Read the original signed-off packet, including the positive controls that made each denial meaningful. */
export function assertRoleQualification(store: Store, selection: { policyDigest: string; qualificationDigest: string }, environment: QualificationEnvironment, nativeRequired: boolean) {
    const load = (sha: string) => JSON.parse(protectedInput(store.dataRoot, ['qualification', sha + '.json'], sha).toString());
    const found = qualification.parse(load(selection.qualificationDigest)), now = store.clock.now().getTime(), host = environment.host();
    if (found.project !== store.project.id || found.policyDigest !== selection.policyDigest || found.build !== environment.build?.() ||
        !(Date.parse(found.qualifiedAt) <= now && now < Date.parse(found.expiresAt)) ||
        (Object.keys(found.host) as (keyof typeof host)[]).some(key => found.host[key] !== host[key]))
        return acceptanceHold('Independent v2 role qualification is stale or belongs to another policy, host or build');
    for (const role of roles) {
        const records = found.roles.filter(entry => entry.role === role);
        if (records.length !== 1) return acceptanceHold('The v2 qualification lacks a unique ' + role + ' receipt');
        const result = receipt.parse(load(records[0].evidenceDigest));
        if (result.role !== role || result.build !== found.build || result.policyDigest !== found.policyDigest)
            return acceptanceHold('The v2 qualification was issued for another role, build or policy');
        for (const id of requiredAcceptanceControls[role]) {
            if (id === 'native-compatibility' && !nativeRequired) continue;
            const matches = result.controls.filter(control => control.id === id);
            if (matches.length !== 1) return acceptanceHold('The v2 ' + role + ' qualification lacks one observation for ' + id);
            const [control] = matches;
            const positive = id === 'network-denied' ? 'network-working-control' : id === 'endpoint-denied' ? 'endpoint-working-control'
                : id === 'trusted-write-denied' ? 'private-output' : id.endsWith('-denied') ? 'sealed-input' : undefined;
            if (positive && control.pairedWith !== positive) return acceptanceHold('The v2 denial lacks its corresponding working control');
            protectedInput(store.dataRoot, ['qualification', 'evidence', control.evidence], control.evidence);
        }
    }
    return { validFrom: Date.parse(found.qualifiedAt), expires: Date.parse(found.expiresAt) };
}
