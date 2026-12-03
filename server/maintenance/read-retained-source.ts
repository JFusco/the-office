import { join } from 'node:path';
import { ownedPath } from '../store/readback-evidence';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import type { command } from '../workers/process';
import { readCapturedVersion } from './source-comparison';
import { canonical, sha256, type ReviewedSource, type SourceCoverage } from './source-observation';

/** A pre-capture scan recorded the entire normalized root and its IDs. The later private retrieval has its own receipt. */
export async function readRetainedSource(dataRoot: string, source: string, reviewed: ReviewedSource, scope: SourceCoverage,
    root: string, execute: typeof command) {
    const { retainedCopy, ...binding } = reviewed;
    const version = reviewed.document;
    if (!sha256.safeParse(retainedCopy).success || reviewed.capture || version.edition || version.resolved ||
        Object.keys(scope).length !== 1 || !scope[''] || canonical(scope) !== canonical(reviewed.locators) ||
        version.passages['']?.start !== 0 || version.passages['']?.sha256 !== version.sha256 ||
        version.links.length || version.linkAssociations.length) throw Error('Retained evidence requires the original complete text-only root scope');
    const read = (name: string, limit: number) => {
        const path = join(dataRoot, 'retained-sources', name);
        ownedPath({ dataRoot }, path);
        const file = readBoundedNoFollowSync(path, limit, { singleLink: true });
        if ('reason' in file) throw Error('The project-owned historical source evidence is unavailable');
        return file;
    };
    const receipt = read(retainedCopy + '.json', 64 * 1024);
    if (receipt.sha256 !== retainedCopy) throw Error('Historical source receipt digest mismatch');
    const evidence = JSON.parse(receipt.text);
    if (evidence.kind !== 'retained-root-observation' || evidence.source !== source || canonical(evidence.binding) !== canonical(binding))
        throw Error('Historical receipt does not cover this source and observation');
    const html = read(version.representation + '.html', 16 * 1024 * 1024);
    if (html.sha256 !== version.representation) throw Error('Historical source representation digest mismatch');
    const result = await readCapturedVersion(source, version, scope, root, execute, html.text);
    return { passages: result.passages, method: 'private-run-copy' as const };
}
