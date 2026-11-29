import { ApproachSchema } from '../../delivery/pipeline/approach';
import type { MaintenancePublicationCandidate, MaintenanceRun, RetainedEvidence } from '../../../src/shared';

type Step = MaintenanceRun['steps'][number];
const SHA = /^[0-9a-f]{40}$/;

/**
 * Whether a saved versioned editor result its group never recorded (an interruption between saving the step and the
 * handback's intent) is one the normal path would hand back, so deliberate recovery may hand it back. Every gate the
 * normal path applies before the handback must hold:
 * - a complete saved result: a receipts array, and any approach valid by `ApproachSchema`;
 * - a passed outcome whose receipts are all verified (the stage gate in `maintenance.ts`);
 * - the harness's retention record for exactly this step, stage, issue, branch and head. `maintenance.ts` saves the step
 *   before it retains the step's check evidence, and a retention failure stops the run with the step saved;
 * - exactly one candidate (the proposal gate);
 * - on the harness-prepared issue and branch, in exactly this clone (`CandidateGroup.bind`);
 * - an immutable head.
 *
 * A result that changes its planning approach is refused. The normal path checks that against the plan steps of its
 * own loop, which recovery cannot scope from saved steps, so recovery is stricter there. `retained` is every evidence
 * entry the run saved for this step. Returns the head, or why the result cannot authorize a handback.
 */
export function acceptedEditorResult(progress: MaintenancePublicationCandidate, step: Step, retained: readonly RetainedEvidence[]): { head: string } | { refused: string } {
    const { result } = step;
    if (step.stage !== 'proposal' || step.publicationVersion !== 1) return { refused: 'it is not a versioned editor result' };
    if (!Array.isArray(result.receipts) || !Array.isArray(result.candidates)) return { refused: 'it is an incomplete saved result' };
    if (result.approach != null && !ApproachSchema.safeParse(result.approach).success) return { refused: 'it carries an invalid approach' };
    if (result.outcome !== 'passed') return { refused: `its outcome is ${result.outcome}` };
    // Exactly the booleans the live schema requires: a missing or other-typed flag is not a verified receipt.
    if (result.receipts.some(receipt => receipt?.verified !== true || receipt?.uncertain !== false)) return { refused: 'it carries an unverified or uncertain receipt' };
    if (result.candidates.length !== 1) return { refused: `it returned ${result.candidates.length} candidates` };
    const [built] = result.candidates;
    if (!built || typeof built !== 'object') return { refused: 'it is an incomplete saved result' };
    if (!progress.issue || !progress.candidate || !progress.editor) return { refused: 'its group has no verified issue, owned candidate and clone' };
    if (built.issue !== progress.issue.number || built.branch !== progress.candidate.branch || built.worktree !== progress.editor.worktree)
        return { refused: 'it names another issue, branch or worktree than the harness prepared' };
    if (!SHA.test(built.head)) return { refused: 'it reports no immutable head' };
    if (built.approach != null && !ApproachSchema.safeParse(built.approach).success) return { refused: 'it carries an invalid approach' };
    if (retained.length !== 1 || retained[0].stage !== 'proposal' || retained[0].issue !== built.issue || retained[0].branch !== built.branch || retained[0].head !== built.head)
        return { refused: 'the harness never retained its check evidence for this head' };
    if (result.approach && result.approach.plan !== 'none') return { refused: 'it changes the planning approach, which only the original run can check' };
    return { head: built.head };
}
