import { createHash } from 'node:crypto';
import { html as htmlSyntax, parse, type DefaultTreeAdapterTypes } from 'parse5';
import { z } from 'zod';
import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import { releaseIdentityPattern } from '../cms-source-coverage-instructions';
import { gitSha, type CmsGitHubReader } from './provider';

export const cmsComparisonUrl = 'https://docs.optimizely.com/cms-12/release-notes/2026-optimizely-cms-12-release-notes';
export const cmsScannerBlob = '4c40f4decc30eb8d636efac2ce664840e6838e7b';
const extractionShape = z.object({
    kind: z.literal('list'), identityPattern: z.literal(releaseIdentityPattern), identityFlags: z.literal('gi'), identityCapture: z.literal(1),
}).strict();
const versionShape = z.object({ mode: z.literal('release-index') }).strict();
const cmsId = CMS_COVERAGE_SOURCE.id;
const host = 'docs.optimizely.com';
const maximumTextBlobBytes = 1024 * 1024;
const maximumDocumentBytes = 2 * 1024 * 1024;
const maximumIdentities = 2000;
const releaseId = /^(?:january|february|march|april|may|june|july|august|september|october|november|december)-[a-z0-9-]+(?![\s\S])/i;
const registryShape = z.object({
    url: z.literal(CMS_COVERAGE_SOURCE.url), allowedHosts: z.tuple([z.literal(host)]), role: z.literal('release-index'),
    version: versionShape, extract: extractionShape,
});
const lockShape = z.object({
    sourceRole: z.literal('release-index'), reviewStatus: z.literal('reviewed'), sourceVersion: versionShape, extraction: extractionShape,
    identities: z.array(z.string().min(1).max(256).regex(releaseId)).min(1).max(maximumIdentities - 1),
});
const gitTree = z.object({
    sha: gitSha, truncated: z.literal(false),
    tree: z.array(z.object({ path: z.string(), mode: z.string(), type: z.string(), sha: gitSha })),
});
type TreeEntries = z.infer<typeof gitTree>['tree'];

function entry(entries: TreeEntries, path: string) {
    const [match, ...duplicates] = entries.filter(row => row.path === path);
    if (!match || duplicates.length) throw new Error('CMS repository input is missing or ambiguous');
    return match;
}

function directory(entries: TreeEntries, path: string) {
    const value = entry(entries, path);
    if (value.mode !== '040000' || value.type !== 'tree') throw new Error('CMS repository input directory is not a Git tree');
    return value.sha;
}

function regular(entries: TreeEntries, path: string) {
    const value = entry(entries, path);
    if (value.type !== 'blob' || !['100644', '100755'].includes(value.mode)) throw new Error('CMS repository input is not a regular Git blob');
    return value.sha;
}

async function tree(reader: CmsGitHubReader, sha: string) {
    const value = gitTree.parse(await reader.json('git/trees/' + sha));
    if (value.sha !== sha) throw new Error('CMS repository tree identity mismatch');
    return value.tree;
}

async function blobJson(reader: CmsGitHubReader, sha: string): Promise<unknown> {
    const value = z.object({
        sha: gitSha, encoding: z.literal('base64'), content: z.string(), size: z.number().int().positive().max(maximumTextBlobBytes),
    }).parse(await reader.json('git/blobs/' + sha));
    const encoded = value.content.replace(/[\r\n]/g, '');
    const bytes = Buffer.from(encoded, 'base64');
    if (value.sha !== sha || value.size !== bytes.length || bytes.toString('base64') !== encoded ||
        createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex') !== sha)
        throw new Error('CMS repository blob identity mismatch');
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

function uniqueSource(input: unknown, key: 'id' | 'sourceId') {
    const file = z.object({ sources: z.array(z.record(z.string(), z.unknown())) }).parse(input);
    const [source, ...duplicates] = file.sources.filter(row => row[key] === cmsId);
    if (!source || duplicates.length) throw new Error('CMS source registration or lock is absent or ambiguous');
    return source;
}

export async function readCmsReplayInputs(reader: CmsGitHubReader, revision: string) {
    const commit = z.object({ sha: gitSha, tree: z.object({ sha: gitSha }) }).parse(await reader.json('git/commits/' + revision));
    if (commit.sha !== revision) throw new Error('CMS scanner checkout is unverified');
    const root = await tree(reader, commit.tree.sha);
    const [sources, scripts] = await Promise.all([tree(reader, directory(root, 'sources')), tree(reader, directory(root, 'scripts'))]);
    const registryBlob = regular(sources, 'official-sources.json');
    const lockBlob = regular(root, 'sources.lock.json');
    if (regular(scripts, 'source-scan.mjs') !== cmsScannerBlob) throw new Error('Unsupported CMS scanner blob');
    const [registry, lock] = await Promise.all([blobJson(reader, registryBlob), blobJson(reader, lockBlob)]);
    registryShape.parse(uniqueSource(registry, 'id'));
    const { identities } = lockShape.parse(uniqueSource(lock, 'sourceId'));
    if (new Set(identities).size !== identities.length) throw new Error('CMS reviewed lock has duplicate identities');
    return { registryBlob, lockBlob, identities };
}

// Match normalization and extraction in the supported immutable CMS scanner blob.
function normalizeDocument(value: string) {
    return value
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&amp;', '&')
        .replaceAll('&quot;', '"')
        .replaceAll('&#39;', "'")
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
        .replace(/<!--[\s\S]*?-->/g, ' ')
        .replace(/\b(?:nonce|data-request-id|data-build-id|data-timestamp|data-cfemail)=(['"])[\s\S]*?\1/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function* documentNodes(root: DefaultTreeAdapterTypes.Node) {
    const pending = [root];
    while (pending.length) {
        const node = pending.pop()!;
        yield node;
        if ('tagName' in node && (node.tagName === 'script' || node.tagName === 'style')) continue;
        if ('childNodes' in node) {
            for (let index = node.childNodes.length - 1; index >= 0; index--) pending.push(node.childNodes[index]);
        }
    }
}

function hasExpectedHeading(document: string, heading: string): boolean {
    if (Buffer.byteLength(document) > maximumDocumentBytes) return false;
    let match: DefaultTreeAdapterTypes.Element | undefined;
    for (const node of documentNodes(parse(document))) {
        if (!('tagName' in node) || node.namespaceURI !== htmlSyntax.NS.HTML || node.tagName !== 'h1') continue;
        if (match) return false;
        match = node;
    }
    if (!match) return false;

    const text: string[] = [];
    for (const node of documentNodes(match)) {
        if ('value' in node) text.push(node.value);
    }
    return text.join('').replace(/\s+/g, ' ').trim() === heading;
}

function replay(html: string, heading: string) {
    if (!hasExpectedHeading(html, heading)) throw new Error('Unrecognized CMS source document');
    const normalized = normalizeDocument(html);
    const identities = new Set<string>();
    for (const match of normalized.matchAll(new RegExp(releaseIdentityPattern, 'gi'))) {
        identities.add(match[1].trim());
        if (identities.size >= maximumIdentities) throw new Error('CMS source has too many identities');
    }
    return identities;
}

export function verifyCmsReplay(registered: string, comparison: string, reviewed: readonly string[]) {
    if (replay(registered, 'CMS version support policy').size !== 0) throw new Error('CMS registered index has release entries');
    const available = replay(comparison, '2026 Optimizely CMS 12 release notes');
    if (!reviewed.length || reviewed.some(id => !available.has(id))) throw new Error('CMS comparison does not cover the complete reviewed lock');
}
