import type { MaintenanceEditorSettlement, MaintenancePublicationCandidate as Candidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { assertCandidateGitDirectories } from '../publication/worker-interval';
import { acceptanceHold } from './attempt';
import { ProposalVerificationHold } from '../verification/verify-proposal';
import { retainedAttempt } from './receipt';
import { assertSampledCheckpoint, checkpointVerification, pendingVerification, recordSupplyWait } from './verification-checkpoint';
import { assertHandbackOwner, handbackProof } from './handback';
import { boundRun, observeImport } from './import-observation';

interface ImportReadback {
    attached(): Promise<boolean>;
    ref(): Promise<string>;
    git(args: string[]): Promise<string>;
    hardened: typeof command;
}

/** Read actual state first, including after withdrawal. Only a still-current proof can authorize subsequent actions. */
export async function authorizeEditorImport(store: Store, execute: typeof command, candidate: Candidate, head: string,
    record: { run?: MaintenanceRun; position?: number; recovering?: boolean; settlement?: MaintenanceEditorSettlement }, read: ImportReadback) {
    const run = boundRun(store, candidate, record.run);
    if (!run) return;
    const { editor, candidate: owned } = candidate;
    if (!editor || !owned) return acceptanceHold('The v2 import lost its recorded editor or owned worktree');
    if (editor.importing || editor.imported) {
        await assertCandidateGitDirectories(read.hardened, owned);
        const actual = await observeImport(store, candidate, head, read.attached, read.ref, read.git);
        if (editor.imported && (actual.ref !== head || actual.index !== 'matches' || actual.worktree !== 'clean'))
            return acceptanceHold('The recorded imported branch, index and worktree no longer agree');
    }
    assertHandbackOwner(store, run, candidate, !!record.recovering);
    const current = candidate.acceptance?.attempts.find(a => a.id === candidate.acceptance?.currentAttempt);
    const position = record.position ?? candidate.proposalStep ?? (current && pendingVerification(current) ? current.step : undefined);
    if (position === undefined) return acceptanceHold('The v2 attempt has no saved proposal position for this import');
    const attempt = retainedAttempt(store, run, candidate, position, head);
    assertSampledCheckpoint(candidate, attempt, !!record.recovering || !!editor.importing || !!editor.imported);
    if (!record.recovering && !attempt.admitted) checkpointVerification(store, candidate, attempt, record.settlement);
    try { return await handbackProof(store, run, candidate, position, head, execute, !!record.recovering); }
    catch (error) {
        if (error instanceof ProposalVerificationHold && error.code === 'supply') recordSupplyWait(store, attempt);
        throw error;
    }
}

export function acceptedRecoveryHead(run: MaintenanceRun, progress: Candidate) {
    const { editor, acceptance } = progress;
    const attempt = acceptance?.attempts.find(a => a.id === acceptance.currentAttempt);
    if (run.publicationVersion === 2 && attempt?.head && pendingVerification(attempt) && !editor?.importing && !editor?.imported)
        return attempt.head;
    if (run.publicationVersion !== 2 || !attempt?.head || attempt.verdict?.outcome !== 'passed' ||
        attempt.admitted?.head !== attempt.head || progress.proposalStep !== attempt.step ||
        (editor?.importing && editor.importing !== attempt.head))
        return acceptanceHold('The v2 editor has no current, independently accepted handback intent');
    return attempt.head;
}
