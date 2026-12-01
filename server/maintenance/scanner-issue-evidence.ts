import type { z } from 'zod';
import { sha } from '../store/readback-evidence';
import { archiveBinding, canonical, observationMarker, type SourceCoverage, type SourceRow } from './source-observation';

export type SourceIssue = {
    number: number; node_id: string; state: string; body: string | null; pull_request?: unknown;
    user?: { login: string; id: number } | null;
};
export const scannerAuthored = (issue: SourceIssue) => issue.user?.login === 'github-actions[bot]' && issue.user.id === 41898282;
export const issueLines = (issue: SourceIssue) => (issue.body || '').split(/\r?\n/);
export const issueSource = (lines: string[]) => lines.map(line => /^\S+ observation for (\S+)\.$/.exec(line)?.[1]).find(Boolean);
const active = '<!-- source-evidence:';
const original = '<!-- original-source-evidence:';

function readBinding(lines: string[], prefix: string): z.infer<typeof archiveBinding> | null {
    const matching = lines.filter(line => line.startsWith(prefix));
    if (!matching.length) return null;
    if (matching.length !== 1 || !matching[0].endsWith(' -->')) throw new Error('Ambiguous scanner issue evidence binding');
    return archiveBinding.parse(JSON.parse(matching[0].slice(prefix.length, -4)));
}

export function scannerIssueEvidence(issue: SourceIssue, source: string, repository: string) {
    const lines = issueLines(issue);
    const link = (name: string) => {
        const prefix = `[${name}](https://github.com/${repository}/actions/runs/`;
        const matches = lines.filter(line => line.startsWith(prefix));
        if (!matches.length) return null;
        const id = Number(/^([1-9][0-9]*)\)\.$/.exec(matches[0].slice(prefix.length))?.[1]);
        return matches.length === 1 && Number.isSafeInteger(id) ? id : null;
    };
    const binding = readBinding(lines, active);
    const scanRun = link('Scan evidence');
    if (binding && binding.run !== scanRun) throw new Error('Scanner issue run link does not match its evidence binding');
    const originalBinding = readBinding(lines, original);
    const originalRun = link('Original scan evidence') ?? scanRun;
    if (originalBinding && originalBinding.run !== originalRun) throw new Error('Original scanner run link does not match its evidence binding');
    const locators: SourceCoverage = Object.create(null);
    for (const line of lines.filter(line => line.startsWith(`- ${source}`))) {
        const [url, ids] = line.slice(2).split(' — ');
        if (!ids || url !== source && !url.startsWith(source + '#')) continue;
        const fragment = url === source ? '' : url.slice(source.length + 1);
        if (Object.hasOwn(locators, fragment)) throw new Error('Duplicate scanner issue locator');
        locators[fragment] = ids.split(', ');
    }
    const value = (label: string) => lines.find(line => line.startsWith(label))?.slice(label.length);
    return {
        binding, originalBinding, originalRun, scanRun, locators, bodyHash: sha(issue.body ?? ''),
        status: lines.find(line => line.endsWith(` observation for ${source}.`))?.split(' ')[0],
        baseline: value('Reviewed digest: '), observed: value('Observed digest: '),
        structure: value('Structural observation: '), reviewedRepresentation: value('Reviewed representation: '), missingAnchors: value('Missing anchors: '), error: value('Retrieval error: '),
    };
}

export type IssueEvidence = ReturnType<typeof scannerIssueEvidence>;

export function matchesScannerObservation(issue: IssueEvidence, row: SourceRow, marker: string) {
    return observationMarker(row) === marker && issue.status === (row.status === 'current' ? 'changed' : row.status)
        && issue.baseline === (row.baseline ?? 'pending initial review')
        && issue.observed === (row.sha256 ?? 'unavailable')
        && issue.error === (row.error ?? 'none')
        && issue.structure === row.structural_change && issue.reviewedRepresentation === row.reviewed_representation
        && issue.missingAnchors === (row.missing_anchors?.join(', ') || 'none recorded')
        && canonical(issue.locators) === canonical(row.locators);
}
