import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import type { command } from '../workers/process';
import { sha } from '../store/readback-evidence';
import {
    canonical, documentProjection, missingSourceKey, scopeContains,
    type DocumentVersion, type ManifestRow, type SourceCoverage,
} from './source-observation';

const parsedDocument = z.object({ document: documentProjection, text: z.string() }).strict();
const w3cEdition = /^\/TR\/\d{4}\/[A-Za-z]+-([A-Za-z0-9.-]+)-\d{8}\/$/;
const whatwgEdition = /^\/commit-snapshots\/[a-f0-9]{40}\/$/;

export function immutablePublisherEdition(source: string, edition: string) {
    const from = new URL(source);
    const to = new URL(edition);
    if (to.protocol !== 'https:' || to.origin !== from.origin || to.username || to.password || to.hash || to.search) return false;
    if (to.hostname === 'www.w3.org')
        return w3cEdition.test(to.pathname) && (from.pathname === to.pathname
            || w3cEdition.exec(to.pathname)?.[1] === from.pathname.split('/').filter(Boolean).at(-1));
    return to.hostname === 'html.spec.whatwg.org' && from.pathname === '/' && whatwgEdition.test(to.pathname);
}

export function verifyDocument(record: DocumentVersion, locators: SourceCoverage, raw: unknown) {
    const parsed = parsedDocument.parse(raw);
    const { edition: _edition, ...expected } = record;
    if (canonical(parsed.document) !== canonical(expected) || sha(parsed.text) !== record.sha256)
        throw new Error('Official edition does not reproduce the recorded representation, text, and locator map');
    const text = Array.from(parsed.text);
    const passages: Record<string, string> = Object.create(null);
    for (const [fragment, range] of Object.entries(record.passages)) {
        const ids = locators[fragment];
        const passage = text.slice(range.start, range.end).join('');
        if (!Object.hasOwn(locators, fragment) || canonical(ids) !== canonical(range.ids)
            || range.end > text.length || range.start >= range.end || sha(passage) !== range.sha256)
            throw new Error('Recorded passage does not reproduce the advertised locator, bounds, and text');
        passages[fragment] = passage;
    }
    return passages;
}

const proofMethod = z.enum(['publisher-edition', 'sealed-capture', 'exact-live-observation', 'private-run-copy']);
export type PublisherRead = { passages?: Record<string, string>; reason?: string; method?: z.infer<typeof proofMethod> };

async function readVersionFile(file: string, source: string, version: DocumentVersion, locators: SourceCoverage, root: string, execute: typeof command) {
    const output = await execute('python3', ['-I', '-S', '-B', join(import.meta.dirname, 'read-accessibility-document.py')], {
        cwd: root, timeout: 20000, readOnly: true, input: JSON.stringify({ path: file, url: source, locators, resolved: version.resolved }),
    });
    return { passages: verifyDocument(version, locators, JSON.parse(output)) };
}

