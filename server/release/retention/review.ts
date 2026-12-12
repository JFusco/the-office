import { realpathSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { canonical } from '../../incidents/canonical-json';
import { checkRestore } from '../check-restore';
import { releasePaths } from '../release-paths';
import { previewRetention } from './preview';
import { fingerprint, type readInventory } from './read-inventory';
import type { RotationLock } from './rotation-lock';
import { completedDeployment, reviewDependencies } from './review-dependencies';

export interface VerifiedSet {
    operation: string;
    inventorySha256: string;
    deploymentSha256: string;
    layout: string;
    at: string;
    bytes: number;
}

export function prove(root: string, set: ReturnType<typeof readInventory>,
    directory = join(releasePaths(root).backups, set.operation)): VerifiedSet | null {
    if (!set.local || !set.deployed || set.gaps !== 0) return null;
    const { operation, inventorySha256, layout, at, bytes } = set;
    try {
        const deploymentSha256 = completedDeployment(root, operation, inventorySha256);
        const result = checkRestore({ directory });
        if (result.status === 'verified' && result.operation === operation && result.inventorySha256 === inventorySha256)
            return { operation, inventorySha256, deploymentSha256, layout, at, bytes };
    } catch { /* A missing or unrecognizable input excludes this set. */ }
    return null;
}

/** A read-only review. Keep the newest verified example of each layout even if the latest deployments cannot be restored. */
export function reviewRetention(root: string, now: Date, rotation?: RotationLock) {
    const preview = previewRetention(root, now, rotation);
    const { policy, previewSha256 } = preview;
    const holds = [...preview.holds];
    const kept: { operation: string; reasons: string[] }[] = [];
    const candidates: { target: VerifiedSet; survivor: VerifiedSet }[] = [];
    const survivors = new Map<string, VerifiedSet>();
    const possible = preview.sets.some(set => set.disposition === 'needs-review' && set.local && set.gaps === 0);
    let dependencies = new Set<string>();
    if (possible && !holds.length) {
        try { dependencies = reviewDependencies(root); }
        catch { holds.push('dependencies-unavailable'); }
    }
    const ordered = [...preview.sets].sort((a, b) => Date.parse(b.at) - Date.parse(a.at)
        || (a.operation > b.operation ? -1 : a.operation < b.operation ? 1 : 0));
    for (const set of ordered) {
        const { operation, layout } = set;
        const reasons = [...set.reasons];
        if (set.version === 2 && !set.local) reasons.push('different-source-root');
        if (set.gaps !== 0) reasons.push(...set.exclusions);
        if (dependencies.has(operation)) reasons.push('incident-or-deployment');
        const survivor = survivors.get(layout);
        if (!holds.length && possible && set.local && set.gaps === 0 && set.deployed && Date.parse(set.at) <= now.getTime()
            && !dependencies.has(operation) && (!survivor || !reasons.length)) {
            const proven = prove(root, set);
            if (!proven) reasons.push('recovery-or-deployment-unverified');
            else if (!survivor) {
                survivors.set(layout, proven);
                reasons.push('newest-verified-layout');
            } else {
                candidates.push({ target: proven, survivor });
                continue;
            }
        }
        kept.push({ operation, reasons: reasons.length ? reasons : ['review-held'] });
    }
    if (candidates.length) {
        try {
            if (previewRetention(root, now, rotation).previewSha256 !== previewSha256 || !isDeepStrictEqual(dependencies, reviewDependencies(root)))
                holds.push('inputs-changed');
        } catch { holds.push('dependencies-unavailable'); }
        if (holds.length) for (const { target } of candidates.splice(0)) kept.push({ operation: target.operation, reasons: ['review-held'] });
    }
    const review = { version: 1 as const, policy, rootSha256: fingerprint(realpathSync(root)), previewSha256, holds, kept, candidates };
    return { ...review, reviewSha256: fingerprint(canonical(review)) };
}

export type RetentionReview = ReturnType<typeof reviewRetention>;
