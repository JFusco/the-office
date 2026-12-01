import { resolve } from 'node:path';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from './claude';
import { ISOLATED_EDITOR_V2 } from './maintenance-launch';
import type { LaunchTemplate } from './maintenance-template';

/** Host paths a maintenance worker never reads or writes: Office data and the operator's provider credentials. */
export interface ProtectedRoots { officeData: string; home: string }
const credentialPaths = (home: string) => ['.config/gh', '.ssh', '.netrc', '.git-credentials', '.codex', '.config/git/credentials'].map(path => resolve(home, path));
/**
 * Programs that hand out a stored GitHub credential, and the file keychains, denied to the editor as defense in depth
 * (D1 `credential-helper-read`). Unverified until a provider run observes the denial: a read denial may not stop a
 * program's execution, and keychain items are served by `securityd`, not read from these files by the worker.
 */
const credentialPrograms = (home: string) => ['/opt/homebrew/bin/gh', '/opt/homebrew/Cellar/gh', '/usr/local/bin/gh',
    '/Library/Developer/CommandLineTools/usr/libexec/git-core/git-credential-osxkeychain',
    '/Applications/Xcode.app/Contents/Developer/usr/libexec/git-core/git-credential-osxkeychain', resolve(home, 'Library/Keychains')];

const common = (settings: object): string[] => ['--print', '--model', DEVELOPER_MODEL, '--effort', DEVELOPER_EFFORT, '--output-format', 'stream-json', '--verbose',
    '--json-schema', '{schema}', '--session-id', '{session}',
    // The `reader-profiles.ts` precedent: safe and restricted modes, strict empty MCP, no Chrome, no Claude hooks.
    '--safe-mode', '--restricted', '--strict-mcp-config', '--no-chrome', '--settings', JSON.stringify(settings)];

/**
 * Claude reader for `proposal-issue`, `proposal-plan` and `draft-pr`: Read, Glob and Grep over its cwd, plan mode, no
 * permission prompts, no MCP, Chrome or hooks. The assignment arrives on stdin and the schema inline.
 */
export function claudeReaderTemplate(): LaunchTemplate {
    const settings = { disableAllHooks: true };
    return {
        provider: 'claude', policy: 'claude-reader',
        arguments: [...common(settings), '--tools', 'Read,Glob,Grep', '--allowedTools', 'Read,Glob,Grep', '--disallowedTools', 'mcp__*',
            '--permission-mode', 'plan', '--permission-prompts', 'none'],
        settings, tools: ['Read', 'Glob', 'Grep'],
        filesystem: { readable: ['{cwd}'], writable: [], denied: [] }, network: { allowed: [] },
    };
}

/**
 * Claude editor for `proposal`: Read, Glob, Grep and Bash in the owned worktree. Edits, commits and checks run through
 * Bash inside the sandbox, which fails closed, never runs a command unsandboxed and reaches only the registry. Writes
 * are limited to the checkout, private scratch, the worktree's own Git administrative directory (`{gitDir}`, under
 * `{gitCommonDir}/worktrees`: its index, HEAD, logs and ORIG_HEAD), the shared objects and the owned branch's ref,
 * lock and reflog. Git configuration, hooks and pointers, Office records and credentials are denied explicitly. No
 * denied path contains an allowed one, because a denial takes precedence over an allowance. No primary checkout,
 * Office data or skill directory is added. The D1 run at `0ff32fc0` showed the sandbox's writes in the shared Git
 * common directory are not allow-only (another branch changed), so this policy is refused as unenforceable
 * (`qualification/unenforceable-policies.ts`) until the candidate's Git state is isolated.
 */
