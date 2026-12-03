import semver from 'semver';
import { parseDocument } from 'yaml';

/** The exact advisory applies to every resolution, including peer-qualified snapshots in pnpm v9. */
export function resolvedVersions(blob: string, name: string): string[] {
    if (!blob || Buffer.byteLength(blob) > 8 * 1024 * 1024) throw new Error('Incomplete dependency lockfile.');
    const doc = parseDocument(blob, { uniqueKeys: true });
    if (doc.errors.length || doc.warnings.length) throw new Error('Ambiguous dependency lockfile.');
    const lock = doc.toJS({ maxAliasCount: 0 });
    if (lock?.lockfileVersion !== '9.0') throw new Error('Unsupported pnpm lockfile version.');
    function resolutions(section: unknown) {
        if (!section || typeof section !== 'object' || Array.isArray(section)) throw new Error('Missing dependency resolutions.');
        const versions = new Set<string>();
        for (const key of Object.keys(section)) {
            if (!key.startsWith(name + '@')) continue;
            const value = key.slice(name.length + 1).split('(')[0];
            if (semver.valid(value) !== value) throw new Error('Unsupported package resolution.');
            versions.add(value);
        }
        return [...versions].sort();
    }
    const packages = resolutions(lock.packages),
        snapshots = resolutions(lock.snapshots);
    if (packages.join() !== snapshots.join()) throw new Error('Package and snapshot resolutions disagree.');
    return packages;
}

export function vulnerableVersion(range: string) {
    // GitHub separates paired npm comparators with a comma. Reject incomplete clauses before passing to semver.
    const clauses = range.trim().split(/\s*,\s*/);
    if (!range.trim() || clauses.some((c) => !c || !semver.validRange(c)) || !semver.validRange(clauses.join(' ')))
        throw new Error('Unrecognized npm advisory range.');
    return (v: string) => semver.satisfies(v, clauses.join(' '), { includePrerelease: true });
}

export class NoSurvivingFix extends Error {
    constructor() { super('This pull has no surviving fix for the exact alert.'); }
}

export function fixingDelta(name: string, requirement: string, range: string, blobs: [string, string, string]) {
    const affected = vulnerableVersion(range);
    const [before, landed, current] = blobs.map((blob) => resolvedVersions(blob, name));
    if (
        !before.some(affected) ||
        (semver.valid(requirement) && (!before.includes(requirement) || !affected(requirement))) ||
        landed.some(affected) ||
        current.some(affected)
    )
        throw new NoSurvivingFix();
    return { before, landed, current };
}
