import { resolve } from 'node:path';
import type { DependencyAcquisitionRequest } from './acquisition-journal';
import { dependencyHash, sha256Pattern, supplyWait, type DependencyPolicy } from './dependency-policy';
import { privateDirectory, protectedBytes } from './protected-files';

export interface DependencyAcquisitionApproval {
    version: 1;
    requestId: string;
    nonce: string;
    supplyAuthority: string;
    issuedAt: string;
    expiresAt: string;
}

/** The Office never writes this grant. The externally approved actor brings its exact protected-file digest. */
export function readAcquisitionApproval(root: string, request: DependencyAcquisitionRequest, expectedDigest: string,
    policy: DependencyPolicy, now: Date): DependencyAcquisitionApproval {
    if (!sha256Pattern.test(expectedDigest)) return supplyWait('acquisition', 'The exact acquisition approval digest is required');
    const directory = privateDirectory(resolve(root, 'acquisition-approvals'));
    const bytes = protectedBytes(resolve(directory, `${request.id}.json`), 64 * 1024);
    if (dependencyHash(bytes) !== expectedDigest)
        return supplyWait('policy', 'The acquisition approval changed or was withdrawn');
    let grant: DependencyAcquisitionApproval;
    try { grant = JSON.parse(bytes.toString('utf8')) as DependencyAcquisitionApproval; }
    catch { return supplyWait('policy', 'The protected acquisition approval is malformed'); }
    const issued = Date.parse(grant?.issuedAt), expires = Date.parse(grant?.expiresAt);
    if (grant?.version !== 1 || grant.requestId !== request.id ||
        typeof grant.nonce !== 'string' || !sha256Pattern.test(grant.nonce) || grant.supplyAuthority !== policy.supplyAuthority ||
        !(Date.parse(request.observedAt) <= issued && issued <= now.getTime() && now.getTime() < expires && expires <= Date.parse(policy.expiresAt)))
        return supplyWait('policy', 'The protected acquisition approval no longer matches the exact request and supply authority');
    return grant;
}
