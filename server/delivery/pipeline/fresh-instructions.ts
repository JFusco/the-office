import { repositoryOf as originRepository } from '../candidate/create-candidate';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

type Execute = typeof command;

/** Maximum UTF-8 bytes of AGENTS.md a task carries. */
export const SUPPLIED_INSTRUCTIONS_LIMIT = 64 * 1024;

/** The root repository instructions as of the freshly fetched target. `text` is null when that commit has no AGENTS.md. */
export interface SuppliedInstructions { target: string; sha: string; text: string | null; byteLength: number }

/** A GitHub stage with no harness worktree starts in the project's primary checkout, which may be behind origin. */
export function runsInPrimaryCheckout(job: Pick<TicketJob, 'worktree'>): boolean {
    return !job.worktree;
}

/**
 * Fetches `origin/<target>` and reads `AGENTS.md` at its exact commit, for a stage that would otherwise start in
 * the primary checkout. The fetch moves only the target's remote-tracking ref; nothing reads or changes the working
 * tree. Any failed read throws, so the stage stops before its worker is dispatched; `assertCurrent` then confirms
 * nothing paused, held or replaced the job during the reads. Returns undefined for a stage that runs in a worktree
 * of its own.
 */
export async function readSuppliedInstructions(store: Pick<Store, 'project'>, execute: Execute, job: Pick<TicketJob, 'worktree'>, assertCurrent: () => void): Promise<SuppliedInstructions | undefined> {
    if (!runsInPrimaryCheckout(job)) return undefined;
    const { repo: cwd, target, repository } = store.project;
    const origin = await execute('git', ['remote', 'get-url', 'origin'], { cwd, timeout: 30000, readOnly: true });
    if (originRepository(origin) !== repository.toLowerCase())
        throw new Error('Configured repository origin does not match this project; repository instructions were not read and no worker started');
    // Limit the fetch to this tracking ref, regardless of the checkout's fetch settings.
    await execute('git', ['fetch', '--no-tags', '--refmap=', '--no-prune', '--no-recurse-submodules', '--no-write-fetch-head',
        'origin', `+refs/heads/${target}:refs/remotes/origin/${target}`], { cwd, timeout: 120000, readOnly: true });
    const sha = (await execute('git', ['rev-parse', `refs/remotes/origin/${target}`], { cwd, timeout: 30000, readOnly: true })).trim();
    if (!/^[a-f0-9]{40}$/.test(sha))
        throw new Error(`Fetched origin/${target} identity is unavailable; repository instructions were not read and no worker started`);
    // An empty listing is the one answer that means the file is absent; any failed read throws instead.
    const listed = (await execute('git', ['ls-tree', sha, '--', 'AGENTS.md'], { cwd, timeout: 30000, readOnly: true })).trim();
    if (!listed) { assertCurrent(); return { target, sha, text: null, byteLength: 0 }; }
    // Only a regular file is instructions; a symlink or directory would show its target path or a tree listing.
    if (!/^100(644|755) blob [a-f0-9]{40}\tAGENTS\.md$/.test(listed))
        throw new Error(`AGENTS.md at origin/${target} ${sha} is not a regular file; repository instructions were not read and no worker started`);
    const text = await execute('git', ['show', `${sha}:AGENTS.md`], { cwd, timeout: 30000, readOnly: true });
    assertCurrent();
    const bytes = Buffer.from(text, 'utf8');
    if (bytes.length <= SUPPLIED_INSTRUCTIONS_LIMIT) return { target, sha, text, byteLength: bytes.length };
    let end = SUPPLIED_INSTRUCTIONS_LIMIT;
    // If the first excluded byte continues a code point, omit that code point whole.
    while ((bytes[end] & 0xc0) === 0x80) end--;
    return { target, sha, text: bytes.toString('utf8', 0, end), byteLength: bytes.length };
}

/** One line naming the supplied copy, for the project context that opens every assignment. */
export function suppliedInstructionsReference(supplied: SuppliedInstructions): string {
    return `${supplied.text === null ? 'no AGENTS.md exists' : 'AGENTS.md'} at origin/${supplied.target} ${supplied.sha}`;
}

/** Keep Codex from loading the primary checkout's project documents when the task supplies them. */
export function suppliedInstructionsCodexArguments(reference?: string): string[] {
    return reference === undefined ? [] : ['-c', 'project_doc_max_bytes=0'];
}

/** The supplied copy as the task carries it, and which copy every "read AGENTS.md" instruction in the task means. */
export function suppliedInstructionsBlock(supplied: SuppliedInstructions, repo: string): string {
    const { target, sha, text, byteLength } = supplied;
    const source = `This session starts in the primary checkout ${repo}, which may be behind origin/${target}: do not read AGENTS.md or other repository instructions there. A new implementation worktree is created from ${sha}, and subsystem instructions are read at that commit; a review of an existing pull request still inspects its own head.`;
    if (text === null)
        return `REPOSITORY INSTRUCTIONS (supplied by the Office): origin/${target} at ${sha}, fetched just before this assignment, has no AGENTS.md. There are no root repository instructions at that commit; do not substitute another copy. ${source}`;
    const suppliedBytes = Buffer.byteLength(text, 'utf8');
    const cut = suppliedBytes < byteLength ? ` The copy below stops at ${suppliedBytes} of ${byteLength} bytes. Read the rest with \`git show ${sha}:AGENTS.md\`.` : '';
    return `REPOSITORY INSTRUCTIONS (supplied by the Office): AGENTS.md exactly as committed at origin/${target} ${sha}, fetched just before this assignment. This is the project's current AGENTS.md; every instruction in this assignment to read AGENTS.md or the repository instructions means this copy. ${source}${cut}\n<<<AGENTS.md@${sha}\n${text}\nAGENTS.md@${sha}>>>`;
}
