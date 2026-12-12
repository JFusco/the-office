import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readActiveRelease } from '../active-release';
import { deployLockPath } from '../deploy-lock';
import { deployPaths } from '../deploy-paths';
import { releasePaths } from '../release-paths';
import { deploymentName, fingerprint, readInventory, readManifestBytes } from './read-inventory';
import type { RotationLock } from './rotation-lock';
import { keepPeriods, policy } from './keep-periods';

/** A planning ceiling, never an approval list. No database is opened or lock acquired. */
export function previewRetention(root: string, now: Date, rotation?: RotationLock) {
    const { backups } = releasePaths(root), paths = deployPaths(root);
    if (!lstatSync(backups).isDirectory() || !lstatSync(paths.directory).isDirectory()) throw Error('Expected backup and deployment directories');
    const unknown: string[] = [], incomplete: string[] = [], holds: string[] = [];
    const incompleteDigests: Record<string, string> = {};
    const stagingPrefix = '.staging-';
    const listed = readdirSync(backups).sort().flatMap(entry => {
        const staged = entry.startsWith(stagingPrefix);
        const operation = staged ? entry.slice(stagingPrefix.length) : entry;
        if (!deploymentName.test(operation)) { unknown.push(entry); return []; }
        const directory = join(backups, entry);
        let raw: ReturnType<typeof readManifestBytes> | undefined;
        try {
            raw = readManifestBytes(directory, operation);
            if (!staged) return [readInventory(root, directory, operation, raw)];
        } catch { /* Unreadable or invalid inventories stay incomplete. */ }
        if (raw) incompleteDigests[entry] = fingerprint(raw);
        incomplete.push(entry);
        return [];
    });
    if (incomplete.length) holds.push('incomplete-deployment-inventory');
    if (lstatSync(paths.stop, { throwIfNoEntry: false })) holds.push('deployment-stop');
    const lock = deployLockPath(root);
    if (rotation) rotation.check(root);
    else if ([lock, lock + '.reclaim'].some(file => lstatSync(file, { throwIfNoEntry: false }))) holds.push('deployment-lock');
    const activeFile = lstatSync(releasePaths(root).active, { throwIfNoEntry: false });
    const active = activeFile?.isFile() && activeFile.nlink === 1 ? readActiveRelease(root) : null;
    if (!active || !listed.some(set => set.operation === active.operation && set.deployed)) holds.push('unknown-active-release');
    const retained = keepPeriods(listed, now);
    const sets = listed.map(set => {
        const reasons = retained.get(set.operation) || [];
        if (set.operation === active?.operation) reasons.push('active-release');
        const exclusions = set.gaps === null ? ['legacy-unverified'] : set.gaps ? ['recovery-gaps'] : ['restore-unverified'];
        return { ...set, reasons, exclusions, disposition: reasons.length ? 'keep' : 'needs-review' };
    });
    const sum = (rows: typeof sets) => rows.reduce((total, set) => total + set.bytes, 0);
    const review = sets.filter(row => row.disposition === 'needs-review');
    const preview = { policy, holds, unknown, incomplete, incompleteDigests, logicalBytes: sum(sets), reviewBytes: sum(review), eligibleBytes: 0, sets,
        requiredChecks: ['restore-proof', 'incident-and-deployment-dependencies', 'operator-approval'] };
    return { reviewOnly: true, previewSha256: fingerprint(JSON.stringify(preview)), ...preview };
}
