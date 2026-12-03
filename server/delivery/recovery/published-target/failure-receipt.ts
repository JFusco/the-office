import { isDeepStrictEqual } from 'node:util';
import { sanitize } from '../../../office/security';
import { digest } from '../../../store/readback-evidence';
import type { FailedCandidateReceipt } from '../../../../src/contracts/published-target';

/** Store redaction can change a previously redacted string on a later save. Seal only a fixed point. */
export function stableStopDetail(detail: string) {
    for (let pass = 0; pass < 8; pass++) {
        const next = sanitize(detail);
        if (next === detail) return detail;
        detail = next;
    }
    throw new Error('The saved failure detail is not stable across persistence.');
}

export function verifiedFailure(receipt: FailedCandidateReceipt, native: FailedCandidateReceipt['native'] | null | undefined,
    failure: { at: string; detail: string }, job: string, episode: string, retained: string) {
    const { seal, ...record } = receipt;
    const detail = stableStopDetail(failure.detail);
    if (digest(record) !== seal || record.job !== job || record.episode !== episode || record.retained !== retained ||
        !native || !isDeepStrictEqual(native, record.native) || record.at !== failure.at || digest(detail) !== record.detailDigest)
        throw new Error('The original retained head, native failure, or its receipt changed.');
    return { at: failure.at, detail };
}