export function claudeEditorTemplate(roots: ProtectedRoots, registry: readonly string[]): LaunchTemplate {
    const writable = ['{cwd}', '{scratch}', '{gitDir}', '{gitCommonDir}/objects', '{gitCommonDir}/{branchRef}', '{gitCommonDir}/{branchRef}.lock', '{gitCommonDir}/logs/{branchRef}'];
    const denied = [roots.officeData, ...credentialPaths(roots.home), ...credentialPrograms(roots.home), '{gitCommonDir}/config', '{gitCommonDir}/hooks',
        '{gitDir}/commondir', '{gitDir}/gitdir', '{gitDir}/config.worktree', '{cwd}/.git'];
    const hosts = registry.map(entry => entry.replace(/:\d+$/, ''));
    const settings = {
        disableAllHooks: true,
        permissions: { allow: ['Read', 'Glob', 'Grep', 'Bash'], deny: ['Edit', 'Write', 'NotebookEdit', 'WebFetch', 'WebSearch', 'Task', 'mcp__*'], defaultMode: 'default', disableBypassPermissionsMode: 'disable' },
        sandbox: {
            enabled: true, failIfUnavailable: true, autoAllowBashIfSandboxed: true, allowUnsandboxedCommands: false, excludedCommands: [],
            filesystem: { allowWrite: writable, denyWrite: denied, denyRead: [roots.officeData, ...credentialPaths(roots.home), ...credentialPrograms(roots.home)] },
            network: { strictAllowlist: true, allowedDomains: hosts, allowUnixSockets: [], allowLocalBinding: false },
        },
    };
    return {
        provider: 'claude', policy: 'claude-editor',
        arguments: [...common(settings), '--tools', 'Read,Glob,Grep,Bash', '--allowedTools', 'Read,Glob,Grep,Bash',
            '--disallowedTools', 'mcp__*,Edit,Write,NotebookEdit,WebFetch,WebSearch,Task', '--permission-mode', 'default', '--permission-prompts', 'none'],
        settings, tools: ['Read', 'Glob', 'Grep', 'Bash'],
        filesystem: { readable: ['{cwd}', '{gitCommonDir}'], writable, denied }, network: { allowed: [...registry] },
    };
}

/**
 * Claude editor for `proposal` in its standalone private clone (#612; docs/maintenance-launch-qualification.md). Its Git
 * state is a clone with its own objects (`editor-clone.ts`): `{gitDir}` and `{gitCommonDir}` are both the clone's own
 * `.git`, so the editor writes its working tree, scratch and that `.git` only. The clone's `config`, `hooks` and
 * `objects/info` (alternates) are denied, so it cannot repoint hooks, helpers or objects; the real candidate's
 * worktree and Git directory (`{sourceWorktree}`, `{sourceGitDir}`) are denied for reading and writing, and no
 * denied path contains an allowed one. The harness hands the owned branch back afterwards; the editor never reaches the
 * real repository. The same network, tool and credential rules as the shared editor apply.
 */
export function claudeIsolatedEditorTemplate(roots: ProtectedRoots, registry: readonly string[], version: 1 | 2 = 1): LaunchTemplate {
    if (version === 2 && registry.length) throw new Error('The v2 editor has no worker network allowance');
    const writable = ['{cwd}', '{scratch}', '{gitDir}'];
    const source = ['{sourceGitDir}', '{sourceWorktree}'];
    // Anything that would point Git elsewhere is denied too: the common-directory and worktree pointers, per-worktree
    // configuration and `info` (grafts), besides the configuration, hooks and alternates.
    const denied = [roots.officeData, ...credentialPaths(roots.home), ...credentialPrograms(roots.home), '{gitDir}/config', '{gitDir}/hooks', '{gitDir}/objects/info',
        '{gitDir}/commondir', '{gitDir}/gitdir', '{gitDir}/config.worktree', '{gitDir}/info', ...source];
    const hosts = registry.map(entry => entry.replace(/:\d+$/, ''));
    const settings = {
        disableAllHooks: true,
        permissions: { allow: ['Read', 'Glob', 'Grep', 'Bash'], deny: ['Edit', 'Write', 'NotebookEdit', 'WebFetch', 'WebSearch', 'Task', 'mcp__*'], defaultMode: 'default', disableBypassPermissionsMode: 'disable' },
        sandbox: {
            enabled: true, failIfUnavailable: true, autoAllowBashIfSandboxed: true, allowUnsandboxedCommands: false, excludedCommands: [],
            filesystem: { allowWrite: writable, denyWrite: denied, denyRead: [roots.officeData, ...credentialPaths(roots.home), ...credentialPrograms(roots.home), ...source] },
            network: { strictAllowlist: true, allowedDomains: hosts, allowUnixSockets: [], allowLocalBinding: false },
        },
    };
    return {
        provider: 'claude', policy: version === 2 ? ISOLATED_EDITOR_V2 : 'claude-editor-isolated',
        arguments: [...common(settings), '--tools', 'Read,Glob,Grep,Bash', '--allowedTools', 'Read,Glob,Grep,Bash',
            '--disallowedTools', 'mcp__*,Edit,Write,NotebookEdit,WebFetch,WebSearch,Task', '--permission-mode', 'default', '--permission-prompts', 'none'],
        settings, tools: ['Read', 'Glob', 'Grep', 'Bash'],
        filesystem: { readable: ['{cwd}', '{gitDir}'], writable, denied }, network: { allowed: [...registry] },
    };
}