export async function readCapturedVersion(
    source: string, version: DocumentVersion, locators: SourceCoverage, root: string, execute: typeof command, html: string, resolved?: string,
) {
    if (sha(html) !== version.representation || (resolved ?? source) !== (version.resolved ?? source)) throw new Error('The capture does not match the expected source version');
    const directory = mkdtempSync(join(root, 'captured-source-'));
    try {
        const file = join(directory, 'source.html');
        writeFileSync(file, html, { mode: 0o600, flag: 'wx' });
        return { ...await readVersionFile(file, source, version, locators, root, execute), method: 'sealed-capture' as const };
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

export async function readPublisherVersion(
    source: string, version: DocumentVersion, locators: SourceCoverage, root: string, execute: typeof command, exactObserved = false,
): Promise<PublisherRead> {
    const parsed = new URL(source);
    const supported = parsed.protocol === 'https:' && !parsed.port && !parsed.username && !parsed.password
        && ['www.w3.org', 'html.spec.whatwg.org'].includes(parsed.hostname);
    const edition = version.edition && immutablePublisherEdition(source, version.edition) ? version.edition : null;
    const locations = new Set([edition, supported && exactObserved ? source : null].filter((value): value is string => !!value));
    if (!locations.size) return { reason: 'No verified immutable edition for this source version' };
    for (const location of locations) {
        const directory = mkdtempSync(join(root, 'publisher-'));
        try {
            const file = join(directory, 'source.html');
            await execute('curl', ['--fail', '--silent', '--show-error', '--proto', '=https', '--max-time', '20',
                '--max-filesize', '16777216', '--user-agent', 'AccessibilityStandards/1.0 (+https://github.com/JFusco/accessibility-standards)', '--', location], {
                cwd: root, timeout: 25000, readOnly: true, stdoutPath: file, stdoutLimit: 16 * 1024 * 1024,
            });
            return { ...await readVersionFile(file, source, version, locators, root, execute),
                method: location === edition ? 'publisher-edition' : 'exact-live-observation' };
        } catch {
            // Try the official rolling response only when verifying exact observed bytes.
        } finally {
            rmSync(directory, { recursive: true, force: true });
        }
    }
    return { reason: exactObserved ? 'The live publisher response did not reproduce the observed version'
        : 'Immutable edition was unavailable or failed representation verification' };
}

export const sourceGap = z.object({
    side: z.enum(['reviewed', 'observed']), fragment: z.string(), key: z.string(), reason: z.string(),
});
export const checkedScope = z.object({
    fragment: z.string(), ids: z.array(z.string()), reviewed: z.string().nullable(), observed: z.string().nullable(), changed: z.boolean(),
});
const sourceSide = z.object({ edition: z.url().nullable(), sha256: z.string(), representation: z.string(), proof: proofMethod.optional() });
export const comparison = z.object({
    reviewed: sourceSide.nullable(), observed: sourceSide.nullable(),
    scopes: checkedScope.array(), gaps: sourceGap.array(),
    links: z.object({
        reviewed: z.array(z.string()), observed: z.array(z.string()), expected: z.array(z.string()), associationsChanged: z.boolean(),
    }).nullable(),
});
export type SourceComparison = z.infer<typeof comparison>;

const descriptor = (side: DocumentVersion | null | undefined, read: PublisherRead) => side ? {
    edition: side.edition, sha256: side.sha256, representation: side.representation, proof: read.method,
} : null;

export async function compareSource(
    row: ManifestRow, root: string, execute: typeof command,
    read = readPublisherVersion,
): Promise<SourceComparison> {
    const { observation, reviewed, observed, expectedLinks } = row;
    const observedValid = observed && observed.sha256 === observation.sha256;
    const reviewedValid = reviewed && reviewed.document.sha256 === observation.baseline
        && scopeContains(reviewed.locators, observation.locators);
    const unavailable = (reason: string): PublisherRead => ({ reason });
    const [prior, next] = await Promise.all([
        reviewedValid ? read(observation.url, reviewed.document, reviewed.locators, root, execute)
            : unavailable('The accepted baseline has no verified historical locator binding'),
        observedValid ? read(observation.url, observed, observation.locators, root, execute, true)
            : unavailable('The observation has no verified source representation'),
    ]);
    const links = expectedLinks && observed && reviewed ? {
        reviewed: reviewed.document.links, observed: observed.links, expected: expectedLinks,
        associationsChanged: canonical(reviewed.document.linkAssociations) !== canonical(observed.linkAssociations),
    } : null;
    const gaps: SourceComparison['gaps'] = [];
    const scopes = Object.entries(observation.locators).map(([fragment, ids]) => {
        const before = prior.passages?.[fragment] ?? null;
        const after = next.passages?.[fragment] ?? null;
        for (const [side, text, reason, version] of [
            ['reviewed', before, prior.reason, reviewedValid ? reviewed.document.representation : observation.baseline],
            ['observed', after, next.reason, observedValid ? observed.representation : observation.sha256 ?? null],
        ] as const) {
            if (text === null) gaps.push({ side, fragment, key: missingSourceKey(observation.url, side, version, { [fragment]: ids }),
                reason: reason ?? 'This locator was missing, ambiguous, or outside the recorded coverage' });
        }
        const moved = reviewedValid && observedValid && reviewed.document.sha256 === observed.sha256
            && canonical(reviewed.document.passages[fragment]) !== canonical(observed.passages[fragment]);
        return { fragment, ids, reviewed: before, observed: after,
            changed: before !== null && after !== null && (before !== after || !!moved
                || fragment === '' && !!links && links.associationsChanged) };
    });
    return { reviewed: descriptor(reviewed?.document, prior), observed: descriptor(observed, next), scopes, gaps, links };
}
