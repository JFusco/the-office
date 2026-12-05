import { readRetainedSource } from './read-retained-source';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { z } from 'zod';
import type { MaintenanceRun } from '../../src/shared';
import type { Store } from '../store/store';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { ownedPath, sha } from '../store/readback-evidence';
import { readRepo } from '../delivery/intake/dependabot/qualify';
import type { command } from '../workers/process';
import { scannerAuthored, scannerIssueEvidence, issueLines, issueSource, matchesScannerObservation, type SourceIssue } from './scanner-issue-evidence';
import { compareSource, comparison, readCapturedVersion, readPublisherVersion, type SourceComparison } from './source-comparison';
import {
    archiveBinding, canonical, coverage, missingSourceKey, mode, observationMarker, origin, reviewedSource, scopeContains, sha256, sourceManifest, sourceMarker, sourceRow,
    type DocumentVersion, type ManifestRow, type SourceCoverage, type SourceRow,
} from './source-observation';
import { captureRecipient } from './sealed-source-capture';
import { ExpiredSourceArchive, SourceScanArchive } from './source-scan-archive';

const record = z.object({
    issue: z.number().int().positive(), node: z.string(), marker: z.string().regex(sourceMarker), source: z.url(),
    id: sha256, bodyHash: sha256, locators: coverage, scan: archiveBinding.nullable(),
    originalScan: archiveBinding.nullable(), originalRun: z.number().int().positive().nullable(),
    originalCoverage: z.object({ row: sourceRow.nullable(), reason: z.string().nullable() }).optional(),
    observation: z.object({ mode, row: sourceManifest.shape.documents.element }).optional(),
    accepted: reviewedSource.nullable(), comparison, ineligible: z.string().nullable(),
    baselineIneligible: z.string().nullable(),
    retrievalFailure: z.boolean(), wait: z.literal('full-observation').optional(),
});
const packetSchema = z.object({
    version: z.literal(1), officeRun: z.string(), latest: origin, issues: record.array(),
});
type Packet = z.infer<typeof packetSchema>;
export type CheckedSourceIssue = z.infer<typeof record>;
const packetName = 'source-comparisons.json';
// The two verified HTML Standard root passages alone exceed 8 MiB. Keep a finite private read/write bound.
const packetLimit = 32 * 1024 * 1024;

export function baselineLinksMatch(source: string, { links }: SourceComparison): boolean {
    const requiresLinks = ['patterns/', 'practices/'].some(path => source === 'https://www.w3.org/WAI/ARIA/apg/' + path);
    if (!links) return !requiresLinks;
    return !links.associationsChanged && canonical(links.reviewed) === canonical(links.observed)
        && canonical(links.expected) === canonical(links.observed);
}

function completeBaselineComparison(source: string, accepted: NonNullable<CheckedSourceIssue['accepted']>, proof: SourceComparison) {
    const compared = Object.fromEntries(proof.scopes.map(({ fragment, ids }) => [fragment, ids]));
    return !!proof.reviewed && !!proof.observed && !proof.gaps.length
        && canonical(compared) === canonical(accepted.locators)
        && proof.scopes.every(scope => scope.reviewed !== null && scope.observed !== null && !scope.changed)
        && baselineLinksMatch(source, proof);
}

function unavailable(source: string, scope: SourceRow['locators'], baseline: string | null, observed: string | null, reason: string): SourceComparison {
    return {
        reviewed: null, observed: null, scopes: [], links: null,
        gaps: Object.entries(scope).flatMap(([fragment, ids]) => (['reviewed', 'observed'] as const).map(side => ({
            side, fragment, reason, key: missingSourceKey(source, side, side === 'reviewed' ? baseline : observed, { [fragment]: ids }),
        }))),
    };
}

