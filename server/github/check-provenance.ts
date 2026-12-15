import type { GitHubState } from '../../src/shared';
import { instant } from '../office/work-results/chronology';

/** Collect only the proofs for this poll. The monitor publishes them with the corresponding rows. */
export function checkProvenance(repository: string, prior: GitHubState) {
    const byPR: NonNullable<GitHubState['checkProvenance']> = {};
    // A detail-only poll can discard a closed duplicate while retaining the open row.
    const unique = new Map<number, boolean>();
    for (const pr of prior.prs) {
        if (pr) unique.set(pr.number, !unique.has(pr.number));
    }

    function record(number: number, sha: string, observedAt: string) {
        byPR[number] = { repository, sha, observedAt };
    }

    function carry(number: number, sha: string) {
        if (!unique.get(number)) return;
        const proof = prior.checkProvenance?.[number];
        if (proof?.repository !== repository || proof.sha !== sha) return;
        const now = Date.now();
        const inventory = instant(prior.observedAt, now), observation = instant(proof.observedAt, now);
        if (inventory && observation && observation <= inventory) byPR[number] = proof;
    }

    return { byPR, record, carry };
}
