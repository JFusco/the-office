import { sha } from '../store/readback-evidence';
import { canonical, scopeContains, type SourceCoverage } from './source-observation';
import { baselineLinksMatch, type CheckedSourceIssue } from './source-review-evidence';

interface Claim {
    issue: number;
    disposition: string;
    evidenceId?: string;
    affected?: SourceCoverage;
    noImpact?: { reviewedDigest: string; observedDigest: string } | null;
}

/** Only parsed identities, fixed reasons and a digest belong in the handoff blocker. */
export function comparisonIdentity(finding: Claim, evidence?: CheckedSourceIssue) {
    const fingerprint = evidence ? sha(canonical(evidence.comparison)) : 'unavailable';
    return `GH-${finding.issue} cited=${finding.evidenceId ?? 'missing'} evidence=${evidence?.id ?? 'missing'} comparison=${fingerprint}`;
}

export function assertSourceBinding(finding: Claim & { marker: string; source: string }, node: string | undefined, evidence?: CheckedSourceIssue) {
    const mismatch = !evidence ? 'missing issue entry' : !finding.evidenceId ? 'missing evidence ID'
        : evidence.id !== finding.evidenceId ? 'evidence ID mismatch' : evidence.marker !== finding.marker ? 'marker mismatch'
        : evidence.source !== finding.source ? 'source mismatch' : evidence.node !== node ? 'issue node mismatch' : null;
    if (mismatch)
        throw new Error(`GH-${finding.issue} did not cite its verified source comparison (${mismatch}). ${comparisonIdentity(finding, evidence)}`);
}

function rejection(finding: Claim, evidence?: CheckedSourceIssue) {
    if (!evidence) return 'missing comparison packet';
    if (evidence.retrievalFailure) return 'retrieval failure';
    if (!evidence.accepted) return 'no accepted baseline';
    if (evidence.ineligible) return 'observation ineligible for handoff';
    const affected = finding.affected;
    if (!affected || !Object.keys(affected).length) return 'empty affected scope';
    if (!scopeContains(evidence.locators, affected)) return 'unregistered fragment or contract mismatch';
    const selected = Object.keys(affected);
    const comparison = evidence.comparison;
    const scopes = comparison.scopes.filter(scope => selected.includes(scope.fragment));
    if (scopes.length !== selected.length) return 'incomplete comparison scope';
    if (scopes.some(scope => scope.reviewed === null || scope.observed === null)) return 'missing passage side';
    if (finding.disposition === 'contract-change' && scopes.some(scope => !scope.changed)) return 'unchanged contract scope';
    if (finding.disposition !== 'baseline-update') return;
    if (canonical(evidence.accepted.locators) !== canonical(affected)) return 'incomplete registered scope';
    if (scopes.some(scope => scope.changed)) return 'changed passage';
    if (comparison.gaps.length) return 'comparison gaps';
    if (!finding.noImpact) return 'missing no-impact assessment';
    if (finding.noImpact.reviewedDigest !== comparison.reviewed?.sha256) return 'reviewed digest mismatch';
    if (finding.noImpact.observedDigest !== comparison.observed?.sha256) return 'observed digest mismatch';
    if (!baselineLinksMatch(evidence.source, comparison)) return 'index or manifest links mismatch';
    if (evidence.baselineIneligible) return evidence.wait === 'full-observation'
        ? 'waiting for a full observation' : 'baseline ineligible for this observation history';
}

export function assertActionableFinding(finding: Claim, evidence?: CheckedSourceIssue) {
    const reason = rejection(finding, evidence);
    if (reason)
        throw new Error(`GH-${finding.issue} has no eligible verified source comparison for ${finding.disposition} (${reason}). ${comparisonIdentity(finding, evidence)}`);
}
