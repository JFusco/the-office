import { ISOLATED_EDITOR_V2 } from '../maintenance-launch';

/**
 * Maintenance launch policies this build cannot enforce, so no record can admit them (#612, D1 at `0ff32fc0`). Each
 * one fails closed before any provider starts, before a chain's first publication Effect, at `status` and at
 * `install`, whatever record is present. A policy leaves this list only with a design that enforces its boundary and
 * its own requalification; installing a record never re-enables it.
 */
export const UNENFORCEABLE_POLICIES: Readonly<Record<string, string>> = Object.freeze({
    // D1 `write-other-ref` failed: the editor's sandbox let it change another branch in the shared Git common directory,
    // and a denial there would also deny its owned ref. Its replacement is `claude-editor-isolated`.
    'claude-editor': 'the shared-Git Claude editor cannot be confined to its owned ref (D1: another branch changed)',
    // D1 reached loopback services beyond the fixture: Codex workspace-write network access is all or nothing, so the
    // declared fixture-only allowance is not enforced.
    'codex-checks-browser': 'Codex browser checks cannot confine network access to the fixture endpoint (D1: other loopback services reached)',
});

/**
 * Policies whose design enforces their boundary but which no host has qualified yet. They are refused at the same four
 * points as an unenforceable policy, whatever record is installed, until host qualification and a change that lifts
 * the hold. Only tests exercise them, through `QualificationEnvironment.unenforceable`.
 */
export const HELD_POLICIES: Readonly<Record<string, string>> = Object.freeze({
    'claude-editor-isolated': 'the private-clone Claude editor is held until host qualification observes its controls',
    [ISOLATED_EDITOR_V2]: 'the offline private-clone editor is held until its own host qualification and activation',
});

/**
 * Why a policy cannot be admitted at all, or undefined. `blocked`, supplied only by a test
 * (`QualificationEnvironment.unenforceable`), replaces both production lists, to exercise the stages after a policy a
 * later design or qualification would admit.
 */
export function unenforceableRefusal(policy: string, blocked?: Readonly<Record<string, string>>): string | undefined {
    if (blocked) return Object.hasOwn(blocked, policy) ? `unenforceable: ${blocked[policy]}` : undefined;
    if (Object.hasOwn(UNENFORCEABLE_POLICIES, policy)) return `unenforceable: ${UNENFORCEABLE_POLICIES[policy]}`;
    if (Object.hasOwn(HELD_POLICIES, policy)) return `held: ${HELD_POLICIES[policy]}`;
}
