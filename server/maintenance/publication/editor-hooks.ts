import { createHash } from 'node:crypto';
import { chmodSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';

/**
 * Husky 9.1.7's hook dispatchers for the candidate's authored hooks in the editor's private clone (#612). Husky's own
 * installer first runs `git config core.hooksPath .husky/_` and stops when that fails, before it writes a file; the
 * clone's `config` is denied to the editor, so in the clone it writes nothing and no authored hook runs. When the
 * candidate selects `.husky/_`, the harness provisions the pinned runner and dispatchers once as it makes the clone,
 * and binds it in the clone's record. The authored hooks (`.husky/<hook>`) stay the candidate's committed content.
 */

/** Husky's hooks path, relative to the worktree. Only a candidate that selects it gets the dispatchers. */
export const HUSKY_HOOKS_PATH = '.husky/_';
/** Every hook Husky 9.1.7's installer writes a dispatcher for, in its order. */
export const HUSKY_HOOKS: readonly string[] = Object.freeze(['pre-commit', 'pre-merge-commit', 'prepare-commit-msg', 'commit-msg', 'post-commit',
    'applypatch-msg', 'pre-applypatch', 'post-applypatch', 'pre-rebase', 'post-rewrite', 'post-checkout', 'post-merge', 'pre-push', 'pre-auto-gc']);
/** Husky 9.1.7's runner `h`, byte for byte (sha256 `70200b20…`, the runner `push-destination.ts` pins). */
export const HUSKY_RUNNER = "#!/usr/bin/env sh\n[ \"$HUSKY\" = \"2\" ] && set -x\nn=$(basename \"$0\")\ns=$(dirname \"$(dirname \"$0\")\")/$n\n\n[ ! -f \"$s\" ] && exit 0\n\nif [ -f \"$HOME/.huskyrc\" ]; then\n\techo \"husky - '~/.huskyrc' is DEPRECATED, please move your code to ~/.config/husky/init.sh\"\nfi\ni=\"${XDG_CONFIG_HOME:-$HOME/.config}/husky/init.sh\"\n[ -f \"$i\" ] && . \"$i\"\n\n[ \"${HUSKY-}\" = \"0\" ] && exit 0\n\nexport PATH=\"node_modules/.bin:$PATH\"\nsh -e \"$s\" \"$@\"\nc=$?\n\n[ $c != 0 ] && echo \"husky - $n script failed (code $c)\"\n[ $c = 127 ] && echo \"husky - command not found in PATH=$PATH\"\nexit $c\n";
const STUB = "#!/usr/bin/env sh\n. \"$(dirname \"$0\")/h\"";
const DEPRECATED = "echo \"husky - DEPRECATED\n\nPlease remove the following two lines from $0:\n\n#!/usr/bin/env sh\n. \\\"\\$(dirname -- \\\"\\$0\\\")/_/husky.sh\\\"\n\nThey WILL FAIL in v10.0.0\n\"";

const digest = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const plainDirectory = (path: string) => { const stat = lstatSync(path, { throwIfNoEntry: false }); return !!stat?.isDirectory() && !stat.isSymbolicLink(); };

/** The pinned package's runner file mode, which the installer's copy keeps whatever the umask. */
const RUNNER_MODE = 0o644;

/**
 * Writes Husky 9.1.7's dispatchers into the clone's `.husky/_` as its installer does, in its order and with its
 * modes: the directory and the text files as created under the process umask, the stubs created as `0755` under it,
 * and the runner copied with the package file's own `0644`.
 */
export function provisionHuskyDispatchers(worktree: string, previewStubs: Partial<Record<'post-commit' | 'post-checkout', string>> = {}): void {
    const husky = resolve(worktree, '.husky'), dir = resolve(worktree, HUSKY_HOOKS_PATH);
    // `.husky` is the candidate's committed directory (or absent); a link there would lead outside the clone.
    if (lstatSync(husky, { throwIfNoEntry: false }) && !plainDirectory(husky)) throw new Error('The candidate\'s .husky is not a plain directory');
    if (lstatSync(dir, { throwIfNoEntry: false })) throw new Error(`The clone already has ${HUSKY_HOOKS_PATH}`);
    mkdirSync(dir, { recursive: true });
    const write = (name: string, contents: string, mode?: number) => writeFileSync(resolve(dir, name), contents, { flag: 'wx', ...(mode === undefined ? {} : { mode }) });
    write('.gitignore', '*');
    write('h', HUSKY_RUNNER);
    chmodSync(resolve(dir, 'h'), RUNNER_MODE);
    for (const hook of HUSKY_HOOKS) {
        const preview = hook === 'post-commit' || hook === 'post-checkout' ? previewStubs[hook] : undefined;
        write(hook, preview ?? STUB, 0o755);
    }
    write('husky.sh', DEPRECATED);
}

/** The dispatchers' names, modes and bytes, which the clone's record binds; any other state digests as itself. */
export function huskyDispatchersDigest(worktree: string): string {
    const husky = resolve(worktree, '.husky'), dir = resolve(worktree, HUSKY_HOOKS_PATH);
    if (!plainDirectory(husky) || !plainDirectory(dir)) return digest('not plain directories');
    return digest(readdirSync(dir).sort().map(name => {
        const entry = lstatSync(resolve(dir, name));
        return `${name}\n${entry.mode.toString(8)}\n${entry.isFile() && entry.nlink === 1 ? digest(readFileSync(resolve(dir, name))) : 'not a private file'}`;
    }).join('\n'));
}

/**
 * The runner sources `${XDG_CONFIG_HOME:-$HOME/.config}/husky/init.sh` before every hook, and the editor keeps the
 * service's `HOME` and no `XDG_CONFIG_HOME`. A file there could change or skip every authored hook, so its presence
 * stops the clone; it is checked by name only, never opened. A missing or relative home is unknown: the runner would
 * resolve it from the hook's own directory, so it counts as present.
 */
export function huskyInitPresent(home: string | undefined): boolean {
    return !home || !isAbsolute(home) || !!lstatSync(resolve(home, '.config', 'husky', 'init.sh'), { throwIfNoEntry: false });
}
