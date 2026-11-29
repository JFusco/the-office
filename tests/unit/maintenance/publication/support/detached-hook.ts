/**
 * A synthetic committed hook in the shape of the CMS Graphify `post-commit` (#612): a shell hook whose Python launcher
 * starts `sys.executable -c _src` in a new session, through the Graphify launcher's own lines, and returns at once.
 * `program` is the `_src` text.
 */
export const detachedHook = (program: string, python = 'python3') => `#!/bin/sh
# synthetic detached hook
[ "\${OFFICE_FIXTURE_SKIP:-0}" = "1" ] && exit 0
${python} -c "import os, subprocess, sys
_src = '''${program}'''
_kw = dict(stdout=subprocess.DEVNULL, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, cwd=os.getcwd(), close_fds=True)
_cmd = [sys.executable, '-c', _src]
subprocess.Popen(_cmd, start_new_session=True, **_kw)
"
`;
/** A short detached program: it works for `seconds`, then ends. */
export const sleeper = (seconds: number) => `\nimport time\ntime.sleep(${seconds})\n`;