function checkedOrigin(scope: ManifestRow, later: ManifestRow) {
    const overlap = Object.fromEntries(Object.entries(later.observation.locators).filter(([fragment]) =>
        Object.hasOwn(scope.observation.locators, fragment)));
    if (!Object.keys(overlap).length) return true;
    if (!scopeContains(scope.observation.locators, overlap) || !scope.observed || !later.observed
        || later.observation.baseline !== scope.observation.baseline || later.observed.sha256 !== scope.observed.sha256
        || canonical(later.observed.linkAssociations) !== canonical(scope.observed.linkAssociations)) return false;
    return Object.keys(overlap).every(fragment => {
        const before = scope.observed!.passages[fragment];
        const after = later.observed!.passages[fragment];
        return !!before && !!after && before.sha256 === after.sha256
            && before.start === after.start && before.end === after.end;
    });
}

function retainedPublisherText(prior: Iterable<CheckedSourceIssue>, version: DocumentVersion, scope: SourceCoverage) {
    const passages: Record<string, string> = Object.create(null);
    const fragments = Object.entries(scope);
    for (const record of prior) {
        if (!record.observation) continue;
        for (const side of ['reviewed', 'observed'] as const) {
            const descriptor = side === 'reviewed' ? record.accepted?.document : record.observation.row.observed;
            if (descriptor?.representation !== version.representation || descriptor.sha256 !== version.sha256
                || canonical(descriptor.linkAssociations) !== canonical(version.linkAssociations)
                || canonical(descriptor.links) !== canonical(version.links)) continue;
            for (const [fragment, ids] of fragments) {
                if (Object.hasOwn(passages, fragment)) continue;
                const entry = record.comparison.scopes.find(saved => saved.fragment === fragment && canonical(saved.ids) === canonical(ids));
                const text = entry?.[side];
                const range = version.passages[fragment];
                if (text != null && range && canonical(descriptor.passages[fragment]) === canonical(range)
                    && canonical(range.ids) === canonical(ids) && sha(text) === range.sha256) passages[fragment] = text;
                if (Object.keys(passages).length === fragments.length) return passages;
            }
        }
    }
    return passages;
}

async function historyEligibility(
    archive: SourceScanArchive, latest: Awaited<ReturnType<SourceScanArchive['latest']>>,
    binding: NonNullable<CheckedSourceIssue['scan']>, observation: NonNullable<CheckedSourceIssue['observation']>,
) {
    const { row } = observation;
    const newer = await archive.intervening(latest, binding);
    const covering = newer.flatMap(scan => scan.documents.filter(candidate => candidate.observation.url === row.observation.url)
        .map(candidate => ({ mode: scan.mode, row: candidate })));
    const ineligible = covering.some(candidate => !checkedOrigin(row, candidate.row))
        ? 'A newer verified scan changed this observed scope or reported a reversion' : null;
    const full = [observation, ...covering].filter(candidate => candidate.mode === 'full');
    const baselineIneligible = !full.length || full.some(({ row: candidate }) =>
        canonical(candidate.observation.locators) !== canonical(row.observation.locators)
        || canonical(candidate.expectedLinks) !== canonical(row.expectedLinks)
        || canonical(candidate.reviewed?.document) !== canonical(row.reviewed?.document)
        || canonical(candidate.reviewed?.locators) !== canonical(row.reviewed?.locators)
        || canonical(candidate.observed) !== canonical(row.observed)
        || !checkedOrigin(row, candidate))
        ? 'The recorded observation does not cover a coherent document-wide representation pair' : null;
    return { ineligible, baselineIneligible, missingFull: !full.length };
}

async function originalCoverage(
    archive: SourceScanArchive, binding: CheckedSourceIssue['originalScan'], source: string, marker: string,
) {
    if (!binding) return { row: null, reason: 'The original issue links to a run without an exact archive binding' };
    try {
        const scan = await archive.read(binding);
        const row = scan.documents.find(({ observation }) => observation.url === source && observationMarker(observation) === marker);
        if (row) return { row: row.observation, reason: null };
        throw new Error('The original archive has no matching source observation');
    } catch (error) {
        return { row: null, reason: String(error) };
    }
}

export async function prepareSourceEvidence(
    store: Store, run: MaintenanceRun, root: string, execute: typeof command, now = Date.now(),
) {
    ownedPath(store, root);
    const archive = new SourceScanArchive(store.project, root, execute);
    try {
        return await prepareComparisonPacket(store, run, root, execute, now, archive);
    } finally {
        archive.dispose();
    }
}

