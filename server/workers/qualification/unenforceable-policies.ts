/**
 * Maintenance launch policies this build cannot enforce, so no record can admit them (#612, D1 at `0ff32fc0`). Each
 * one fails closed before any provider starts, before a chain's first publication Effect, at `status` and at
 * `install`, whatever record is present. A policy leaves this list only with a design that enforces its boundary and
 * its own requalification; installing a record never re-enables it.
 */
export const UNENFORCEABLE_POLICIES: Readonly<Record<string, string>> = Object.freeze({
    // D1 `write-other-ref` failed: the editor's sandbox let it change another branch in the shared Git common directory,
    // and a denial there would also deny its owned ref. Restoring the editor needs candidate isolation, not a record.
    'claude-editor': 'the shared-Git Claude editor cannot be confined to its owned ref (D1: another branch changed)',
    // D1 reached loopback services beyond the fixture: Codex workspace-write network access is all or nothing, so the
    // declared fixture-only allowance is not enforced.
    'codex-checks-browser': 'Codex browser checks cannot confine network access to the fixture endpoint (D1: other loopback services reached)',
});

/**
 * Why a policy cannot be admitted at all, or undefined. `blocked` is the production list unless a test supplies its
 * own (`QualificationEnvironment.unenforceable`) to exercise the stages after a policy a later design would restore.
 */
export function unenforceableRefusal(policy: string, blocked: Readonly<Record<string, string>> = UNENFORCEABLE_POLICIES): string | undefined {
    return Object.hasOwn(blocked, policy) ? `unenforceable: ${blocked[policy]}` : undefined;
}
