import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceResult, MaintenanceRun } from '../../../src/shared';
import { canonical, type SourceCoverage } from '../../maintenance/source-observation';
import type { CheckedSourceIssue } from '../../maintenance/source-review-evidence';
import { readOwnedSessionArtifact } from '../../store/owned-artifact';
import { digest, sha } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { completedResult } from '../../workers/worker-completion';
import { checkedProjectKey } from '../lesson-for-project';
import { recordObservedActions, type CheckedMethod, type CheckResult } from './observed';

const baseline: CheckedMethod = {
    stage: 'source-review', purpose: 'maintenance',
    when: 'When assessing a baseline-only change between two verified source versions.',
    statement: 'Compare every mapped passage and its record IDs across the two bound source digests before reporting no impact.',
    check: 'Verify both digests and the entire mapped scope. Keep any gap unresolved and send changes for review through the existing handoff.',
};

interface BaselineClaim {
    disposition: string;
    evidenceId?: string;
    affected?: SourceCoverage;
    noImpact?: { reviewedDigest: string; observedDigest: string } | null;
}

/** The owning harness already verified the full document digests when creating the sealed packet.
 * Check that those exact versions and every rehashed mapped passage support this particular assertion. */
export function checkSourceComparison(evidence: CheckedSourceIssue, claim: BaselineClaim, linksMatch: boolean): CheckResult {
    const missing: CheckResult = { result: 'unknown', reason: 'The bound source versions or complete mapped passages are unavailable.' };
    const contrary: CheckResult = { result: 'contradicted', reason: 'The verified digests or affected records contradict the proposed no-impact comparison.' };
    const { accepted, comparison, observation } = evidence;
    const row = observation?.row;
    if (claim.disposition !== 'baseline-update' || claim.evidenceId !== evidence.id || !claim.noImpact || !claim.affected ||
        !accepted || !row?.observed || evidence.ineligible || evidence.retrievalFailure || evidence.wait ||
        !comparison.reviewed?.proof || !comparison.observed?.proof || comparison.gaps.length ||
        row.observation.url !== evidence.source || canonical(row.reviewed?.document) !== canonical(accepted.document) ||
        row.observation.baseline !== accepted.document.sha256 || row.observation.sha256 !== row.observed.sha256 ||
        comparison.reviewed.sha256 !== accepted.document.sha256 || comparison.observed.sha256 !== row.observed.sha256 ||
        comparison.reviewed.representation !== accepted.document.representation || comparison.observed.representation !== row.observed.representation)
        return missing;
    const expected = accepted.locators, fragments = Object.keys(expected);
    if (!fragments.length || canonical(expected) !== canonical(evidence.locators) || canonical(expected) !== canonical(row.observation.locators) ||
        comparison.scopes.length !== fragments.length) return missing;
    let changed = !linksMatch && comparison.links !== null;
    for (const fragment of fragments) {
        const matching = comparison.scopes.filter(scope => scope.fragment === fragment);
        const [scope] = matching;
        const before = accepted.document.passages[fragment], after = row.observed.passages[fragment];
        if (matching.length !== 1 || scope.reviewed === null || scope.observed === null || !before || !after ||
            !scope.ids.length || [scope.ids, before.ids, after.ids].some(ids => canonical(ids) !== canonical(expected[fragment])) ||
            sha(scope.reviewed) !== before.sha256 || sha(scope.observed) !== after.sha256) return missing;
        changed ||= scope.changed || scope.reviewed !== scope.observed;
    }
    if (changed || canonical(expected) !== canonical(claim.affected) || claim.noImpact.reviewedDigest !== comparison.reviewed.sha256 ||
        claim.noImpact.observedDigest !== comparison.observed.sha256) return contrary;
    if (!linksMatch) return { result: 'unknown', reason: 'The required link comparison is unavailable.' };
    if (evidence.baselineIneligible) return missing;
    return { result: 'confirmed', reason: 'Both reproduced source digests and all mapped passages support the no-impact comparison.' };
}

/** Called with the exact scanner issue and private packet already matched by sourceHandoff. */
export function observeSourceComparison(store: Store, run: MaintenanceRun, assessment: MaintenanceResult,
    comparisons: { evidence: CheckedSourceIssue; claim: BaselineClaim; linksMatch: boolean }[]): void {
    const project = checkedProjectKey(store.project);
    const baselines = comparisons.filter(({ claim }) => claim.disposition === 'baseline-update');
    if (!store.state.knowledge?.enabled || !project || !baselines.length || !run.sourceComparison ||
        !run.steps.some(step => step.stage === baseline.stage && step.result === assessment)) return;
    const packetSha256 = run.sourceComparison.sha256;
    const workers = (store.state.workLog || []).filter(work => work.requestId === run.id && work.stage === baseline.stage &&
        work.role === 'pm' && work.status === 'completed' && work.executionStatus === 'completed');
    if (workers.length !== 1) return;
    const [worker] = workers;
    const receipt = completedResult(store, worker);
    const assignment = readOwnedSessionArtifact(store.dataRoot, worker.id, 'assignment.json', 65536);
    if (!receipt || !('text' in assignment)) return;
    try {
        const binding = JSON.parse(assignment.text), saved = JSON.parse(receipt.bytes.toString('utf8'));
        if (binding.id !== worker.id || binding.stage !== baseline.stage || binding.role !== worker.role ||
            binding.claimId !== (worker.claimId ?? null) || binding.work?.projectId !== store.project.id ||
            binding.work?.kind !== 'maintenance' || binding.work.id !== run.id || typeof binding.scope?.repository !== 'string' ||
            checkedProjectKey({ provider: 'github', repository: binding.scope.repository }) !== project ||
            saved.provider !== worker.provider || saved.session !== worker.sessionId || !isDeepStrictEqual(saved.result, assessment)) return;
    } catch { return; }
    const resultSha256 = digest(assessment);
    recordObservedActions(store, baseline, {
        subject: { kind: 'maintenance', id: run.id }, eventId: 'source-comparison:' + digest([worker.id, resultSha256]),
        assignmentId: worker.id, resultSha256,
    }, baselines.map(({ evidence, claim, linksMatch }) => ({
        inputSha256: digest([packetSha256, evidence.id]), source: 'source-comparison:' + evidence.id,
        ...checkSourceComparison(evidence, claim, linksMatch),
    })));
}
