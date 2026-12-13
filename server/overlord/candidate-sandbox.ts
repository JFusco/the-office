import { lstatSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { command } from '../workers/process';

const sandbox = '/usr/bin/sandbox-exec';
const literal = (path: string) => '(literal ' + JSON.stringify(path) + ')';
const tree = (path: string) => '(subpath ' + JSON.stringify(path) + ')';

/** Node resolves its entry and cwd component by component. Do not grant reads of sibling data. */
function ancestors(path: string) {
    const dirs: string[] = [];
    for (let dir = dirname(path); dir !== '/'; dir = dirname(dir)) dirs.push(literal(dir));
    return dirs;
}

type Tool = 'typecheck' | 'build' | 'ui' | 'regression';

/** No network, shell, package manager, writable source, Git contents or real home.
 * One private workspace per command, including its build output and Vitest temporary files. */
export async function candidateCheck(execute: typeof command, cwd: string, tool: Tool, test?: string,
    output?: (stream: string, chunk: string) => void) {
    const os = lstatSync(sandbox);
    if (process.platform !== 'darwin' || !os.isFile() || os.uid !== 0 || os.mode & 0o022 ||
        realpathSync(cwd) !== cwd || !lstatSync(join(cwd, '.git')).isDirectory()) throw Error('Test isolation unavailable');
    const node = realpathSync(process.execPath), dependencies = join(cwd, 'node_modules');
    const installed = (path: string) => {
        const actual = realpathSync(path);
        if (!actual.startsWith(dependencies + '/')) throw Error('External test runner refused');
        return actual;
    };
    const vite = installed(join(dependencies, 'vite'));
    const compiler = installed(join(dirname(vite), 'esbuild'));
    const esbuild = installed(join(dirname(compiler), '@esbuild/darwin-' + process.arch + '/bin/esbuild'));
    const entry = installed(join(dependencies, tool === 'typecheck' ? 'typescript/bin/tsc'
        : tool === 'build' ? 'vite/bin/vite.js' : 'vitest/vitest.mjs'));
    const scratch = mkdtempSync(join(cwd, '.git/office-test-'));
    try {
        const profile = [
            '(version 1)(deny default)(deny network*)(allow process-fork)(allow signal (target self))(allow sysctl-read)',
            '(allow process-exec ' + [node, esbuild].map(literal).join(' ') + ')',
            '(allow file-read-data (literal "/"))',
            '(allow file-read* ' + [cwd, '/usr/lib', '/usr/share', '/System', '/private/var/db/timezone'].map(tree).join(' ') +
                ' ' + [node, '/dev/null', '/dev/urandom', '/dev/random'].map(literal).join(' ') + ')',
            '(deny file-read* ' + tree(join(cwd, '.git')) + ')',
            '(allow file-read-metadata ' + [...ancestors(node), ...ancestors(scratch)].join(' ') + ')',
            '(allow file-read* file-write* ' + tree(scratch) + ')(allow file-write* (literal "/dev/null"))',
        ].join('\n');
        const replaceEnv = { HOME: scratch, TMPDIR: scratch, XDG_CONFIG_HOME: scratch, PATH: dirname(node),
            CI: 'true', NO_COLOR: '1', LC_ALL: 'C', ESBUILD_BINARY_PATH: esbuild };
        const args = tool === 'typecheck' ? ['--noEmit']
            : tool === 'build' ? ['build', '--configLoader', 'runner', '--outDir', join(scratch, 'dist')]
            : testArgs(scratch, tool, test);
        return await execute(sandbox, ['-p', profile, node, entry, ...args],
            { cwd, replaceEnv, timeout: tool === 'regression' ? 180_000 : 600_000, onOutput: output });
    } finally { rmSync(scratch, { recursive: true, force: true }); }
}

function testArgs(scratch: string, tool: 'ui' | 'regression', test?: string) {
    const config = join(scratch, 'unit.ts');
    const reporter = tool === 'regression' ? "[['json', { stdout: true }]]" : "['default']";
    // A numeric host avoids DNS. The runner has no permission to connect or listen.
    writeFileSync(config, "import base from '../../vitest.config.ts';\n" +
        "export default { ...base, server: {host: '127.0.0.1'}, test: {...base.test, reporters: " + reporter + "}};\n",
    { flag: 'wx', mode: 0o600 });
    if (tool === 'regression' && !test) throw Error('Missing regression test');
    return ['run', '--configLoader', 'runner', '--project', 'unit', '--pool=threads',
        '--maxWorkers=1', '--no-file-parallelism', '--no-cache', '--no-fsModuleCache', '--silent=true',
        '--config', config, tool === 'ui' ? 'tests/unit/ui' : test!];
}
