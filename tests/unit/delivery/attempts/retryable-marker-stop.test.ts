import { expect, test } from 'vitest';
import { retryableMarkerStop } from '../../../../server/delivery/attempts/retryable-marker-stop';
import type { ReleaseMarkerStop } from '../../../../src/contracts/release-marker';

const AT = '2026-12-09T01:50:11.000Z', SHA = 'f'.repeat(40);
const missing = (sha = SHA) => `incomplete coverage: the remote boundary ${sha} is not in this repository; nothing is fetched to decide`;
const stop = (extra: Partial<ReleaseMarkerStop> = {}) => ({ kind: 'release-marker' as const, at: AT,
    releaseMarker: { reason: 'indeterminate' as const, disposition: 'refusal' as const, paths: [], inventoryPaths: [], diagnostic: missing(), ...extra } });

test('only an indeterminate refusal with nothing but the missing-boundary diagnostic is retryable', () => {
    expect(retryableMarkerStop(stop())).toBe(true);
    expect(retryableMarkerStop(stop({ commits: [] }))).toBe(true);
    const refused: [string, Partial<ReleaseMarkerStop>][] = [
        ['a proven change', { reason: 'marked-package-change' }],
        ['a return cap', { disposition: 'return-cap' }],
        ['a commit', { commit: SHA }],
        ['commits', { commits: [{ sha: SHA, paths: [], inventoryPaths: [] }] }],
        ['paths', { paths: ['README.md'] }],
        ['inventory paths', { inventoryPaths: ['README.md'] }],
        ['a correction', { correction: {} as ReleaseMarkerStop['correction'] }],
        ['an unobserved target', { diagnostic: 'incomplete coverage: the target branch was not observed on the remote, so the commits this would introduce cannot be told' }],
        ['an abbreviated SHA', { diagnostic: missing('fffffff') }],
        ['an upper-case SHA', { diagnostic: missing('F'.repeat(40)) }],
        ['a prefix', { diagnostic: `Error: ${missing()}` }],
        ['a suffix', { diagnostic: `${missing()}.` }],
        ['no diagnostic', { diagnostic: undefined }],
    ];
    for (const [name, extra] of refused) expect(retryableMarkerStop(stop(extra)), name).toBe(false);
});

test('a stop of another kind, or a release-marker stop without typed evidence, is not', () => {
    expect(retryableMarkerStop(undefined)).toBe(false);
    expect(retryableMarkerStop({ kind: 'release-marker', at: AT })).toBe(false);
    expect(retryableMarkerStop({ ...stop(), kind: 'transient' })).toBe(false);
});
