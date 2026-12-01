import { resolve } from 'node:path';
import { dependencyHash, supplyWait } from './dependency-policy';
import { offlineRuntimeClosureDigest, type OfflineDependencyQualification } from './offline-dependency-runner';
import { privateDirectory, protectedBytes } from './protected-files';

export const offlineDependencyControls = [
    'authorized-read', 'private-write', 'denied-network', 'denied-local-endpoints', 'denied-real-repository',
    'denied-ambient-home-cache', 'denied-credentials', 'denied-office-data', 'denied-unrelated-paths', 'denied-shared-write',
] as const;
const materializeListingControls = [
    'pinned-node-started', 'descendant-listed-root-names', 'protected-child-read-denied', 'protected-subdirectory-list-denied',
] as const;

export interface OfflineDependencyControlReceipt {
    version: 1;
    qualification: OfflineDependencyQualification['role'];
    policyDigest: string;
    closureDigest: string;
    observedAt: string;
    operator: string;
    outcome: 'passed';
    controls: Record<typeof offlineDependencyControls[number], 'passed'>;
    startupDirectoryRead?: {
        scope: 'literal-root-names-process-tree';
        observations: Record<typeof materializeListingControls[number], 'passed'>;
    };
}

export function verifyOfflineDependencyReceipt(root: string, qualification: OfflineDependencyQualification, capability: unknown, now: number) {
    const directory = privateDirectory(resolve(root, 'qualification-receipts'));
    const contents = protectedBytes(resolve(directory, `${qualification.controlReceipt}.json`), 64 * 1024);
    if (dependencyHash(contents) !== qualification.controlReceipt)
        return supplyWait('policy', 'The offline dependency control receipt differs from its exact qualification pin');
    let receipt: OfflineDependencyControlReceipt;
    try { receipt = JSON.parse(contents.toString('utf8')) as OfflineDependencyControlReceipt; }
    catch { return supplyWait('policy', 'The offline dependency control receipt is unreadable'); }
    const observed = Date.parse(receipt?.observedAt);
    const listing = receipt?.startupDirectoryRead;
    if (listing?.scope !== qualification.startupDirectoryRead || listing !== undefined &&
        (!qualification.startupDirectoryRead || qualification.role !== 'materialize' ||
            materializeListingControls.some(control => listing?.observations?.[control] !== 'passed')))
        return supplyWait('policy', 'The stock install lacks controls for its exact process-tree root listing');
    if (receipt?.version !== 1 || receipt.qualification !== qualification.role || receipt.policyDigest !== qualification.policyDigest ||
        receipt.closureDigest !== offlineRuntimeClosureDigest(qualification, capability) || receipt.outcome !== 'passed' ||
        typeof receipt.operator !== 'string' || !receipt.operator.trim() || !(observed <= now) ||
        !receipt.controls || offlineDependencyControls.some(control => receipt.controls[control] !== 'passed'))
        return supplyWait('policy', 'The offline role lacks independently retained controls for the exact runner binding');
}
