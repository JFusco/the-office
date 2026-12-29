import type { GitHubState } from '../../src/shared';
import { legacyPRInventoryCountError } from '../github/pr-inventory-error';

const network = /(?:\berror connecting to |\blookup )api\.github\.com\b|\b(?:connection refused|connection reset by peer|no such host)\b/i;
export const timeout = /timed?\s*out|ETIMEDOUT|deadline exceeded/i;

export function githubProgressAction(github: GitHubState) {
    const { error, observationFailure } = github;
    if (error === legacyPRInventoryCountError) return 'GitHub open PR count changed or was missing';
    if (observationFailure === 'pr-inventory') return 'GitHub PR inventory could not be verified';
    if (timeout.test(error)) return 'GitHub timed out';
    if (network.test(error)) return 'The Office could not reach GitHub';
    return 'GitHub data could not be refreshed';
}
