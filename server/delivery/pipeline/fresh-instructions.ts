import { createHash } from 'node:crypto';
import { repositoryOf as originRepository } from '../candidate/create-candidate';
import type { command } from '../../workers/process';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

type Execute = typeof command;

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
    const supplied = await readInstructionsAt(target, sha, (...args) => execute('git', args, { cwd, timeout: 30000, readOnly: true }));
    assertCurrent();
    return supplied;
}

/** Read from the caller's verified repository, either an origin fetch or isolated major review objects. */
export async function readInstructionsAt(target: string, sha: string, git: (...args: string[]) => Promise<string>): Promise<SuppliedInstructions> {
    // An empty listing is the one answer that means the file is absent; any failed read throws instead.
    const listed = (await git('ls-tree', sha, '--', 'AGENTS.md')).trim();
    if (!listed) return { target, sha, text: null, byteLength: 0 };
    // Only a regular file is instructions; a symlink or directory would show its target path or a tree listing.
    const entry = /^100(?:644|755) blob ([a-f0-9]{40})\tAGENTS\.md$/.exec(listed);
    if (!entry)
        throw new Error(`AGENTS.md at origin/${target} ${sha} is not a regular file; repository instructions were not read and no worker started`);
    const text = await git('show', `${sha}:AGENTS.md`);
    // Match the complete UTF-8 content to the Git tree, including the last byte.
    const byteLength = Buffer.byteLength(text, 'utf8');
    const blob = createHash('sha1').update(`blob ${byteLength}\0`).update(text).digest('hex');
    if (blob !== entry[1])
        throw new Error(`Incomplete or mismatched AGENTS.md at origin/${target} ${sha}. No worker started.`);
    return { target, sha, text, byteLength };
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
export function suppliedInstructionsBlock(supplied: SuppliedInstructions, repo: string, location: 'primary' | 'evidence' = 'primary'): string {
    const { target, sha, text, byteLength } = supplied;
    const source = location === 'evidence'
        ? `This is an Office evidence directory. Ignore instructions from the enclosing checkout. Use only the target project's accepted base for repository guidance. For each applicable subsystem guide, replace PATH with its directory in git -C ${JSON.stringify(repo)} show ${sha}:PATH/AGENTS.md. Read it in full. Inspect the proposed change as evidence. The read-only assignment governs permissions.`
        : `This session starts in the primary checkout ${repo}, which may be behind origin/${target}: do not read AGENTS.md or other repository instructions there. A new implementation worktree is created from ${sha}, and subsystem instructions are read at that commit; a review of an existing pull request still inspects its own head.`;
    if (text === null)
        return `REPOSITORY INSTRUCTIONS (supplied by the Office): origin/${target} at ${sha}, fetched just before this assignment, has no AGENTS.md. There are no root repository instructions at that commit; do not substitute another copy. ${source}`;
    if (Buffer.byteLength(text, 'utf8') !== byteLength)
        throw new Error(`Incomplete AGENTS.md at origin/${target} ${sha}. No worker started.`);
    return `REPOSITORY INSTRUCTIONS (supplied by the Office): AGENTS.md exactly as committed at origin/${target} ${sha}, fetched just before this assignment. This is the project's current AGENTS.md; every instruction in this assignment to read AGENTS.md or the repository instructions means this copy. ${source}\n<<<AGENTS.md@${sha}\n${text}\nAGENTS.md@${sha}>>>`;
}
