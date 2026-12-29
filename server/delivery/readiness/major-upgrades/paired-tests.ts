import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { readArtifact, rootArtifact } from '../../../store/readback-evidence';
import { withPairedWork } from './qa-process';
import { qaCommand } from './qa-command';
import { saveQACommand } from './qa-diagnostics';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../../src/shared';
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
export async function pairedTests(delivery: Pick<GitHubDelivery, 'execute' | 'store' | 'engine'>,
    job: Pick<TicketJob, 'id' | 'key'>, scratch: string, root: string, input: Candidate, result: StageResult, guard: () => void) {
    const cases = regressionCases(result), files = [...new Set(cases.map(c => c.file))];
    const node = realpathSync(process.execPath);
    for (const file of files) {
        const hashes = ['before', 'after'].map(name => rootArtifact(resolve(scratch, name), resolve(scratch, name, file)).sha256);
        if (hashes[0] !== hashes[1]) throw Error('Regression inputs changed between revisions');
    }
    for (const [side, sha] of [['before', input.base], ['after', input.after]] as const) {
        const cwd = resolve(scratch, side), home = resolve(cwd, '.test-home');
        const install = ['install', '--frozen-lockfile', '--ignore-scripts', '--ignore-pnpmfile'];
        const check = { ...input, cases, side, executable: node, packageManager: '' };
        let pnpm = '';
        guard();
        try {
            const manifest = readArtifact({ dataRoot: cwd }, resolve(cwd, 'package.json'));
            const pin = JSON.parse(manifest.bytes.toString()).packageManager;
            if (typeof pin !== 'string') throw Error('Invalid package manager');
            const version = /^pnpm@(\d+\.\d+\.\d+)(?:\+sha\d+\.[a-f0-9]+)?$/.exec(pin)?.[1];
            if (!version) throw Error('Invalid package manager');
            check.packageManager = pin;
            pnpm = realpathSync(resolve(homedir(), 'Library/pnpm/.tools/pnpm', version, 'node_modules/pnpm/bin/pnpm.mjs'));
        } catch {
            return saveQACommand(root, { ...check, command: ['pnpm', ...install], step: 'install', outcome: 'unavailable',
                exit: null, signal: null, group: null, terminated: true, stdout: '',
                stderr: check.packageManager ? 'Pinned pnpm executable unavailable' : 'A pinned pnpm version is required for paired tests' });
        }
        const tools = [dirname(node), dirname(dirname(dirname(pnpm)))];
        mkdirSync(home);
        const replaceEnv = { HOME: home, TMPDIR: home, PATH: dirname(node) + ':/usr/bin:/bin', CI: 'true', HUSKY: '0' };
        const run = (command: string[], step: 'install' | 'test') => withPairedWork(delivery, job, side, step,
            control => qaCommand(delivery.execute, control, root,
                { ...check, command, step }, { profile: testSandbox(cwd, tools, step === 'install'), cwd, replaceEnv }));
        await run([pnpm, ...install], 'install');
        guard();
        const runner = result.evidence.find(e => e.id === 'positive')!.environment;
        const config = '.test-home/paired.config.mjs';
        if (runner === 'vitest-node') writeFileSync(resolve(cwd, config), nodeProject, { flag: 'wx', mode: 0o600 });
        const command = runner === 'node' ? ['--test', '--test-reporter=tap', ...files]
            : ['node_modules/vitest/vitest.mjs', 'run', '--reporter=tap', '--pool=threads',
                ...(runner === 'vitest-node' ? ['--config=' + config] : []), ...files];
        const output = await run(command, 'test');
        writeFileSync(resolve(root, side + '.json'), JSON.stringify({ sha, cases, command, exit: 0, output }), { flag: 'wx', mode: 0o600 });
    }
}
