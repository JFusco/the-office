import type { LandingVerdict } from './owner-landing';

type Explanation = [string, string, 'wait' | 'evidence'];
const explanations: Record<LandingVerdict['status'], Explanation> = {
    identity: ['The owner or the original upgrade could not be verified.', 'Morgan needs the matching adoption, tracker and owner merge.', 'evidence'],
    office: ['The Office has its own merge in progress.', 'The Office must finish verifying that merge.', 'wait'],
    closure: ['The last tracker closure does not confirm this merge.', 'Morgan needs a completed tracker with a verified link to this PR.', 'evidence'],
    target: ['The target branch does not confirm this commit.', 'Morgan needs proof that the merge reached the configured branch.', 'evidence'],
    conflict: ['The merged files differ from the expected integration.', 'Morgan needs to reconcile the difference before continuing.', 'evidence'],
    unavailable: ['GitHub could not confirm the merge.', 'The Office will check again on the next permitted poll.', 'wait'],
    incomplete: ['GitHub returned an incomplete list of checks.', 'The Office will request the full results again.', 'wait'],
    pending: ['Checks are still running on the merged commit.', 'The Office will check the result on the next poll.', 'wait'],
    missing: ['There are no matching checks on the merged commit.', 'Morgan needs a successful push check for this commit on the target branch.', 'evidence'],
    failed: ['Checks failed on the merged commit.', 'Morgan needs to investigate the failed run and verify a successful retry.', 'evidence'],
    passed: ['The owner merged this upgrade and its checks passed.', 'The Office must confirm that no unfinished work still depends on this delivery.', 'wait'],
};

export const landingExplanation = (status: LandingVerdict['status']) => explanations[status];
