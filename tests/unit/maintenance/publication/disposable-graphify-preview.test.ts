import { afterEach, expect, test, vi } from 'vitest';
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { provisionGraphifyPreview, verifyGraphifyPreview } from '../../../../server/maintenance/publication/disposable-graphify-preview';
import { provisionHuskyDispatchers } from '../../../../server/maintenance/publication/editor-hooks';
import { command } from '../../../../server/workers/process';
import { seedGraphifyProject } from './support/graphify-preview-project';
import type { MaintenanceEditorClone } from '../../../../src/shared';

const roots: string[] = [];
afterEach(() => roots.splice(0).forEach(path => rmSync(path, { recursive: true, force: true })));

function project() {
    const root = realpathSync(mkdtempSync(resolve(tmpdir(), "office preview's clone-")));
    roots.push(root);
    const worktree = resolve(root, 'repo'), bin = resolve(root, 'bin'), home = resolve(root, 'home');
    for (const path of [worktree, bin, home]) mkdirSync(path);
    const events = resolve(root, 'observed');
    // Husky invokes sh -e <authored hook>. Record that invocation and pass every argument to the system shell.
    writeFileSync(resolve(bin, 'sh'), '#!/bin/sh\nif [ "$1" = -e ]; then echo "dispatch:${GRAPHIFY_SKIP_HOOK-unset}:$2" >> "$TRACE"; fi\nexec /bin/sh "$@"\n', { mode: 0o755 });
    const env = { PATH: bin + ':' + process.env.PATH, HOME: home, XDG_CONFIG_HOME: home, TRACE: events, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
    const git = (...args: string[]) => execFileSync('/usr/bin/git', args, { cwd: worktree, env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
    git('init', '-q', '--template=', '-b', 'main');
    git('config', 'user.name', 'Fixture'); git('config', 'user.email', 'fixture@example.invalid');
    seedGraphifyProject(worktree);
    for (const name of ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'pre-push'])
        writeFileSync(resolve(worktree, '.husky', name), 'echo "' + name + ':${GRAPHIFY_SKIP_HOOK-unset}:$1" >> "$TRACE"\n', { mode: 0o755 });
    appendFileSync(resolve(worktree, '.husky/pre-push'), 'while read -r localref localoid remoteref remoteoid; do echo "push-stdin:$localref:$remoteref" >> "$TRACE"; done\n');
    git('add', '.'); git('commit', '-qm', 'initial'); git('config', 'core.hooksPath', '.husky/_');
    return { root, worktree, git, env, base: git('rev-parse', 'HEAD'), events, trace: () => readFileSync(events, 'utf8') };
}

const github = { provider: 'github' as const, target: 'main' };
test('actual commit, branch checkout and local push omit only the disposable preview', async () => {
    const f = project();
    const prepared = await provisionGraphifyPreview(command, github, f);
    expect(prepared?.binding.hooks).toEqual(['post-commit', 'post-checkout']);
    provisionHuskyDispatchers(f.worktree, prepared!.stubs);
    f.git('switch', '-qc', 'candidate');
    writeFileSync(resolve(f.worktree, 'example.ts'), 'export const sample = 1;\n');
    f.git('add', 'example.ts'); f.git('commit', '-qm', 'proposal');
    const remote = resolve(f.root, 'bare.git');
    f.git('init', '--template=', '-q', '--bare', remote);
    f.git('push', '-q', remote, 'HEAD:refs/heads/proposal');
    const dispatched = f.trace().split('\n').filter(line => line.includes('/graphify-preview/'));
    expect(dispatched).toEqual(['post-checkout', 'post-commit'].map(name => 'dispatch:unset:' + resolve(f.root, 'graphify-preview/.husky', name)));
    expect(f.trace()).not.toContain('dispatch:1:');
    for (const name of ['pre-commit', 'prepare-commit-msg', 'commit-msg', 'pre-push']) expect(f.trace()).toContain(name + ':unset:');
    expect(f.trace()).toContain('commit-msg:unset:.git/COMMIT_EDITMSG');
    expect(f.trace()).toContain('pre-push:unset:' + remote);
    expect(f.trace()).toContain('push-stdin:HEAD:refs/heads/proposal');
    expect(f.git('rev-parse', 'HEAD')).toBe(f.git('--git-dir=' + remote, 'rev-parse', 'refs/heads/proposal'));
    expect(f.git('diff', '--name-only', f.base)).toBe('example.ts');
    expect(existsSync(resolve(f.worktree, 'graphify-out/graph.json'))).toBe(false);
    writeFileSync(resolve(f.worktree, '.husky/pre-commit'), 'exit 17\n');
    const head = f.git('rev-parse', 'HEAD');
    expect(() => f.git('commit', '--allow-empty', '-qm', 'refused')).toThrow();
    expect(f.git('rev-parse', 'HEAD')).toBe(head);
    unlinkSync(resolve(f.worktree, '.husky/pre-commit'));
    writeFileSync(resolve(f.worktree, '.husky/commit-msg'), 'exit 19\n');
    expect(() => f.git('commit', '--allow-empty', '-qm', 'refused message')).toThrow();
    expect(f.git('rev-parse', 'HEAD')).toBe(head);
    writeFileSync(resolve(f.worktree, '.husky/pre-push'), 'exit 21\n');
    expect(() => f.git('push', '-q', remote, 'HEAD:refs/heads/refused')).toThrow();
    expect(f.git('--git-dir=' + remote, 'for-each-ref', 'refs/heads/refused')).toBe('');
});

test('changed, linked and composite authored hooks get ordinary dispatch, and historical clones get no exemption record', async () => {
    const f = project();
    const prepared = await provisionGraphifyPreview(command, github, f);
    provisionHuskyDispatchers(f.worktree, prepared!.stubs);
    const hook = resolve(f.worktree, '.husky/post-commit');
    // An existing managed Graphify block can include an authored action below it. Keep the full ordinary execution.
    // The fixture's merge marker makes the managed block return immediately inside its subshell.
    const native = readFileSync(hook, 'utf8');
    writeFileSync(resolve(f.worktree, '.git/MERGE_HEAD'), f.base + '\n');
    writeFileSync(hook, '(\n' + native + '\n)\necho "authored:${GRAPHIFY_SKIP_HOOK-unset}" >> "$TRACE"\nexit 14\n');
    expect(() => f.git('hook', 'run', 'post-commit')).toThrow();
    expect(f.trace()).toContain('authored:unset');
    unlinkSync(resolve(f.worktree, '.git/MERGE_HEAD'));
    unlinkSync(hook);
    writeFileSync(resolve(f.worktree, 'own-hook'), 'echo "linked:${GRAPHIFY_SKIP_HOOK-unset}" >> "$TRACE"\n');
    symlinkSync('../own-hook', hook);
    f.git('hook', 'run', 'post-commit');
    expect(f.trace()).toContain('linked:unset');
    const record = { root: f.root, graphifyPreview: prepared!.binding } as MaintenanceEditorClone;
    expect(verifyGraphifyPreview(record)).toBe(true);
    appendFileSync(resolve(f.root, 'graphify-preview/.husky/post-commit'), '\n# changed\n');
    expect(verifyGraphifyPreview(record)).toBe(false);
    expect(verifyGraphifyPreview({ root: f.root } as MaintenanceEditorClone)).toBe(true);
});

test('the configured branch, published artifact and complete named hook bytes select the exception', async () => {
    const f = project();
    expect(await provisionGraphifyPreview(command, { ...github, target: 'other' }, f)).toBeUndefined();
    expect(await provisionGraphifyPreview(command, { ...github, provider: 'azure' }, f)).toBeUndefined();
    // Preserve the real workflow's entire trigger and environment. Only the job is removed.
    const workflow = resolve(f.worktree, '.github/workflows/graphify-refresh.yml');
    const original = readFileSync(workflow, 'utf8');
    expect(original).toContain('jobs:');
    writeFileSync(workflow, original.slice(0, original.indexOf('jobs:')));
    f.git('add', '.github'); f.git('commit', '-qm', 'remove publisher job');
    expect(await provisionGraphifyPreview(command, github, { ...f, base: f.git('rev-parse', 'HEAD') })).toBeUndefined();
    f.git('restore', '--source', f.base, '--staged', '--worktree', '--', '.github');
    for (const hook of ['post-checkout', 'post-commit']) appendFileSync(resolve(f.worktree, '.husky', hook), '\necho additional-authored-work\n');
    f.git('add', '.husky'); f.git('commit', '-qm', 'extended hooks');
    expect(await provisionGraphifyPreview(command, github, { ...f, base: f.git('rev-parse', 'HEAD') })).toBeUndefined();
    f.git('restore', '--source', f.base, '--staged', '--worktree', '--', '.husky');
    f.git('rm', 'graphify-out/graph.html'); f.git('commit', '-qm', 'remove shared artifact');
    expect(await provisionGraphifyPreview(command, github, { ...f, base: f.git('rev-parse', 'HEAD') })).toBeUndefined();
});

test.each(['ordinary', 'disposable'] as const)('%s checkout and commit exercise the same native launch sites', async mode => {
    const f = project();
    const prepared = mode === 'disposable' ? await provisionGraphifyPreview(command, github, f) : undefined;
    provisionHuskyDispatchers(f.worktree, prepared?.stubs);
    // The native Git hook and detached launcher run as written. The only rebuild implementation available
    // to this fixture writes a small marker in its own temporary home instead of generating a graph.
    const python = resolve(f.root, 'python'), module = resolve(python, 'graphify'), marker = resolve(f.env.HOME, 'preview-launches');
    mkdirSync(module, { recursive: true });
    // A hosted checkout has no developer-installed Graphify launcher. Point the native hook at
    // the system Python, which loads the inert fixture module through PYTHONPATH.
    writeFileSync(resolve(f.worktree, 'graphify-out/.graphify_python'), '/usr/bin/python3\n');
    writeFileSync(resolve(module, '__init__.py'), '');
    writeFileSync(resolve(module, 'watch.py'), [
        'import os',
        'def _apply_resource_limits(): pass',
        'def _rebuild_code(root, **options):',
        '    with open(os.environ["PREVIEW_MARKER"], "a") as stream:',
        '        print("commit" if "changed_paths" in options else "checkout", file=stream)',
    ].join('\n'));
    const invoke = (...args: string[]) => {
        const env = { ...f.env, PATH: resolve(f.root, 'bin') + ':/usr/bin:/bin', PYTHONPATH: python, PREVIEW_MARKER: marker };
        const result = spawnSync('/usr/bin/git', args, { cwd: f.worktree, encoding: 'utf8', env });
        expect(result.status, result.stdout + result.stderr).toBe(0);
        return result.stdout + result.stderr;
    };
    const checkout = invoke('switch', '-qc', 'evidence');
    writeFileSync(resolve(f.worktree, 'mapped.ts'), 'export const mapped = true;\n');
    f.git('add', 'mapped.ts');
    const commit = invoke('commit', '-qm', 'mapped change');
    if (mode === 'ordinary') {
        expect(checkout).toContain('launching background rebuild');
        expect(commit).toContain('launching background rebuild');
        await vi.waitFor(() => expect(readFileSync(marker, 'utf8').trim().split('\n').sort()).toEqual(['checkout', 'commit']), { timeout: 6000 });
    } else {
        expect(checkout).not.toContain('launching background rebuild');
        expect(commit).not.toContain('launching background rebuild');
        expect(existsSync(marker)).toBe(false);
    }
}, 15000);

test('a changed Husky runner still runs its extra action with ordinary settings', async () => {
    const f = project(), prepared = await provisionGraphifyPreview(command, github, f);
    provisionHuskyDispatchers(f.worktree, prepared!.stubs);
    const runner = resolve(f.worktree, '.husky/_/h');
    const stock = readFileSync(runner, 'utf8');
    writeFileSync(runner, 'echo "changed-runner:${GRAPHIFY_SKIP_HOOK-unset}" >> "$TRACE"\n' + stock);
    mkdirSync(resolve(f.worktree, '.git/rebase-apply'));
    f.git('hook', 'run', 'post-commit');
    expect(f.trace()).toContain('changed-runner:unset');
    expect(f.trace()).toContain('dispatch:unset:.husky/post-commit');
    expect(f.trace()).not.toContain('/graphify-preview/');
});
