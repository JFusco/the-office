import { createHash } from 'node:crypto';

/**
 * What one builder boot returned (#803), checked on the host. The frame payload must be exactly
 * `{run, build}` for this run and recipe, and its part must cover the requested slice of the three
 * artifacts concatenated in their fixed order. The host reads the part from its held scratch
 * descriptor and checks the bytes against the receipt before anything is assembled.
 */

export const ARTIFACT_ORDER = Object.freeze(['kernel.Image', 'initrd.cpio', 'root.squashfs'] as const);
export const PART_MAX_BYTES = 268_434_944;

export interface BuiltArtifact { readonly name: typeof ARTIFACT_ORDER[number]; readonly length: number; readonly sha256: string }
export interface BuildPart { readonly index: number; readonly offset: number; readonly length: number; readonly sha256: string; readonly total: number }
export interface BuildReceipt { readonly recipeSha256: string; readonly artifacts: readonly BuiltArtifact[]; readonly part: BuildPart; readonly detail: Record<string, unknown> }

export class BuildReceiptError extends Error {
    constructor(readonly reason: string) {
        super(`build receipt ${reason}`);
        this.name = 'BuildReceiptError';
    }
}

const fault = (reason: string): never => { throw new BuildReceiptError(reason); };
const DIGEST = /^[0-9a-f]{64}$/;
const count = (value: unknown, what: string) => Number.isSafeInteger(value) && (value as number) >= 0 ? value as number : fault(`${what} is not a byte count`);

export function buildReceipt(payload: Uint8Array, run: string, recipeSha256: string, part: number): BuildReceipt {
    let parsed: any;
    try { parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(payload)); }
    catch { return fault('is not UTF-8 JSON'); }
    if (!parsed || typeof parsed !== 'object' || Object.keys(parsed).sort().join(',') !== 'build,run') fault('must be exactly {run, build}');
    if (parsed.run !== run) fault('is for another run');
    const build = parsed.build;
    if (build?.recipeSha256 !== recipeSha256) fault('is for another recipe');
    if (!Array.isArray(build.artifacts) || build.artifacts.length !== ARTIFACT_ORDER.length) fault('must name the three artifacts');
    const artifacts = build.artifacts.map((artifact: any, index: number): BuiltArtifact => {
        if (artifact?.name !== ARTIFACT_ORDER[index]) fault(`artifact ${index} is not ${ARTIFACT_ORDER[index]}`);
        if (typeof artifact.sha256 !== 'string' || !DIGEST.test(artifact.sha256)) fault(`${artifact.name} has no digest`);
        return Object.freeze({ name: artifact.name, length: count(artifact.length, artifact.name), sha256: artifact.sha256 });
    });
    const total = artifacts.reduce((sum: number, artifact: BuiltArtifact) => sum + artifact.length, 0);
    const slice = build.part;
    if (slice?.index !== part) fault(`is for part ${slice?.index}, not ${part}`);
    const offset = count(slice.offset, 'part offset'), length = count(slice.length, 'part length');
    if (slice.total !== total) fault('part total is not the artifacts\' total');
    if (offset !== part * PART_MAX_BYTES || length !== Math.min(PART_MAX_BYTES, total - offset) || length <= 0) fault('part does not cover its slice');
    if (typeof slice.sha256 !== 'string' || !DIGEST.test(slice.sha256)) fault('part has no digest');
    return Object.freeze({ recipeSha256, artifacts: Object.freeze(artifacts), part: Object.freeze({ index: part, offset, length, sha256: slice.sha256, total }), detail: build });
}

export const partCount = (total: number) => Math.max(1, Math.ceil(total / PART_MAX_BYTES));

