import type { StopReason } from '../../../src/contracts/work';

const MISSING_BOUNDARY = /^incomplete coverage: the remote boundary [a-f0-9]{40} is not in this repository; nothing is fetched to decide$/;

/**
 * The one release-marker stop a draft retry may take (#1478): an indeterminate refusal with no commit, path or
 * correction, whose only cause is an observed remote tip this repository did not hold. Publication now fetches such a
 * tip before the check (`fetch-missing-tips.ts`), so the retry decides it. Judged on the typed diagnostic alone, which a
 * stop saved before that fetch existed carries too. Every other release-marker stop waits for a person.
 */
export function retryableMarkerStop(stop: StopReason | undefined): boolean {
    const marker = stop?.kind === 'release-marker' ? stop.releaseMarker : undefined;
    return !!marker && marker.reason === 'indeterminate' && marker.disposition === 'refusal' && !marker.commit && !marker.correction &&
        Array.isArray(marker.paths) && !marker.paths.length && Array.isArray(marker.inventoryPaths) && !marker.inventoryPaths.length &&
        !marker.commits?.length && typeof marker.diagnostic === 'string' && MISSING_BOUNDARY.test(marker.diagnostic);
}
