import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenancePublicationCandidate as Candidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { assertSupplyCurrent } from '../dependencies/proposal-supply';
import { ProposalVerificationRejected, readBoundVerification, readBoundVerificationReceipt, verifyBoundMaintenanceProposal, type BoundMaintenanceVerification } from '../verification/verify-proposal';
import { acceptanceHold, currentEditorAttempt } from './attempt';

export function receiptBinding(attempt: Attempt) {
    if (!attempt.head) return acceptanceHold('The editor has no recorded immutable proposal');
    return { runId: attempt.runId, attemptId: attempt.id, head: attempt.head, base: attempt.base, branch: attempt.branch, policyDigest: attempt.policyDigest };
}

function belongs(store: Store, attempt: Attempt, proof: BoundMaintenanceVerification) {
    const binding = receiptBinding(attempt);
    for (const key of Object.keys(binding) as (keyof typeof binding)[])
        if (proof[key] !== binding[key]) return acceptanceHold('The independent proof belongs to a different proposal');
    if (proof.supply.acceptancePolicyDigest !== binding.policyDigest) return acceptanceHold('Dependency supply belongs to a different acceptance policy');
    assertSupplyCurrent(store, proof.supply);
}

export function passedReceipt(store: Store, attempt: Attempt) {
    if (attempt.verdict?.outcome !== 'passed') return acceptanceHold('There is no independent pass for this v2 editor proposal');
    const proof = readBoundVerificationReceipt(store, { ...receiptBinding(attempt), artifactSha256: attempt.verdict.artifactSha256 });
    belongs(store, attempt, proof);
    if (proof.tree !== attempt.verdict.tree || proof.messageSha256 !== attempt.verdict.messageSha256 || proof.supply.bundleDigest !== attempt.verdict.bundleDigest)
        return acceptanceHold('The stored acceptance differs from its independent verification');
    return proof;
}

export function retainedAttempt(store: Store, run: MaintenanceRun, progress: Candidate, position: number, expected: string) {
    const attempt = currentEditorAttempt(store, run, progress, position);
    const step = run.steps[position], matches = run.publication?.evidence.filter(e => e.step === position);
    const built = step?.result?.candidates?.[0];
    if (step?.publicationVersion !== 2 || step.role !== 'developer' || step.stage !== 'proposal' || step.result.outcome !== 'passed' ||
        !Array.isArray(step.result.receipts) || step.result.receipts.some(r => r?.verified !== true || r.uncertain !== false) ||
        step.result.candidates?.length !== 1 || built?.worktree !== progress.editor?.worktree || built?.branch !== attempt.branch ||
        built.issue !== attempt.issue || built.head !== expected || attempt.head !== expected ||
        !attempt.workerId || matches?.length !== 1 || matches[0].workerId !== attempt.workerId || matches[0].stage !== 'proposal' ||
        matches[0].issue !== attempt.issue || matches[0].head !== expected || matches[0].branch !== attempt.branch)
        return acceptanceHold('The exact v2 editor assignment, saved result or retained evidence does not match the handback');
    return attempt;
}

/** A failed validation is retained for its own assignment even if a newer assignment has since become current. */
export async function verifyEditorAttempt(store: Store, run: MaintenanceRun, candidate: Candidate, attempt: Attempt, execute: typeof command) {
    if (attempt.verdict?.outcome === 'rejected') return acceptanceHold('The independent verifier refused this editor proposal: ' + attempt.verdict.detail);
    const binding = receiptBinding(attempt);
    if (attempt.verdict?.outcome === 'passed') {
        const proof = await readBoundVerification(store, { ...binding, artifactSha256: attempt.verdict.artifactSha256 });
        belongs(store, attempt, proof);
        return proof;
    }
    let proof: BoundMaintenanceVerification;
    try {
        proof = await verifyBoundMaintenanceProposal({ store, run, ...binding, editorGitDir: candidate.editor!.gitDir }, execute);
    } catch (error) {
        if (!(error instanceof ProposalVerificationRejected)) throw error;
        const detail = String(error).slice(0, 400);
        attempt.verdict = { outcome: 'rejected', detail, at: store.clock.now().toISOString() };
        try { store.save(); } catch (saveError) { delete attempt.verdict; throw saveError; }
        return acceptanceHold('The independent verifier refused the editor proposal: ' + detail);
    }
    belongs(store, attempt, proof);
    return proof;
}
