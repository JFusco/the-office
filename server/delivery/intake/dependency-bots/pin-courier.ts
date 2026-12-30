import { majorIdentityRefusal } from './major-lane';
import { readRepo } from '../dependabot/qualify';
import { openPulls } from '../shared-pr-inventory';
import type { DependencyBot } from './adopt';
import type { Store } from '../../../store/store';
import { pinCourierAccount } from './pin-courier-account';

export function pinCourierIdentityRefusal(store: Store, pull: any): string {
    if (!pinCourierAccount(pull.user)) return 'the installed pin-courier author identity does not match';
    if (pull.draft) return 'it is a draft';
    if (!pull.head?.ref?.startsWith('renovate/')) return 'it is not a Renovate branch';
    if (pull.head.repo?.full_name !== store.project.repository) return 'it comes from another repository';
    if (pull.base?.ref !== store.project.target) return 'it does not target the configured base';
    return '';
}

export function pinCourierVerifiedCommit(commit: any): boolean {
    return pinCourierAccount(commit.author) &&
        commit.committer?.login === 'web-flow' && commit.commit?.verification?.verified === true;
}

export function pinCourierCommitsMatchHead(pull: any, commits: any[]): boolean {
    return !!pull.head?.sha && commits.at(-1)?.sha === pull.head.sha;
}

export class PinCourierCommitHeadMismatch extends Error {}

/** The installed GitHub App's numeric author identity and GitHub-verified commits are both required. */
export const pinCourier: DependencyBot = {
    id: 'pin-courier', label: 'pin-courier',
    async openPulls(store, execute, inventory) {
        return (await openPulls({ store, execute }, inventory))
            .filter((pull: any) => pinCourierAccount(pull.user));
    },
    async refusal(store, execute, pull) {
        const refusal = pinCourierIdentityRefusal(store, pull);
        if (refusal) return refusal;
        const replacesOpenRedo = store.state.coordination?.adoptions?.some(record =>
            record.status === 'adopted' && record.pr === pull.number && record.bot === 'pin-courier' &&
            record.redos?.some(redo => redo.pr === record.pr && redo.issue === record.issue &&
                !redo.settled && !redo.closed && redo.sha !== pull.head.sha));
        const commits = await readRepo(store, execute, `pulls/${pull.number}/commits?per_page=100`, true);
        if (!commits.length || commits.some((commit: any) => !pinCourierVerifiedCommit(commit)))
            return 'commits are not exclusively pin-courier authored and GitHub verified';
        // A mixed snapshot cannot authorize a write or establish that the PR lost qualification.
        if (replacesOpenRedo && !pinCourierCommitsMatchHead(pull, commits))
            throw new PinCourierCommitHeadMismatch('PR and commits do not agree on a current revision');
        return majorIdentityRefusal(pull, commits);
    },
};
