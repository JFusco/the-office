import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { readArtifact, rootArtifact } from '../../../store/readback-evidence';
import type { Execute } from '../../board/project-graphql';
import type { StageResult } from '../../../../src/shared';
import type { Candidate } from './candidate';

export function regressionCases(result: StageResult) {
    const cases = ['positive', 'negative'].map(id => {
        const entries = result.evidence.filter(e => e.id === id), item = entries[0];
        if (entries.length !== 1 || item.kind !== 'checks' || item.commit !== result.commit ||
            !/^[a-zA-Z0-9_][\w./-]*\.test\.[cm]?[jt]sx?$/.test(item.path) || item.path.includes('..') ||
            !item.summary.trim() || /[\r\n]/.test(item.summary)) throw Error('Expected two named regression cases');
        return { id, file: item.path, title: item.summary.trim() };
    });
    const runners = result.evidence.filter(e => ['positive', 'negative'].includes(e.id)).map(e => e.environment);
    if (!['node', 'vitest', 'vitest-node'].includes(runners[0]) || runners[0] !== runners[1]) throw Error('Expected one supported test runner');
    if (cases[0].title === cases[1].title) throw Error('A distinct negative control is required');
    return cases;
}

/** Only the dependency installer may use the network. Tests get a private HOME, no inherited environment and no outside writes. */
export function testSandbox(directory: string, tools: string[], install: boolean) {
    const read = ['/System', '/usr', '/bin', '/Library/Apple', '/private/etc/ssl', '/private/var/db/timezone', ...tools, directory];
    return ['(version 1)', '(deny default)', '(allow signal (target self))', '(allow file-map-executable)', '(allow process-fork process-exec sysctl-read mach-lookup file-read-metadata)',
        '(allow file-read* ' + read.map(path => '(subpath ' + JSON.stringify(path) + ')').join(' ') + ')',
        '(allow file-read* file-write* (literal "/dev/null") (subpath ' + JSON.stringify(directory) + '))',
        '(allow file-read* (literal "/") (literal "/dev/urandom") (literal "/dev/random"))',
        install ? '(allow network-outbound)(allow file-read* file-write* (subpath "/private/tmp/pnpm-store-operation-locks-' + process.getuid!() + '"))' : ''].join('\n');
}

// Selecting by CLI name still initializes unrelated Storybook plugins. Keep the original Node project and its hooks.
const nodeProject = `import original from "../vitest.config.js";
const projects = original.test.projects.filter(project => project?.test?.name === "node");
if (projects.length !== 1 || projects[0].test.browser?.enabled) throw Error("Expected one Node project");
export default { ...original, test: { ...original.test, projects } };`;

/** Each command and receipt belongs to the harness. Models select test files and judge coverage only. */
export async function pairedTests(execute: Execute, scratch: string, root: string, input: Candidate, result: StageResult) {
    const cases = regressionCases(result), files = [...new Set(cases.map(c => c.file))];
    const node = realpathSync(process.execPath);
    for (const file of files) {
        const hashes = ['before', 'after'].map(name => rootArtifact(resolve(scratch, name), resolve(scratch, name, file)).sha256);
        if (hashes[0] !== hashes[1]) throw Error('Regression inputs changed between revisions');
    }
    for (const [side, sha] of [['before', input.base], ['after', input.after]]) {
        const cwd = resolve(scratch, side), home = resolve(cwd, '.test-home');
        const manifest = readArtifact({ dataRoot: cwd }, resolve(cwd, 'package.json'));
        const version = /^pnpm@(\d+\.\d+\.\d+)(?:\+sha\d+\.[a-f0-9]+)?$/.exec(JSON.parse(manifest.bytes.toString()).packageManager)?.[1];
        if (!version) throw Error('A pinned pnpm version is required for paired tests');
        const pin = resolve(homedir(), 'Library/pnpm/.tools/pnpm', version);
        const pnpm = realpathSync(resolve(pin, 'node_modules/pnpm/bin/pnpm.mjs'));
        const tools = [dirname(node), dirname(dirname(dirname(pnpm)))];
        mkdirSync(home);
        const replaceEnv = { HOME: home, TMPDIR: home, PATH: dirname(node) + ':/usr/bin:/bin', CI: 'true', HUSKY: '0' };
        const run = (args: string[], install = false) => execute('/usr/bin/sandbox-exec',
            ['-p', testSandbox(cwd, tools, install), node, ...args], { cwd, replaceEnv, timeout: 600000 });
        await run([pnpm, 'install', '--frozen-lockfile', '--ignore-scripts', '--ignore-pnpmfile'], true);
        const runner = result.evidence.find(e => e.id === 'positive')!.environment;
        const config = '.test-home/paired.config.mjs';
        if (runner === 'vitest-node') writeFileSync(resolve(cwd, config), nodeProject, { flag: 'wx', mode: 0o600 });
        const command = runner === 'node' ? ['--test', '--test-reporter=tap', ...files]
            : ['node_modules/vitest/vitest.mjs', 'run', '--reporter=tap', '--pool=threads',
                ...(runner === 'vitest-node' ? ['--config=' + config] : []), ...files];
        const output = await run(command);
        writeFileSync(resolve(root, side + '.json'), JSON.stringify({ sha, cases, command, exit: 0, output }), { flag: 'wx', mode: 0o600 });
        if (!cases.every(c => output.split('\n').some(line => /^\s*ok \d+ - /.test(line) &&
            !/ # (skip|todo)/i.test(line) && line.trimEnd().replace(/ # time=\d+(?:\.\d+)?ms$/, '').endsWith(' - ' + c.title))))
            throw Error('Paired test output lacks a passing positive case or negative control');
    }
}
