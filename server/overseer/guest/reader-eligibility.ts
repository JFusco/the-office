import type { ReaderAuthentication } from '../reader-profiles';
import { profileEligibility, READER_PROFILES, type EffectiveEvidence, type Eligibility } from '../sandbox-qualification';
import type { Provider } from './battery/cases';
import type { RequirementResult } from './battery/requirement-results';
import { guestIdentity, guestProviderIdentity, type GuestIdentity, type GuestProviderIdentity } from './guest-identity';
import { compareGuestIdentity, compareGuestProvider, type GuestInnerReceipt, type GuestOuterReceipt } from './guest-receipt';
import { guestRequirementResults, type QualificationInventory } from './qualification-evidence';

export interface VmReaderSelection {
    readonly identity: GuestIdentity;
    readonly provider: GuestProviderIdentity;
    readonly authentication: ReaderAuthentication;
    readonly receipt: string;
}

export interface ResolvedGuestQualification {
    readonly version: 1;
    readonly outer: GuestOuterReceipt<QualificationInventory>;
    readonly inner: GuestInnerReceipt<{ readonly receipt: string; readonly effective?: Partial<EffectiveEvidence> }>;
}

/** The source verifies the receipt, trusts its observer and supplies measurements for this selection. */
export type ResolveGuestQualification = (reference: string, provider: Provider) => ResolvedGuestQualification | null;

export type ReaderEligibility = Eligibility
    | { eligible: false; reason: 'backend-unavailable' | 'invalid-evidence'; field?: string }
    | { eligible: false; reason: 'requirements-unmet'; requirements: readonly RequirementResult[] };

const AUTHENTICATION = { claude: 'claude-token-environment', codex: 'codex-file-store' } as const;
type Input =
    | { readonly backend: 'srt-seatbelt'; readonly legacy: Readonly<Parameters<typeof profileEligibility>> }
    | { readonly backend: 'linux-vm'; readonly vm: VmReaderSelection; readonly resolve: ResolveGuestQualification };

/** Offline decision only. Step 7 owns the trusted evidence source and runner entry points. */
export function evaluateReaderEligibility(input: Input): ReaderEligibility {
    try {
        if (input.backend === 'srt-seatbelt') {
            const [, , , outer, inner] = input.legacy;
            for (const receipt of [outer, inner]) {
                if (receipt && 'backend' in receipt && receipt.backend !== undefined && receipt.backend !== input.backend) {
                    return { eligible: false, reason: 'invalid-evidence', field: 'backend' };
                }
            }
            return profileEligibility(...input.legacy);
        }
        if (input.backend !== 'linux-vm') return { eligible: false, reason: 'backend-unavailable' };
        const selection = input.vm;
        const guest = guestIdentity(selection.identity), provider = guestProviderIdentity(selection.provider);
        const profile = READER_PROFILES[provider.provider];
        if (!guest.root.readOnly) return { eligible: false, reason: 'invalid-evidence', field: 'root.readOnly' };
        if (guest.initrd === null) return { eligible: false, reason: 'invalid-evidence', field: 'initrd' };
        if (selection.authentication !== AUTHENTICATION[provider.provider]) {
            return { eligible: false, reason: 'invalid-evidence', field: 'authentication' };
        }

        const proof = input.resolve(selection.receipt, provider.provider);
        if (!proof || proof.version !== 1 || proof.outer.backend !== 'linux-vm' || proof.inner.backend !== 'linux-vm' ||
            proof.inner.profile !== profile.id || proof.outer.qualification.receipt !== selection.receipt ||
            proof.inner.qualification.receipt !== selection.receipt) return { eligible: false, reason: 'invalid-evidence' };

        for (const match of [
            compareGuestIdentity(proof.outer.identity, guest), compareGuestIdentity(proof.inner.identity, guest),
            compareGuestProvider(proof.inner.provider, provider),
        ]) {
            if (!match.matches) return { eligible: false, reason: 'invalid-evidence', field: match.field };
        }

        const results = guestRequirementResults(proof.outer.qualification, guest, provider);
        if (!results) return { eligible: false, reason: 'invalid-evidence' };

        const { restrictions, externalMcp, authentication } = proof.inner.qualification.effective ?? {};
        const requirements = results.map((result): RequirementResult => {
            if (result.result !== 'met') return result;
            const { key } = result;
            if (key === `RDR-SETTINGS:${provider.provider}`) {
                if (provider.provider === 'claude') {
                    if (!Array.isArray(externalMcp)) return { key, result: 'gap', because: ['effective external MCP inventory'] };
                    if (externalMcp.length !== 0) return { key, result: 'not-met', because: ['effective external MCP inventory'] };
                }
                if (!Array.isArray(restrictions) || !profile.requiredRestrictions.every(item => restrictions.includes(item))) {
                    return { key, result: 'gap', because: ['effective reader restrictions'] };
                }
            }
            if (key === `RDR-AUTH:${provider.provider}` && authentication !== selection.authentication) {
                return { key, result: typeof authentication === 'string' ? 'not-met' : 'gap', because: ['effective authentication'] };
            }
            return result;
        });
        return requirements.some(item => item.result !== 'met')
            ? { eligible: false, reason: 'requirements-unmet', requirements }
            : { eligible: true };
    } catch {
        return { eligible: false, reason: 'invalid-evidence' };
    }
}