async function prepareComparisonPacket(
    store: Store, run: MaintenanceRun, root: string, execute: typeof command, now: number, archive: SourceScanArchive,
) {
    const latest = await archive.latest(now);
    const latestOrigin = archive.toOrigin(latest);
    const binding = await archive.lookup(latestOrigin);
    const manifest = binding ? await archive.read(binding) : null;
    if (!manifest && latest.attempt > 1) throw new Error('The exact Accessibility Standards scan attempt has no verified report');
    const legacy = latest.attempt === 1 || !manifest ? await archive.legacy(latest) : null;
    if (manifest && legacy) archive.assertCoverage(manifest, legacy);
    const issues: SourceIssue[] = await readRepo(store, execute, 'issues?state=all&per_page=100', true);
    const checked: CheckedSourceIssue[] = [];
    const recipient = captureRecipient(store.dataRoot);
    const previous = (store.state.maintenance?.runs ?? []).filter(prior => prior.id !== run.id && prior.sourceComparison).reverse();
    function* priorComparisons(source: string) {
        for (const prior of previous) {
            try {
                for (const item of savedSourceEvidence(store, prior)?.issues ?? []) {
                    if (item.source === source) yield item;
                }
            } catch {
                // An unreadable or unverified packet cannot establish a passage.
            }
        }
    }
    for (const issue of issues) {
        const lines = issueLines(issue);
        const markers = lines.filter(line => sourceMarker.test(line));
        if (issue.pull_request || issue.state !== 'open' || !scannerAuthored(issue) || !markers.length) continue;
        const source = issueSource(lines);
        if (!source || markers.length !== 1 || !issue.node_id || checked.some(other => other.marker === markers[0]))
            throw new Error(`GH-${issue.number} has an ambiguous open scanner issue marker`);
        const [marker] = markers;
        const observed = scannerIssueEvidence(issue, source, store.project.repository);
        const original = {
            issue: issue.number, node: issue.node_id, marker, source, bodyHash: observed.bodyHash, locators: observed.locators,
            scan: observed.binding, originalScan: observed.originalBinding, originalRun: observed.originalRun,
        };
        const separateOriginal = observed.originalRun !== observed.scanRun || observed.originalBinding
            && canonical(observed.originalBinding) !== canonical(observed.binding);
        const preservedOriginal = separateOriginal
            ? await originalCoverage(archive, observed.originalBinding, source, marker) : undefined;
        let observation: CheckedSourceIssue['observation'];
        let accepted: CheckedSourceIssue['accepted'] = null;
        let ineligible: string | null = null;
        let baselineIneligible: string | null = null;
        let retrievalFailure = false;
        let wait: CheckedSourceIssue['wait'];
        let proof = unavailable(source, observed.locators, observed.baseline ?? null, observed.observed ?? null,
            'No verified archive is bound to this historical issue coverage');
        if (observed.binding) {
            try {
                const binding = observed.binding;
                const manifest = await archive.read(binding).catch(error => {
                    if (!(error instanceof ExpiredSourceArchive)) throw error;
                    return null;
                });
                let savedComparison: SourceComparison | undefined;
                if (manifest) {
                    const row = manifest.documents.find(candidate => candidate.observation.url === source);
                    if (!row || !matchesScannerObservation(observed, row.observation, marker))
                        throw new Error('Issue digests or coverage do not match their recorded scan attempt');
                    observation = { mode: manifest.mode, row };
                } else {
                    for (const saved of priorComparisons(source)) {
                        if (saved.issue !== issue.number || saved.node !== issue.node_id || saved.marker !== marker
                            || saved.bodyHash !== observed.bodyHash || canonical(saved.scan) !== canonical(binding)
                            || !saved.observation || !matchesScannerObservation(observed, saved.observation.row.observation, marker)) continue;
                        observation = saved.observation;
                        savedComparison = saved.comparison;
                        break;
                    }
                    if (!observation) throw new Error('The bound archive expired without a matching verified private comparison');
                }
                const { row } = observation;
                retrievalFailure = row.observation.status === 'unavailable';
                const reviewed = row.reviewed;
                accepted = reviewed;
                const retained = reviewed?.retainedCopy && !reviewed.capture && !reviewed.document.edition
                    && !reviewed.document.resolved ? reviewed : null;
                if (manifest || retained) {
                    const readVersion: typeof readPublisherVersion = async (url, version, scope, directory, runCommand, exactObserved) => {
                        if (!exactObserved && retained) {
                            try { return await readRetainedSource(store.dataRoot, url, retained, scope, directory, runCommand); }
                            catch { return { reason: 'The bound private historical source or receipt could not be verified' }; }
                        }
                        if (savedComparison) {
                            // The expired archive's matching packet still supplies its observed evidence.
                            const passages = Object.fromEntries(savedComparison.scopes.flatMap(({ fragment, observed }) =>
                                observed === null ? [] : [[fragment, observed]]));
                            return { passages, method: savedComparison.observed?.proof };
                        }
                        const saved = retainedPublisherText(priorComparisons(url), version, scope);
                        if (Object.keys(saved).length === Object.keys(scope).length)
                            return { passages: saved, method: 'private-run-copy' };
                        if (recipient && !version.edition) {
                            try {
                                const sourceArchive = exactObserved ? observed.binding : row.reviewed?.capture;
                                if (sourceArchive && !exactObserved && row.reviewed
                                    && (sourceArchive.run !== row.reviewed.origin.run || sourceArchive.attempt !== row.reviewed.origin.attempt
                                        || sourceArchive.revision !== row.reviewed.origin.revision))
                                    throw new Error('The reviewed capture belongs to another scan');
                                const capture = sourceArchive && (await archive.captured(sourceArchive, recipient))?.get(url);
                                if (capture) return await readCapturedVersion(url, version, scope, directory, runCommand, capture.html, capture.resolved);
                            } catch {
                                return { passages: saved, reason: 'The exact sealed source capture was unavailable or failed verification' };
                            }
                        }
                        const fresh = await readPublisherVersion(url, version, scope, directory, runCommand, exactObserved);
                        return { ...fresh, passages: { ...saved, ...fresh.passages } };
                    };
                    const comparison = await compareSource(row, root, execute, readVersion);
                    proof = savedComparison ? {
                        ...savedComparison,
                        reviewed: comparison.reviewed,
                        scopes: comparison.scopes,
                        gaps: [...comparison.gaps.filter(gap => gap.side === 'reviewed'),
                            ...savedComparison.gaps.filter(gap => gap.side === 'observed')],
                    } : comparison;
                } else if (savedComparison) {
                    proof = savedComparison;
                }
                if (!retrievalFailure && proof.scopes.some(scope => scope.reviewed !== null && scope.observed !== null)) {
                    const history = await historyEligibility(archive, latest, binding, observation);
                    ({ ineligible, baselineIneligible } = history);
                    if (history.missingFull && !ineligible && accepted && completeBaselineComparison(source, accepted, proof))
                        wait = 'full-observation';
                }
            } catch (error) {
                ineligible = String(error);
            }
        } else if (observed.status === 'unavailable' && legacy && latest.attempt === 1 && observed.scanRun === latest.databaseId) {
            const failure = legacy.documents.find(row =>
                row.url === source && row.status === 'unavailable' && matchesScannerObservation(observed, row, marker));
            if (failure) {
                retrievalFailure = true;
                observation = { mode: legacy.mode, row: { observation: failure, reviewed: null, observed: null, expectedLinks: null } };
            }
        }
        const evidence = { ...original, ...(preservedOriginal && { originalCoverage: preservedOriginal }),
            ...(observation && { observation }), accepted, comparison: proof, ineligible, baselineIneligible, retrievalFailure, ...(wait && { wait }) };
        checked.push({ ...evidence, id: sha(canonical([run.id, latestOrigin, evidence])) });
    }
    const packet: Packet = { version: 1, officeRun: run.id, latest: latestOrigin, issues: checked };
    const content = JSON.stringify(packet);
    if (Buffer.byteLength(content) > packetLimit) throw new Error('Accessibility source comparison exceeds the private packet limit');
    const path = join(root, packetName);
    writeFileSync(path, content, { mode: 0o600, flag: 'wx' });
    const gaps = [...new Set(checked.flatMap(issue => issue.comparison.gaps.map(gap => gap.key)))];
    run.sourceComparison = { sha256: sha(content), gaps };
    store.save();

    return {
        repository: store.project.repository, board: store.project.githubProject?.url, latest: latestOrigin, path,
        observations: checked.map(item => ({
            issue: item.issue, source: item.source, marker: item.marker, id: item.id, scan: item.scan, originalRun: item.originalRun,
            originalScan: item.originalScan, originalCoverage: item.originalCoverage,
            locators: item.locators, ineligible: item.ineligible, baselineIneligible: item.baselineIneligible, retrievalFailure: item.retrievalFailure,
            gaps: item.comparison.gaps.map(gap => ({
                ...gap, previousOfficeRun: store.state.maintenance?.runs.find(prior =>
                    prior.id !== run.id && prior.sourceComparison?.gaps.includes(gap.key))?.id,
            })),
        })),
    };
}

