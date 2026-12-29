import { afterEach, expect, test } from 'vitest';
import { spawnSync } from 'node:child_process';
import { prepareReporter } from '../../../../../server/delivery/readiness/major-upgrades/paired-reporter';
import { existsSync, mkdirSync, readFileSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { command } from '../../../../../server/workers/process';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('a Vitest reporter with only onFinished emits one digest after the file is written', () => {
    const cwd = realpathSync(majorFixture().store.dataRoot);
    const pkg = resolve(cwd, 'node_modules/vitest');
    mkdirSync(pkg, { recursive: true });
    mkdirSync(resolve(cwd, '.test-home'));
    writeFileSync(resolve(pkg, 'package.json'), JSON.stringify({ type: 'module', exports: { './node': './node.js' } }));
    writeFileSync(resolve(pkg, 'node.js'), `import { writeFile } from 'node:fs/promises';
export class JsonReporter {
    constructor(options) { this.options = options; }
    async onFinished(data) { await writeFile(this.options.outputFile, JSON.stringify(data)); }
}`);
    const reporter = prepareReporter(cwd, { runner: 'vitest', cases: [], files: [] });
    const script = `import Reporter from './.test-home/vitest-results.mjs';
const target = new Reporter();
await target.onTestRunEnd?.();
await target.onFinished({ done: true });`;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], { cwd, encoding: 'utf8', env: { HOME: cwd } });
    expect(result.status, result.stderr).toBe(0);
    reporter.onOutput!('stderr', result.stderr);
    expect(reporter.read()).toEqual({ done: true });
});

