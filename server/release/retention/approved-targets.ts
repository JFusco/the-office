import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { canonical } from '../../incidents/canonical-json';
import { policy } from './keep-periods';
import { deploymentName, fingerprint } from './read-inventory';
import type { RetentionReview } from './review';

const digest = z.string().regex(/^[a-f0-9]{64}$/);
const operation = z.string().regex(deploymentName);
const evidence = z.strictObject({
    operation, inventorySha256: digest, deploymentSha256: digest, layout: digest,
    at: z.iso.datetime(), bytes: z.int().nonnegative(),
});
const document = z.strictObject({
    version: z.literal(1), policy: z.custom<typeof policy>(value => isDeepStrictEqual(value, policy)),
    rootSha256: digest, previewSha256: digest, holds: z.string().array(),
    kept: z.strictObject({ operation, reasons: z.string().array().min(1) }).array(),
    candidates: z.strictObject({ target: evidence, survivor: evidence }).array(), reviewSha256: digest,
});

function checked(input: unknown) {
    const { reviewSha256, ...review } = document.parse(input);
    if (fingerprint(canonical(review)) !== reviewSha256) throw Error('Changed backup review');
    const kept = new Set(review.kept.map(entry => entry.operation));
    if (kept.size !== review.kept.length) throw Error('Repeated retained backup');
    const seen = new Set<string>();
    for (const { target, survivor } of review.candidates) {
        if (kept.has(target.operation) || seen.has(target.operation) || !kept.has(survivor.operation)
            || target.layout !== survivor.layout) throw Error('Ambiguous backup list');
        seen.add(target.operation);
    }
    return { ...review, reviewSha256 };
}

export function approvedReview(input: unknown, approvedSha256: string) {
    const reviewed = checked(input);
    if (reviewed.reviewSha256 !== approvedSha256 || reviewed.holds.length)
        throw Error('Approval does not match this backup review');
    return reviewed;
}

/** The operator supplies the approved digest separately. The caller must generate the current review locally. */
export function approvedTargets(input: unknown, approvedSha256: string, current: RetentionReview) {
    const reviewed = approvedReview(input, approvedSha256), fresh = checked(current);
    if (reviewed.rootSha256 !== fresh.rootSha256) throw Error('Approval belongs to another backup root');
    if (fresh.holds.length) return [];
    const approved = new Map(reviewed.candidates.map(entry => [entry.target.operation, entry]));
    return fresh.candidates.filter(entry => isDeepStrictEqual(approved.get(entry.target.operation), entry));
}
