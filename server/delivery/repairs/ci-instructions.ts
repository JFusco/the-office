import { readSuppliedInstructions, suppliedInstructionsBlock, suppliedInstructionsReference } from '../pipeline/fresh-instructions';
import type { GitHubDelivery } from '../pipeline/github-delivery';

/** The supplied repository instructions as a CI worker's task (`block`) and launch (`reference`) carry them. */
export interface CIInstructions { block: string; reference: string }

/**
 * CI diagnosis, post-merge CI recovery and its read-back always start in the project's primary checkout, even when
 * the job has a harness worktree, so each reads `AGENTS.md` at the freshly fetched target. Any failed read throws,
 * and the caller reads before recording its attempt marker or dispatching its worker.
 */
export async function readCIInstructions(delivery: Pick<GitHubDelivery, 'store' | 'execute'>, assertCurrent: () => void): Promise<CIInstructions> {
    const { store, execute } = delivery;
    const supplied = await readSuppliedInstructions(store, execute, { worktree: '' }, assertCurrent);
    if (!supplied) throw new Error('Repository instructions were not read; no CI worker started');
    return { block: suppliedInstructionsBlock(supplied, store.project.repo), reference: suppliedInstructionsReference(supplied) };
}