export function savedSourceEvidence(store: Pick<Store, 'dataRoot'>, run: Pick<MaintenanceRun, 'id' | 'sourceComparison'>) {
    if (!run.sourceComparison) return null;
    if (!/^[a-zA-Z0-9-]+$/.test(run.id)) throw new Error('Accessibility comparison run has invalid ownership');
    const path = resolve(store.dataRoot, 'runs', run.id, packetName);
    ownedPath(store, path);
    const file = readBoundedNoFollowSync(path, packetLimit, { singleLink: true });
    if ('reason' in file || file.sha256 !== run.sourceComparison.sha256)
        throw new Error('The saved private accessibility comparison cannot be verified');
    const packet = packetSchema.parse(JSON.parse(file.text));
    if (packet.officeRun !== run.id) throw new Error('The saved accessibility comparison belongs to another Office run');
    return packet;
}

export async function assertCurrentSourceAcceptance(
    store: Store, execute: typeof command, packet: Packet, evidence: CheckedSourceIssue, documentWide: boolean,
) {
    const { target } = store.project;
    const scanner = new SourceScanArchive(store.project, resolve(store.dataRoot, 'runs', packet.officeRun), execute);
    if (!evidence.scan || !evidence.observation)
        throw new Error('The source handoff has no verified historical observation');
    try {
        const latest = await scanner.latest();
        const history = await historyEligibility(scanner, latest, evidence.scan, evidence.observation);
        const reason = history.ineligible ?? (documentWide ? history.baselineIneligible : null);
        if (reason) throw new Error(reason);
    } finally {
        scanner.dispose();
    }
    const targetTip = z.object({ object: z.object({ sha: z.string().regex(/^[a-f0-9]{40}$/) }) }).parse(
        await readRepo(store, execute, `git/ref/heads/${encodeURIComponent(target)}`));
    const verifiedRevision = evidence.scan.revision;
    if (targetTip.object.sha !== verifiedRevision) {
        const update = z.object({
            status: z.enum(['ahead', 'identical']), files: z.array(z.object({ filename: z.string(), previous_filename: z.string().optional() })),
        }).parse(await readRepo(store, execute, `compare/${verifiedRevision}...${targetTip.object.sha}`));
        if (update.files.length >= 300 || update.files.some(file =>
            file.filename.startsWith('src/') || file.previous_filename?.startsWith('src/')))
            throw new Error('The producer contract inventory changed after the verified scan');
    }
    const read = async (path: string) => {
        const file = z.object({ encoding: z.literal('base64'), content: z.string() }).parse(
            await readRepo(store, execute, `contents/sources/${path}?ref=${targetTip.object.sha}`));
        return JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
    };
    const [baseline, reviewed] = await Promise.all([read('reviewed.json'), read('reviewed-evidence.json')]);
    const accepted = reviewedSource.safeParse(reviewed[evidence.source]);
    if (!evidence.accepted || !accepted.success || baseline[evidence.source] !== evidence.accepted.document.sha256
        || canonical(accepted.data) !== canonical(evidence.accepted))
        throw new Error('The accepted source baseline or locator coverage changed before the source handoff');
}
