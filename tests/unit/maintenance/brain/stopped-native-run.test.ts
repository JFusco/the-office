import { expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { BRAIN_STOPPED_NATIVE_RUN } from '../../../../server/maintenance/brain/stopped-native-run';

test('a stopped native run is released by its own ID only when its author ended, it published nothing and it left no work', () => {
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('active-run-needs-reconciliation');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('node scripts/nightly.mjs failed --run-id <its exact run ID> --reason author-session-ended once');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('Never continue or complete it');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('Read positive terminal evidence for the original session matching active.authorId');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('a matching sessionId, a terminal status and an endedAt timestamp');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('Use a fresh, complete Office session inventory and current process evidence to confirm that the author has no live worker or process');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('The author may be absent from the live inventory. Absence alone, incomplete coverage or a surviving worker or process keeps the run blocked');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain("it opened no pull request, open or merged, pushed no branch, and Brain's publication record shows no published outcome for it");
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('no nightly checkout registration names its run ID (Brain registers a checkout before it creates the branch or worktree), no worktree or branch belongs to it, and the primary checkout has no uncommitted change');
});

test('the release ends as the skipped night the Office already accepts, and an unconfirmed release stays blocked', () => {
    // Brain's reason code format; the Office accepts a skipped night only for completed, backoff or daily-retry-limit.
    expect('author-session-ended').toMatch(/^[a-z][a-z0-9-]{0,63}$/);
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('Only when status shows no active run and lastFailure names that run ID, claim once as usual and return that claim\'s actual result under RESULT');
    // Brain checks a completed date and the retry limit before its backoff; `pump` accepts exactly these three reasons.
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('return outcome `skipped` with the reason exactly as Brain gave it (`backoff`, `completed` or `daily-retry-limit`). Never force a rerun');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('Put the release explanation only in summary and ledger');
    expect(BRAIN_STOPPED_NATIVE_RUN).toContain('If any condition is not met or cannot be read, if failed refuses, or if the status read does not confirm the release, change nothing more and return blocked');
    // A receipt whose outcome is unknown would stop a skipped night for read-back; the rule asks for none.
    expect(BRAIN_STOPPED_NATIVE_RUN).not.toMatch(/receipt/i);
});

test('the Brain maintenance prompt names the rule as the one exception to the gate owning reconciliation', () => {
    const source = readFileSync(resolve(__dirname, '../../../../server/maintenance/brain/brain-maintenance.ts'), 'utf8');
    expect(source).toContain('interrupted-run reconciliation; STOPPED NATIVE RUN is the one exception. ${BRAIN_STOPPED_NATIVE_RUN}\n');
});
