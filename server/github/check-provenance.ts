import type { GitHubState } from '../../src/shared';

/** Collect only the proofs for this poll. The monitor publishes them with the corresponding rows. */
export function checkProvenance(repository: string, prior: GitHubState) {
    const byPR: NonNullable<GitHubState['checkProvenance']> = {};

    function record(number: number, sha: string, observedAt: string) {
        byPR[number] = { repository, sha, observedAt };
    }

    function carry(number: number, sha: string) {
        const proof = prior.checkProvenance?.[number];
        if (proof?.repository === repository && proof.sha === sha && Date.parse(proof.observedAt) <= Date.parse(prior.observedAt)) {
            byPR[number] = proof;
        }
    }

    return { byPR, record, carry };
}
