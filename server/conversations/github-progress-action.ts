import type { GitHubState, HumanAction } from '../../src/shared';
import { legacyPRInventoryCountError } from '../github/pr-inventory-error';
import { sanitize } from '../office/security';
import { credentialFailure } from '../office/credential-failure';

const network = /(?:\berror connecting to |\blookup )api\.github\.com\b|\b(?:connection refused|connection reset by peer|no such host)\b/i;
const nextPoll = 'Wait for the next normal GitHub poll. The Office keeps the last verified snapshot in the meantime.';

export function githubProgressAction(github: GitHubState | undefined) {
    if (!github?.error) return;
    const { status, error, observationFailure } = github;
    const detail = sanitize(error);
    if (observationFailure === 'pr-inventory' || error === legacyPRInventoryCountError) {
        if (status === 'blocked' || status === 'working') return {
            title: error === legacyPRInventoryCountError ? 'GitHub open PR count changed or was missing' : 'GitHub PR inventory could not be verified',
            detail, nextAction: nextPoll,
        };
        return;
    }
    if (status !== 'blocked') return;
    if (credentialFailure.test(error)) return { title: 'Restore the GitHub connection', detail, nextAction: 'Check the Office GitHub account and restore its credentials.' };
    if (network.test(error)) return { title: 'Check GitHub connectivity', detail, nextAction: 'Check the connection from the Office to the GitHub API.' };
    return { title: 'GitHub observation is unavailable', detail, nextAction: 'Wait for the next normal GitHub poll.' };
}

/** Update the copy on an existing inventory alert without rewriting its history timestamps. */
export function resolveGitHubInventoryAction(action: HumanAction) {
    if (action.id !== 'github' || !(action.detail === legacyPRInventoryCountError ||
        ['GitHub open PR count changed or was missing', 'GitHub PR inventory could not be verified'].includes(action.title))) return;
    action.title = 'GitHub PR inventory recovered';
    action.nextAction = 'A normal GitHub poll published a verified snapshot.';
}
