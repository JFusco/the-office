import { createHash } from 'node:crypto';
import { gitEnvironment } from './clone-git-environment';
import { HUSKY_HOOKS } from './editor-hooks';
import type { command } from '../../workers/process';

type Execute = typeof command;

/**
 * The program a committed hook launches detached (#612), as its exact text. The Graphify hooks a CMS candidate
 * commits (`post-commit`, `post-checkout`) start `python -c _src` in a new session and return at once, so only the
 * harness's own process scan can see that program run and end (`editor-settlement.ts`). The program is read from the
 * candidate's committed hook at its base, from the clone's objects, never from a file the editor can change.
 */
export interface DetachedPayload { hook: string; sha256: string; text?: string; unreadable?: string }

const MARK = "_src = '''", END = "'''";
/** The supported launcher: the Graphify hook's own lines, which start exactly `_src` in a new session. */
const COMMAND = "_cmd = [sys.executable, '-c', _src]", LAUNCH = 'subprocess.Popen(_cmd, start_new_session=True';
const digest = (text: string) => createHash('sha256').update(text).digest('hex');

/**
 * The hook's detached program, or nothing when the hook never names a new session. The program is the text of its
 * one `_src = '''…'''` block, and only when the hook launches that block through the supported launcher: one
 * `_cmd = [sys.executable, '-c', _src]` and one `subprocess.Popen(_cmd, start_new_session=True…`, with `_src` and
 * `_cmd` assigned nowhere else. It is taken as the exact argument only when neither the shell's double quotes nor
 * Python's string would change it (no backslash, `$`, backtick or double quote, printable ASCII and newlines only).
 * Any other shape is recorded as unreadable, so a process it starts can never be credited.
 */
export function detachedPayload(hook: string, text: string): DetachedPayload | undefined {
    if (!text.includes('start_new_session')) return undefined;
    const unreadable = (reason: string): DetachedPayload => ({ hook, sha256: '', unreadable: reason });
    const lines = text.split('\n').map(line => line.trim());
    if (lines.filter(line => line === COMMAND).length !== 1 || lines.filter(line => line.startsWith(LAUNCH)).length !== 1
        || lines.filter(line => /^_cmd\s*=/.test(line)).length !== 1 || lines.filter(line => /^_src\s*=/.test(line)).length !== 1)
        return unreadable('it does not start its _src block through the supported launcher');
    const start = text.indexOf(MARK);
    if (start < 0 || text.indexOf(MARK, start + 1) >= 0) return unreadable('its detached program is not one _src block');
    const end = text.indexOf(END, start + MARK.length);
    if (end < 0) return unreadable('its _src block is not closed');
    const payload = text.slice(start + MARK.length, end);
    if (!payload.trim() || /[^\n\x20-\x7e]|[\\$`"]/.test(payload)) return unreadable('its _src block is not taken literally by the shell and Python');
    return { hook, sha256: digest(payload), text: payload };
}

/** The detached programs of the candidate's committed `.husky` hooks at `base`, read from the clone's own objects. */
export async function committedPayloads(execute: Execute, worktree: string, base: string): Promise<DetachedPayload[]> {
    const git = async (args: string[]) => (await execute('git', ['-c', 'core.hooksPath=/dev/null', ...args], { cwd: worktree, timeout: 30000, replaceEnv: gitEnvironment() }));
    const payloads: DetachedPayload[] = [];
    // One NUL-terminated row per committed entry under `.husky/`: `<mode> <type> <object>\t<path>`.
    for (const row of (await git(['ls-tree', '-z', base, '--', '.husky/'])).split('\0').filter(Boolean)) {
        // The path is everything after the first tab, compared whole: a name with a tab in it is not a hook.
        const tab = row.indexOf('\t');
        if (tab < 0) throw new Error('The committed hooks listing is malformed');
        const [mode, type, object] = row.slice(0, tab).split(' '), path = row.slice(tab + 1);
        const hook = HUSKY_HOOKS.find(name => path === `.husky/${name}`);
        if (!hook || type !== 'blob' || !/^100(644|755)$/.test(mode)) continue;
        const payload = detachedPayload(hook, await git(['cat-file', 'blob', object]));
        if (payload) payloads.push(payload);
    }
    return payloads;
}
