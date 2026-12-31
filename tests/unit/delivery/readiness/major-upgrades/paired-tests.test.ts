import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { sha } from '../../../../../server/store/readback-evidence';
import { testSandbox } from '../../../../../server/delivery/readiness/major-upgrades/paired-tests';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';
afterEach(cleanupFakes);

test('the test policy protects selected files and their ancestor entries', () => {
    const cwd = '/archive', file = '/archive/pkg/tests/usage.test.ts';
    const policy = testSandbox(cwd, [], false, [file]);
    expect(policy).toContain('(allow file-read* file-write* (literal "/dev/null") (subpath "/archive"))');
    expect(policy).toContain('(deny file-write* (literal "' + file + '"))');
    for (const dir of ['/archive', '/archive/pkg', '/archive/pkg/tests'])
        expect(policy).toContain('(deny file-write-create file-write-unlink (literal "' + dir + '"))');
    expect(policy).not.toContain('paired-results.json');
});

test.each([
    ['vitest', 'complete'], ['vitest-node', 'complete'], ['vitest', 'stdout only'], ['vitest', 'conflicting'],
] as const)('%s checks timed passing leaves with %s completion evidence', async (runner, completion) => {
    const f = majorFixture(), execute = f.delivery.execute;
    f.live.runner = runner;
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec' && args.includes('--reporter=tap')) {
            expect(args).toContain('node_modules/vitest/vitest.mjs');
            const preload = resolve(options!.cwd!, '.test-home/vitest-completion.mjs');
            expect(args.indexOf('--import=' + preload)).toBe(args.indexOf('node_modules/vitest/vitest.mjs') - 1);
            expect(args[1]).toContain('(deny file-write* (literal ' + JSON.stringify(preload) + '))');
            expect(args.includes('--config=.test-home/paired.config.mjs')).toBe(runner === 'vitest-node');
            expect(args).toContain('--reporter=' + resolve(options!.cwd!, '.test-home/vitest-results.mjs'));
            const assertionResults = ['supports usage', 'rejects invalid'].map(title => ({
                title, ancestorTitles: ['suite'], status: 'passed', duration: 0, failureMessages: [],
            }));
            const report = JSON.stringify({
                success: true, numFailedTestSuites: 0, numFailedTests: 0, numTotalTests: 2, numPassedTests: 2,
                testResults: [{ name: resolve(options!.cwd!, 'usage.test.ts'), status: 'passed', assertionResults }],
            });
            writeFileSync(resolve(options!.cwd!, '.test-home/paired-results.json'), report);
            const stream = completion === 'stdout only' ? 'stdout' : 'stderr';
            options!.onOutput!(stream, 'other output\nOFFICE_TEST_REPORT_');
            options!.onOutput!(stream, 'SHA256=' + sha(report) + '\n');
            if (completion === 'conflicting') options!.onOutput!('stderr', 'OFFICE_TEST_REPORT_SHA256=' + sha('other report') + '\n');
            return ['ok 1 - usage.test.ts # time=1.73ms {', '    ok 1 - supports usage # time=0.90ms',
                '    ok 2 - suite # time=0.16ms {', '        ok 1 - rejects invalid # time=0.09ms', '    }', '}'].join('\n');
        }
        return execute(program, args, options);
    };
    await f.gate();
    if (completion !== 'complete') {
        await expect(f.step()).rejects.toMatchObject({ evidence: { step: 'test', outcome: 'incomplete', exit: 0 } });
        expect(f.job.steps).toHaveLength(0);
        return;
    }
    await f.step();
    expect(f.job.stage).toBe('lead-pr');
    await expect(f.gate(true)).rejects.toThrow('stale');
    await f.step();
    expect(await f.gate(true)).toBe(false);
});

test.each(['missing', 'skipped', 'failed'])('a %s negative control on the new version cannot pass', async outcome => {
    const f = majorFixture(), execute = f.delivery.execute;
    const commands: string[][] = [];
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/sandbox-exec' && args.includes('--test')) {
            expect(args[1]).toContain('(deny default)');
            expect(args[1]).not.toContain('network-outbound');
            expect(Object.keys(options!.replaceEnv!).sort()).toEqual([
                'CI', 'GIT_ALLOW_PROTOCOL', 'GIT_CONFIG_NOSYSTEM', 'GIT_EXEC_PATH', 'GIT_TERMINAL_PROMPT', 'HOME', 'HUSKY', 'PATH', 'TMPDIR',
            ]);
            expect(options!.replaceEnv!.GIT_ALLOW_PROTOCOL).toBe('file');
            expect(options!.replaceEnv!.PATH).toMatch(/^\/Library\/Developer\/CommandLineTools\/usr\/bin:/);
            expect(args[1]).toContain('/Library/Developer/CommandLineTools/usr/bin/git');
            expect(args[1]).not.toContain('Xcode.app');
            commands.push(args.slice(3));
            if (commands.length === 2) {
                if (outcome === 'failed') throw Error('failed');
                return 'ok 1 - supports usage\n' + (outcome === 'skipped' ? 'ok 2 - rejects invalid # SKIP' : '');
            }
        }
        return execute(program, args, options);
    };
    await f.gate();
    await expect(f.step()).rejects.toThrow(/negative control|failed/);
    expect(commands).toHaveLength(2);
    expect(commands[1]).toEqual(commands[0]);
    expect(f.job.steps).toHaveLength(0);
});
