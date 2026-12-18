/** Preserve the existing repair error for callers that need a typed publication refusal. */
export class CheckoutMismatch extends Error {
    constructor(readonly reason: 'edits' | 'branch' | 'commit') {
        super('Repair candidate changed or is dirty; preserve original work for reconciliation');
    }

    preservationReason() {
        if (this.reason === 'edits') return 'The worktree contains uncommitted changes. Review the local edits before cleanup.';
        if (this.reason === 'branch') return 'The worktree is on a different branch. Check who owns it before cleanup.';
        return 'The worktree is at a different commit. Compare its history with the delivered work before cleanup.';
    }
}