/** The artifacts from their parts: contiguous, each part matching its receipt, each artifact its digest. */
export function assembleArtifacts(receipts: readonly BuildReceipt[], parts: readonly Uint8Array[]): Map<string, Uint8Array> {
    if (!receipts.length || receipts.length !== parts.length) fault('parts and receipts do not pair');
    const first = receipts[0];
    const expected = partCount(first.part.total);
    if (receipts.length !== expected) fault(`has ${receipts.length} parts, not ${expected}`);
    const key = JSON.stringify(first.artifacts);
    receipts.forEach((receipt, index) => {
        if (receipt.part.index !== index) fault(`part ${index} is out of order`);
        if (JSON.stringify(receipt.artifacts) !== key) fault(`part ${index} names other artifacts: the build is not reproducible across its boots`);
        if (parts[index].length !== receipt.part.length || createHash('sha256').update(parts[index]).digest('hex') !== receipt.part.sha256) fault(`part ${index} does not match its receipt`);
    });
    const whole = Buffer.concat(parts.map(part => Buffer.from(part.buffer, part.byteOffset, part.byteLength)));
    const artifacts = new Map<string, Uint8Array>();
    let cursor = 0;
    for (const artifact of first.artifacts) {
        const bytes = whole.subarray(cursor, cursor + artifact.length);
        if (createHash('sha256').update(bytes).digest('hex') !== artifact.sha256) fault(`${artifact.name} does not match its digest`);
        artifacts.set(artifact.name, new Uint8Array(bytes));
        cursor += artifact.length;
    }
    return artifacts;
}

/** Test IDs expected from the reviewed unittest suites, independent of their printed results. */
export function pythonTestCases(files: readonly { readonly name: string; readonly bytes: Uint8Array }[]): string[] {
    const cases: string[] = [];
    for (const { name, bytes } of files) {
        if (!/^test_\w+\.py$/.test(name)) continue;
        let suite = '';
        for (const [, className, method] of Buffer.from(bytes).toString('utf8').matchAll(/^class (\w+)\b.*:|^ {4}def (test_\w+)\(/gm)) {
            if (className) suite = className;
            else cases.push(`${name.slice(0, -3)}.${suite}.${method}`);
        }
    }
    return cases.sort();
}

/** All required cases passed under the builder's interpreter, with no skip or unexpected result. */
export function pythonGatePassed(evidence: unknown, expected: readonly string[]): boolean {
    if (!evidence || typeof evidence !== 'object' || !expected.length) return false;
    const result = evidence as Record<string, unknown>;
    if (result.exit !== 0 || result.ran !== expected.length || result.passed !== expected.length ||
        result.failed !== 0 || result.errors !== 0 || result.skipped !== 0 ||
        !Array.isArray(result.cases) || JSON.stringify(result.cases) !== JSON.stringify(expected) || typeof result.output !== 'string') return false;
    const output = result.output.trimEnd();
    const cases = [...output.matchAll(/^(test_\w+) \((\w+\.\w+\.\1)\) \.\.\. ok$/gm)].map(match => match[2]).sort();
    return new RegExp(`\\nRan ${expected.length} tests? in [^\\n]+\\n\\nOK$`).test(output) &&
        JSON.stringify(cases) === JSON.stringify(expected);
}

export type ArtifactMeasurements = Record<typeof ARTIFACT_ORDER[number], { length: number; sha256: string }>;

export function artifactMeasurements(value: unknown): ArtifactMeasurements | null {
    if (!value || typeof value !== 'object' || Object.keys(value).length !== ARTIFACT_ORDER.length) return null;
    const entries = value as ArtifactMeasurements;
    return ARTIFACT_ORDER.every(name => {
        const item = entries[name];
        return Number.isSafeInteger(item?.length) && item.length > 0 && typeof item.sha256 === 'string' && DIGEST.test(item.sha256);
    }) ? entries : null;
}

export function sameArtifacts(left: ArtifactMeasurements, right: ArtifactMeasurements): boolean {
    return ARTIFACT_ORDER.every(name => left[name].length === right[name].length && left[name].sha256 === right[name].sha256);
}
