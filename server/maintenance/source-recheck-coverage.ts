import { z } from 'zod';
import type { SourceRecheck } from '../../src/contracts/source-recheck';
import { readRepo } from '../delivery/intake/dependabot/qualify';
import { sha } from '../store/readback-evidence';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { issueLines, scannerAuthored, type SourceIssue } from './scanner-issue-evidence';
import { canonical, missingSourceKey, observationMarker, sourceMarker } from './source-observation';
import { type buildSourcePacket, savedSourceEvidence, type CheckedSourceIssue } from './source-review-evidence';

/** Independent end-of-read inventory. An omitted, replaced or newly opened scanner issue invalidates the batch. */
export async function openSourceIssues(store: Store, read: typeof command) {
    const issues: SourceIssue[] = await readRepo(store, read, 'issues?state=open&per_page=100', true);
    const bodies = new Map<number, { node: string; hash: string }>();
    for (const issue of issues) {
        if (issue.pull_request) continue;
        if (issue.state !== 'open' || !issue.user || !issue.node_id) throw Error('Incomplete scanner inventory');
        if (!scannerAuthored(issue) || !issueLines(issue).some(line => sourceMarker.test(line))) continue;
        if (bodies.has(issue.number)) throw Error('Duplicate scanner issue');
        bodies.set(issue.number, { node: issue.node_id, hash: sha(issue.body ?? '') });
    }
    return bodies;
}

/** Re-hash the actual observed passages, including when they came from a prior verified private copy. */
function covered(item: CheckedSourceIssue) {
    const { scan, observation, locators, comparison, marker, source } = item;
    const row = observation?.row, observed = row?.observed;
    const scopes = comparison.scopes;
    if (!scan || !row || !observed || !comparison.observed?.proof || item.retrievalFailure ||
        row.observation.url !== source || observationMarker(row.observation) !== marker ||
        canonical(row.observation.locators) !== canonical(locators) ||
        observed.sha256 !== row.observation.sha256 || comparison.observed.sha256 !== observed.sha256 ||
        comparison.observed.representation !== observed.representation ||
        !scopes.length || scopes.length !== Object.keys(locators).length ||
        canonical(Object.fromEntries(scopes.map(scope => [scope.fragment, scope.ids]))) !== canonical(locators)) return false;
    return scopes.every(scope => {
        const passage = observed.passages[scope.fragment];
        return scope.observed !== null && passage?.sha256 === sha(scope.observed) && canonical(passage.ids) === canonical(scope.ids);
    });
}

function baselineOnly(item: CheckedSourceIssue) {
    const { comparison, observation, source } = item;
    const baseline = observation?.row.observation.baseline;
    return !!baseline && observation?.row.reviewed === null && item.accepted === null && !comparison.reviewed &&
        comparison.gaps.length === comparison.scopes.length && comparison.scopes.every(({ fragment, ids, reviewed }) =>
            reviewed === null && comparison.gaps.some(gap => gap.side === 'reviewed' && gap.fragment === fragment &&
                gap.key === missingSourceKey(source, 'reviewed', baseline, { [fragment]: ids })));
}

const finding = z.object({ issue: z.number(), marker: z.string(), source: z.string(),
    evidenceId: z.string(), disposition: z.literal('leave-unchanged') });

/** A missing accepted edition is an editorial gap only if the exact earlier decision is independently readable. */
function historicalGap(store: Store, item: CheckedSourceIssue, before: number): SourceRecheck['gaps'] | undefined {
    if (!baselineOnly(item)) return;
    const runs = store.state.maintenance?.runs ?? [];
    for (const run of [...runs].reverse()) {
        if (run.status !== 'completed' || run.stage !== 'complete' || !(Date.parse(run.endedAt) < before) ||
            !run.sourceComparison || !item.comparison.gaps.every(g => run.sourceComparison!.gaps.includes(g.key))) continue;
        const [review, handoff] = run.steps;
        if (review?.stage !== 'source-review' || handoff?.stage !== 'source-handoff' ||
            ![review, handoff].every(step => step.result.outcome === 'passed' &&
                step.result.receipts.every(receipt => receipt.verified && !receipt.uncertain))) continue;
        const findings = 'findings' in review.result && review.result.findings;
        if (!Array.isArray(findings)) continue;
        const matches = findings.filter(row => row?.issue === item.issue);
        const decision = finding.safeParse(matches[0]);
        if (matches.length !== 1 || !decision.success || decision.data.marker !== item.marker || decision.data.source !== item.source) continue;
        const prior = savedSourceEvidence(store, run)?.issues.filter(row => row.issue === item.issue);
        if (prior?.length !== 1) continue;
        const [old] = prior;
        const identity = (row: CheckedSourceIssue) => canonical([row.node, row.marker, row.source, row.bodyHash, row.scan,
            row.originalScan, row.originalRun, row.locators, row.observation, row.comparison.gaps]);
        if (decision.data.evidenceId !== old.id || !covered(old) || !baselineOnly(old) || identity(old) !== identity(item)) continue;
        return item.comparison.gaps.map(({ key }) => ({ issue: item.issue, key, priorRun: run.id, priorSha256: run.sourceComparison!.sha256 }));
    }
}

export function verifiedCoverage(store: Store, id: string, built: Awaited<ReturnType<typeof buildSourcePacket>>,
    open: Awaited<ReturnType<typeof openSourceIssues>>, before: number) {
    const { input, sourceComparison, binding } = built;
    const packet = savedSourceEvidence(store, { id, sourceComparison });
    if (!binding || built.failedRead || !packet || canonical(packet.latest) !== canonical(input.latest) ||
        !open.size || packet.issues.length !== open.size || packet.issues.length !== input.observations.length ||
        new Set(packet.issues.map(item => item.issue)).size !== open.size) return;
    const gaps: SourceRecheck['gaps'] = [];
    for (const [index, item] of packet.issues.entries()) {
        const expected = input.observations[index], body = open.get(item.issue);
        if (!body || body.node !== item.node || body.hash !== item.bodyHash || item.id !== expected.id || item.issue !== expected.issue ||
            item.marker !== expected.marker || item.source !== expected.source || !covered(item)) return;
        if (item.comparison.gaps.length) {
            const known = historicalGap(store, item, before);
            if (!known) return;
            gaps.push(...known);
        } else if (!item.comparison.reviewed || !item.accepted ||
            item.comparison.scopes.some(scope => scope.reviewed === null ||
                sha(scope.reviewed) !== item.accepted!.document.passages[scope.fragment]?.sha256)) return;
    }
    if (canonical([...new Set(gaps.map(gap => gap.key))]) === canonical(sourceComparison.gaps)) return gaps;
}
