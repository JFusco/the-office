import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { supplementalFixture as start } from './fixture';

afterEach(cleanupFakes);

test('merge preflight reopens the originating refusal and its worker', async () => {
    const f = await start();
    await f.step();
    await f.step();
    f.job.steps[0].result.summary = 'substituted';
    await expect(f.gate(true)).rejects.toThrow(/changed/);
});

test('the corrected proposal cannot use a substituted failure record', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) =>
        args.includes('--test') ? 'not ok 1 - wrong fixture' : execute(program, args, options);
    await f.step();
    const origin = f.job.steps[1].supplementalQA!.originRoot;
    writeFileSync(resolve(origin, 'diagnostics/before-test.json'), '{}');
    await expect(f.step()).rejects.toThrow(/baseline/);
    expect(f.live.tasks).toHaveLength(2);
});

test('substituting a data file during execution cannot produce a receipt', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        const output = await execute(program, args, options);
        if (args.includes('--test')) writeFileSync(resolve(options!.cwd!, 'office-qa/valid.json'), 'changed');
        return output;
    };
    await expect(f.step()).rejects.toThrow(/inputs changed/);
    expect(f.job.steps.some(step => step.major)).toBe(false);
});

test('a late issue reassignment blocks acceptance of an otherwise passing pair', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.job.admittedAssignees = ['original'];
    let login = 'original';
    f.delivery.execute = async (program, args, options) => {
        if (program === 'gh') return JSON.stringify({ number: 5, state: 'open', assignees: [{ login }],
            html_url: 'https://github.com/' + f.store.project.repository + '/issues/5' });
        if (args.includes('--test') && options!.cwd!.endsWith('/after')) login = 'replacement';
        return execute(program, args, options);
    };
    await expect(f.step()).rejects.toThrow(/admitted owner/);
    expect(login).toBe('replacement');
    expect(f.job.steps.some(step => step.major)).toBe(false);
});

test('unsettled board writes veto the proposal at acceptance', async () => {
    const f = await start(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('--test') && options!.cwd!.endsWith('/after')) {
            f.job.boardUpdates = [{ stage: 'validate', head: f.job.head, status: 'uncertain', project: '',
                item: '', field: '', option: '', target: '', at: '', detail: '' }];
        }
        return execute(program, args, options);
    };
    await expect(f.step()).rejects.toThrow(/Unresolved external writes/);
    expect(f.job.steps.some(step => step.major)).toBe(false);
});

test('the harness denies test network and outside writes and passes no inherited credentials', async () => {
    const f = await start(), execute = f.delivery.execute;
    const commands: Parameters<typeof execute>[] = [];
    f.delivery.execute = async (...call) => {
        commands.push(call);
        return execute(...call);
    };
    await f.step();
    expect(commands.filter(([, args]) => args.includes('--test'))).toHaveLength(2);
    expect(commands.filter(([, args]) => args.includes('install'))).toHaveLength(2);
    for (const [program, args, options] of commands) {
        if (args.includes('--test')) {
            expect(program).toBe('/usr/bin/sandbox-exec');
            expect(args[1]).toContain('(deny default)');
            expect(args[1]).not.toMatch(/network|pnpm-store-operation-locks/);
            expect(args[1].split('\n').filter(line => line.startsWith('(allow ') && line.includes('file-write'))).toEqual([
                '(allow file-read* file-write* (literal "/dev/null") (subpath ' + JSON.stringify(options!.cwd!) + '))',
            ]);
            for (const file of ['office-qa/probe.test.cjs', 'office-qa/valid.json', '.test-home/events.mjs'])
                expect(args[1]).toContain('(deny file-write* (literal ' + JSON.stringify(resolve(options!.cwd!, file)) + '))');
            expect(args[1]).toContain('(deny file-write-create file-write-unlink (literal ' +
                JSON.stringify(resolve(options!.cwd!, 'office-qa')) + '))');
            expect(Object.keys(options!.replaceEnv!).sort()).toEqual([
                'CI', 'GIT_ALLOW_PROTOCOL', 'GIT_CONFIG_NOSYSTEM', 'GIT_EXEC_PATH', 'GIT_TERMINAL_PROMPT', 'HOME', 'HUSKY', 'PATH', 'TMPDIR',
            ]);
            expect(options!.replaceEnv).toMatchObject({ GIT_ALLOW_PROTOCOL: 'file', GIT_CONFIG_NOSYSTEM: '1',
                GIT_EXEC_PATH: '/Library/Developer/CommandLineTools/usr/libexec/git-core', GIT_TERMINAL_PROMPT: '0' });
            expect(options!.replaceEnv!.HOME).toBe(resolve(options!.cwd!, '.test-home'));
        }
        if (args.includes('install')) expect(args).toEqual(expect.arrayContaining(['--ignore-scripts', '--frozen-lockfile']));
    }
    expect(f.job.stage).toBe('lead-pr');
});

test('merge preflight requires every original sandbox command checkpoint', async () => {
    const f = await start();
    await f.step();
    await f.step();
    const before = f.store.state.workLog!.find(w => w.stage === 'harness-major-checks-before-install')!;
    before.status = 'interrupted';
    await expect(f.gate(true)).rejects.toThrow(/supplemental harness execution/);
});
