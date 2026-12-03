import { z } from 'zod';
import { digest } from '../store/readback-evidence';

export const sha256 = z.string().regex(/^[a-f0-9]{64}$/);
const revision = z.string().regex(/^[a-f0-9]{40}$/);
const positive = z.number().int().positive();
export const mode = z.enum(['index', 'full']);
export const origin = z.object({ run: positive, attempt: positive, revision }).strict();
export const archiveBinding = origin.extend({ artifact: positive, sha256 }).strict();
export type ScanOrigin = z.infer<typeof origin>;
export type ArchiveBinding = z.infer<typeof archiveBinding>;
const ids = z.array(z.string().min(1));
export const coverage = z.record(z.string(), ids);
export type SourceCoverage = z.infer<typeof coverage>;

export const sourceRow = z.object({
    url: z.url(), status: z.enum(['current', 'unavailable', 'unreviewed', 'changed', 'missing-locator']),
    locators: coverage, baseline: sha256.nullable(),
    sha256: sha256.optional(), error: z.string().optional(), missing_anchors: z.array(z.string()).optional(),
    structural_change: sha256.optional(), reviewed_representation: sha256.optional(),
});
export const sourceScan = z.object({ mode, documents: z.array(sourceRow).min(1) });
export type SourceRow = z.infer<typeof sourceRow>;
export const passage = z.object({ ids, start: z.number().int().nonnegative(), end: positive, sha256 }).strict();
export const documentProjection = z.object({
    sha256, representation: sha256, resolved: z.url().optional(), passages: z.record(z.string(), passage), links: z.array(z.url()), linkAssociations: z.array(z.tuple([sha256, z.url()])),
}).strict();
const documentVersion = documentProjection.extend({ edition: z.url().nullable() }).strict();
export type DocumentVersion = z.infer<typeof documentVersion>;
export const reviewedSource = z.object({
    origin, locators: coverage, document: documentVersion, capture: archiveBinding.optional(), retainedCopy: sha256.optional(),
}).strict();
export const sourceManifest = z.object({
    version: z.literal(1), origin, mode, sealedCapture: z.literal(true).optional(), reportIncluded: z.literal(true).optional(),
    documents: z.array(z.object({
        observation: sourceRow, observed: documentVersion.nullable(),
        reviewed: reviewedSource.nullable(), expectedLinks: z.array(z.url()).nullable(),
    }).strict()).min(1),
}).strict();
export type ManifestRow = z.infer<typeof sourceManifest>['documents'][number];
export type ReviewedSource = z.infer<typeof reviewedSource>;

export const sourceMarker = /^<!-- official-source(?:-v2)?:[a-f0-9]{64} -->$/;
export function observationMarker(row: SourceRow) {
    if (row.status === 'current' && row.structural_change)
        return `<!-- official-source-v2:${digest([row.url, row.sha256, row.structural_change])} -->`;
    const retrieval = row.status === 'unavailable';
    return `<!-- official-source:${digest([row.url, retrieval ? 'retrieval' : row.sha256, retrieval ? [] : row.missing_anchors])} -->`;
}

export function canonical(value: unknown): string {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
    if (value && typeof value === 'object')
        return '{' + Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
            .map(([key, child]) => JSON.stringify(key) + ':' + canonical(child)).join(',') + '}';
    return JSON.stringify(value);
}

export function scopeContains(actual: SourceCoverage, expected: SourceCoverage) {
    return Object.entries(expected).every(([key, ids]) =>
        Object.hasOwn(actual, key) && canonical(actual[key]) === canonical(ids));
}

export function missingSourceKey(source: string, side: 'reviewed' | 'observed', version: string | null, scope: SourceCoverage) {
    const sorted = Object.fromEntries(Object.entries(scope).map(([fragment, ids]) => [fragment, [...ids].sort()]));
    return digest([source, side, version, canonical(sorted)]);
}
