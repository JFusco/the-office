import type { MaintenancePublicationCandidate, MaintenanceRun } from '../../../src/shared';

type Step = MaintenanceRun['steps'][number];
const SHA = /^[0-9a-f]{40}$/;

/**
 * Whether a saved versioned editor result its group never recorded (an interruption between saving the step and the
 * handback's intent) is one the normal path would hand back, so deliberate recovery may hand it back. Every gate the
 * normal path applies before the handback must hold:
 * - a passed result whose receipts are all verified (the stage gate in `maintenance.ts`);
 * - exactly one candidate (the proposal gate);
 * - on the harness-prepared issue and branch, in exactly this clone (`CandidateGroup.bind`);
 * - an immutable head.
 *
 * A result that changes its planning approach is refused. The normal path checks that against the plan steps of its
 * own loop, which recovery cannot scope from saved steps, so recovery is stricter there. Returns the head, or why the
 * result cannot authorize a handback.
 */
export function acceptedEditorResult(progress: MaintenancePublicationCandidate, step: Step): { head: string } | { refused: string } {
    const { result } = step;
    if (step.stage !== 'proposal' || step.publicationVersion !== 1) return { refused: 'it is not a versioned editor result' };
    if (result.outcome !== 'passed') return { refused: `its outcome is ${result.outcome}` };
    if ((result.receipts || []).some(receipt => receipt.uncertain || !receipt.verified)) return { refused: 'it carries an unverified or uncertain receipt' };
    if (result.candidates.length !== 1) return { refused: `it returned ${result.candidates.length} candidates` };
    const [built] = result.candidates;
    if (!progress.issue || !progress.candidate || !progress.editor) return { refused: 'its group has no verified issue, owned candidate and clone' };
    if (built.issue !== progress.issue.number || built.branch !== progress.candidate.branch || built.worktree !== progress.editor.worktree)
        return { refused: 'it names another issue, branch or worktree than the harness prepared' };
    if (!SHA.test(built.head)) return { refused: 'it reports no immutable head' };
    if (result.approach && result.approach.plan !== 'none') return { refused: 'it changes the planning approach, which only the original run can check' };
    return { head: built.head };
}
