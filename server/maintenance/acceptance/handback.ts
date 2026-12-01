import type { MaintenanceAcceptanceAttempt as Attempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenancePublicationCandidate as Candidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { ownershipRefusal } from '../publication/maintenance-effect';
import { assertReconcileAuthority } from '../publication/reconcile-authority';
import { gitEnvironment } from '../publication/clone-git-environment';
import { parseProposalCommit } from '../verification/git';
import type { BoundMaintenanceVerification } from '../verification/verify-proposal';
import { assertSupplyDispatchCurrent } from '../dependencies/proposal-supply';
import { acceptanceHold, currentEditorAttempt } from './attempt';
import { assertAcceptancePolicy, assertDispatchPolicy, type PolicyStamp } from './policy';
import { pendingVerification } from './verification-checkpoint';
import { withMaintenancePolicyLock } from './policy-order';
import { passedReceipt, retainedAttempt, verifyEditorAttempt } from './receipt';

export function acceptedCandidateExpiry(store: Store, run: MaintenanceRun, subject: string, issue?: number) {
    const matches = run.publication?.candidates.filter(c => c.key === subject && c.issue?.number === issue);
    if (matches?.length !== 1) return acceptanceHold('The v2 publication does not identify exactly one accepted candidate');
    const [candidate] = matches, head = candidate.editor?.imported;
    if (!head || candidate.proposalStep === undefined) return acceptanceHold('The v2 editor proposal has not completed handback');
    const attempt = retainedAttempt(store, run, candidate, candidate.proposalStep, head);
    if (attempt.admitted?.head !== head) return acceptanceHold('The v2 publication has no matching acceptance and import intent');
    const proof = passedReceipt(store, attempt);
    return assertSupplyDispatchCurrent(store, proof.supply);
}

export function v2CandidateRefusal(store: Store, run: MaintenanceRun, subject: string, issue?: number): string | undefined {
    if (run.publicationVersion !== 2) return;
    try { acceptedCandidateExpiry(store, run, subject, issue); }
    catch (error) { return (error as Error).message; }
}

export interface V2Handback { run: MaintenanceRun; attempt: Attempt; proof: BoundMaintenanceVerification; stamp: PolicyStamp }

/** Recovery never launches new QA or promotes a merely proposed head. */
export async function handbackProof(store: Store, run: MaintenanceRun, candidate: Candidate, step: number, head: string, execute: typeof command, recovery: boolean): Promise<V2Handback> {
    const attempt = retainedAttempt(store, run, candidate, step, head);
    if (recovery && !pendingVerification(attempt) && (attempt.verdict?.outcome !== 'passed' || attempt.admitted?.head !== head))
        return acceptanceHold('Recovery lacks independently verified v2 acceptance and the exact import intent');
    const stamp = assertAcceptancePolicy(store, run);
    if ((attempt.watchVersion === 2) !== (stamp.editorWatch?.mode === 'scheduled-metadata-v2'))
        return acceptanceHold('The editor attempt has a different watch from the protected verification policy');
    const proof = await verifyEditorAttempt(store, run, candidate, attempt, execute);
    // A late verification applies only to its original attempt, including a passing result which lost authority.
    if (candidate.acceptance?.currentAttempt !== attempt.id) {
        if (!attempt.verdict) {
            attempt.verdict = passVerdict(store, proof);
            try { store.save(); } catch (error) { delete attempt.verdict; throw error; }
        }
        return acceptanceHold('The independently checked attempt has since been superseded');
    }
    return { run, attempt, proof, stamp };
}

function passVerdict(store: Store, proof: BoundMaintenanceVerification) {
    return { outcome: 'passed' as const, at: store.clock.now().toISOString(), tree: proof.tree, messageSha256: proof.messageSha256,
        artifactSha256: proof.artifactSha256, bundleDigest: proof.supply.bundleDigest };
}

/** Called within the same Store save that admits the head and writes editor.importing. */
export function stageAcceptedIntent(store: Store, context: V2Handback): void {
    const { attempt, proof } = context;
    attempt.verdict ??= passVerdict(store, proof);
    attempt.admitted ??= { at: store.clock.now().toISOString(), head: proof.head };
}

export function assertHandbackOwner(store: Store, run: MaintenanceRun, candidate: Candidate, recovering: boolean) {
    if (store.state.paused || store.state.maintenance?.runs.filter(r => r.id === run.id).length !== 1 ||
        !store.state.maintenance.runs.includes(run) || !run.publication?.candidates.includes(candidate))
        return acceptanceHold('The v2 acceptance assignment is no longer owned by this project and run');
    if (recovering) assertReconcileAuthority(store, run.id);
    else {
        const reason = ownershipRefusal(store, { run, claim: 'maintenance', subject: candidate.key, issue: candidate.issue?.number, current: () => undefined }, false);
        if (reason) return acceptanceHold(reason);
    }
}

export function currentHandback(store: Store, candidate: Candidate, context: V2Handback, recovering: boolean) {
    const { run, proof, attempt } = context;
    if (store.state.paused || store.state.maintenance?.runs.find(r => r.id === run.id) !== run ||
        run.publication?.candidates.filter(c => c.index === candidate.index && c.key === candidate.key).length !== 1 ||
        !run.publication.candidates.includes(candidate) || currentEditorAttempt(store, run, candidate, attempt.step) !== attempt ||
        attempt.head !== proof.head || attempt.workerId === undefined)
        return acceptanceHold('The v2 proposal, current attempt or project authority changed before handback');
    assertHandbackOwner(store, run, candidate, recovering);
    if (attempt.admitted && (attempt.admitted.head !== proof.head || attempt.verdict?.outcome !== 'passed' || attempt.verdict.artifactSha256 !== proof.artifactSha256))
        return acceptanceHold('The stored v2 pass and current import intent no longer match');
    const expiry = assertSupplyDispatchCurrent(store, proof.supply);
    assertHandbackOwner(store, run, candidate, recovering);
    assertDispatchPolicy(store, run, context.stamp, expiry);
}

/** Read the actual commit bytes as stored in the exact repository holding the ref. A lossy read is rejected by its Git object ID. */
export async function assertHandbackObject(execute: typeof command, cwd: string, context: V2Handback) {
    const { proof } = context;
    const raw = await execute('git', ['-c', 'core.hooksPath=/dev/null', 'cat-file', 'commit', proof.head], { cwd, replaceEnv: gitEnvironment(), timeout: 120000 });
    const object = parseProposalCommit(Buffer.from(raw), proof.base, proof.head);
    if (object.tree !== proof.tree || object.messageSha256 !== proof.messageSha256) return acceptanceHold('The proposed object differs from its independently checked tree or message');
}

export async function orderedHandback<T>(store: Store, context: V2Handback | undefined, current: () => void, operation: () => Promise<T>) {
    if (!context) { current(); return operation(); }
    return withMaintenancePolicyLock(store, async () => {
        // Verify actual immutable contents once inside the fence. Sample ownership and trusted time last.
        try { passedReceipt(store, context.attempt); current(); }
        catch (error) {
            const attempt = context.attempt, previous = attempt.holds;
            const detail = String(error).slice(0, 400);
            if (previous?.at(-1)?.detail !== detail) {
                attempt.holds = [...(previous ?? []), { stage: 'ref-dispatch', detail, at: store.clock.now().toISOString() }];
                try { store.save(); } catch (saveError) { attempt.holds = previous; throw saveError; }
            }
            throw error;
        }
        return operation();
    });
}