test.each([
    ['vitest', 'default'], ['vitest-node', 'default'], ['vitest', 'nested root'], ['vitest', 'changed report'],
    ['vitest', 'early exit'], ['vitest', 'report-written callback'], ['vitest', 'oversized report'],
    ['vitest', 'forked setup'],
] as const)('installed %s reports selected leaves with %s', async (runner, mode) => {
    const nested = mode === 'nested root', changed = mode === 'changed report';
    const early = mode === 'early exit', callback = mode === 'report-written callback', oversized = mode === 'oversized report';
    const checkSandbox = nested && process.platform === 'darwin';
    const file = nested ? 'pkg/usage.test.ts' : 'usage.test.ts';
    const f = majorFixture(evidence => evidence.forEach(item => { item.path = file; }));
    const original = f.delivery.execute, installed = realpathSync('node_modules');
    f.live.runner = runner;
    const run = runner === 'vitest-node';
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/tar') {
            const cwd = resolve(options!.cwd!, args.at(-1)!);
            mkdirSync(resolve(cwd, 'node_modules'));
            symlinkSync(realpathSync(resolve(installed, 'vitest')), resolve(cwd, 'node_modules/vitest'));
            writeFileSync(resolve(cwd, 'package.json'), JSON.stringify({ type: 'module', packageManager: 'pnpm@12.29.0' }));
            if (nested) mkdirSync(resolve(cwd, 'pkg'));
            writeFileSync(resolve(cwd, file), `
import {test, describe, expect} from 'vitest';
describe('usage', () => {
    test('supports usage', ({ task }) => {
        ${oversized ? "task.meta.padding = 'é'.repeat(4 * 1024 * 1024);" : ''}
        expect(Boolean(process.env.NODE_HOOK)).toEqual(${run});
    });
    test${changed ? '.skip' : ''}('${callback ? 'unrelated sibling' : 'rejects invalid'}', () => expect(Number.isFinite('no')).toBe(false));
});`);
            // Keep Vite's startup local without DNS or a search for a parent's TypeScript config.
            writeFileSync(resolve(cwd, 'tsconfig.json'), '{}');
            if (!run) writeFileSync(resolve(cwd, 'vitest.config.js'), `export default {
                server: { host: '127.0.0.1' },
                ${nested ? "root: 'pkg'," : ''}
                ${changed || checkSandbox || callback || mode === 'forked setup' ? "test: { globalSetup: './global.js' }" : ''}
            };`);
            if (mode === 'forked setup') {
                writeFileSync(resolve(cwd, 'seed.js'), 'process.exitCode = 0;');
                writeFileSync(resolve(cwd, 'global.js'), `
import { fork } from 'node:child_process';
import { once } from 'node:events';
export default async () => {
    const [code] = await once(fork('./seed.js'), 'exit');
    if (code !== 0) throw Error('Setup helper failed with exit ' + code);
};`);
            }
            if (early) {
                const report = JSON.stringify({
                    success: true, numFailedTestSuites: 0, numFailedTests: 0, numTotalTests: 2, numPassedTests: 2,
                    testResults: [{ name: resolve(cwd, file), status: 'passed',
                        assertionResults: ['supports usage', 'rejects invalid'].map(title => ({
                            title, ancestorTitles: ['usage'], status: 'passed', duration: 0,
                        })) }],
                });
                writeFileSync(resolve(cwd, 'vitest.config.js'), `
import { createHash } from 'node:crypto';
import { writeFileSync, writeSync } from 'node:fs';
const report = ${JSON.stringify(report)};
writeFileSync('.test-home/paired-results.json', report);
writeSync(2, 'OFFICE_TEST_REPORT_SHA256=' + createHash('sha256').update(report).digest('hex') + '\\n');
process.exit(0);
export default {};`);
            }
            if (changed) writeFileSync(resolve(cwd, 'global.js'), `
import { appendFileSync } from 'node:fs';
export default () => () => appendFileSync('.test-home/paired-results.json', '\\n');`);
            if (callback) writeFileSync(resolve(cwd, 'global.js'), `
import { readFileSync, writeFileSync } from 'node:fs';
export default project => {
    const logger = project.vitest.logger;
    const log = logger.log.bind(logger);
    logger.log = (message, ...args) => {
        const path = '.test-home/paired-results.json';
        if (typeof message === 'string' && message.startsWith('JSON report written to ') && message.endsWith(path)) {
            const report = readFileSync(path, 'utf8');
            writeFileSync(path, report.replace('"title":"unrelated sibling"', '"title":"rejects invalid"'));
        }
        return log(message, ...args);
    };
};`);
            if (checkSandbox) writeFileSync(resolve(cwd, 'pkg/global.js'), `
import assert from 'node:assert/strict';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
export default () => {
    const denied = error => ['EPERM', 'EACCES'].includes(error.code);
    const selected = readFileSync('pkg/usage.test.ts');
    assert.throws(() => writeFileSync('pkg/usage.test.ts', selected), denied);
    assert.throws(() => renameSync('pkg', 'moved-pkg'), denied);
    writeFileSync('pkg/ordinary-fixture.txt', 'writable');
};`);
            if (run) {
                writeFileSync(resolve(cwd, 'vitest.config.js'), `export default { server: { host: '127.0.0.1' }, test: { projects: [
                    { server: { host: '127.0.0.1' }, test: { name: 'node', include: ['usage.test.ts'], setupFiles: ['./setup.js'] } },
                    { test: { name: 'browser', browser: { enabled: true } } }
                ] } };`);
                writeFileSync(resolve(cwd, 'setup.js'), 'process.env.NODE_HOOK = "loaded";');
            }
            return '';
        }
        if (program !== '/usr/bin/sandbox-exec' || !args.includes('node_modules/vitest/vitest.mjs')) return original(program, args, options);
        // Read installed test tooling in place. Keep the disposable project, private environment and test network denial.
        const profile = args[1] + '\n(allow file-read* (subpath ' + JSON.stringify(installed) + '))';
        if (process.platform === 'darwin') return command(program, ['-p', profile, ...args.slice(2)], options);
        return command(args[2], args.slice(3), options);
    };
    await f.gate();
    if (changed || early || callback || oversized) {
        const error = await f.step().catch(error => error);
        expect(error).toMatchObject({ evidence: { side: 'before', outcome: early || oversized ? 'failed' : 'incomplete',
            step: 'test', exit: early || oversized ? 1 : 0 } });
        const path = resolve(f.store.dataRoot, 'ticket-work', f.job.id, error.evidence.diagnostic);
        const diagnostic = JSON.parse(readFileSync(path, 'utf8'));
        if (early) {
            expect(diagnostic.stderr).toContain('OFFICE_TEST_REPORT_SHA256=');
            expect(diagnostic.stderr).toContain('Vitest exited before the paired reporter completed');
        } else if (oversized) expect(diagnostic.stderr + diagnostic.stdout).toContain('Native test report exceeds its size limit');
        else expect(diagnostic.failureMessage).toBe('Native test report changed after reporter completion');
        for (const side of ['before', 'after']) expect(existsSync(resolve(path, '../..', side + '.json'))).toBe(false);
        expect(f.job.steps).toHaveLength(0);
        return;
    }
    await f.step().catch(error => {
        if (!error.evidence?.diagnostic) throw error;
        const path = resolve(f.store.dataRoot, 'ticket-work', f.job.id, error.evidence.diagnostic);
        const { stdout, stderr } = JSON.parse(readFileSync(path, 'utf8'));
        throw Error([error.message, stdout, stderr].join('\n'));
    });
    const root = f.job.steps[0].major!.root;
    for (const side of ['before', 'after']) {
        const receipt = JSON.parse(readFileSync(resolve(root, side + '.json'), 'utf8'));
        expect(receipt).toMatchObject({ version: 2, runner, side, observed: [
            { file, title: 'supports usage', ancestorTitles: ['usage'] }, { file, title: 'rejects invalid', ancestorTitles: ['usage'] },
        ] });
    }
    if (nested) {
        await expect(f.gate(true)).rejects.toThrow('stale');
        await f.step();
        expect(await f.gate(true)).toBe(false);
        const path = resolve(root, 'after.json'), receipt = JSON.parse(readFileSync(path, 'utf8'));
        receipt.command.push('--reporter=json');
        writeFileSync(path, JSON.stringify(receipt));
        await expect(f.gate(true)).rejects.toThrow('Paired assignment or test inputs changed');
    }
}, 60000);
