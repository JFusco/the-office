import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { expect, test } from 'vitest';
import { CommandFailure, type command } from '../../../server/workers/process';
import { regression, verifyCandidate } from '../../../server/overlord/candidate-check';

const name = 'tests/unit/ui/alert.test.ts';
function report(file: string, red = true) {
    const title = 'displays the outstanding item', status = red ? 'failed' : 'passed';
    return { success: !red, numTotalTests: 1, numTotalTestSuites: 1, numFailedTestSuites: Number(red), numPassedTestSuites: Number(!red),
        numPassedTests: Number(!red), numFailedTests: Number(red), numPendingTests: 0, numPendingTestSuites: 0, numTodoTests: 0,
        testResults: [{ status, name: file, message: '', assertionResults: [{ title, fullName: title, status, ancestorTitles: [],
            failureMessages: red ? ['AssertionError: expected value to match\n    at ' + file + ':8:4'] : [] }] }] };
}
// Only the launch envelope is exercised. No child, compiler, package manager or service is invoked.
test.runIf(process.platform === 'darwin')('every child is sandboxed and a non-clean failure cannot be accepted', async () => {
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'office-gate-')));
    try {
        mkdirSync(join(root, '.git'));
        mkdirSync(join(root, 'node_modules/vite'), { recursive: true });
        mkdirSync(join(root, 'node_modules/esbuild'));
        for (const path of ['typescript/bin/tsc', 'vite/bin/vite.js', 'vitest/vitest.mjs', '@esbuild/darwin-' + process.arch + '/bin/esbuild']) {
            const file = join(root, 'node_modules', path);
            mkdirSync(dirname(file), { recursive: true });
            writeFileSync(file, 'fixture');
        }
        let mode: 'red' | 'green' | 'broken' | 'gate' = 'red';
        const steps: string[] = [];
        const clean = () => expect(readdirSync(join(root, '.git'))).toEqual([]);
        const fake: typeof command = async (program, args, options) => {
            expect(program).toBe('/usr/bin/sandbox-exec');
            expect(args[1]).toContain('(deny network*)');
            expect(args[1]).toContain('(deny default)');
            expect(args[1]).not.toContain('/bin/sh');
            expect(args[1]).not.toContain('/pinned/pnpm');
            expect(args[1]).not.toContain('(allow network');
            expect(args[2]).toBe(realpathSync(process.execPath));
            expect(options?.env).toBeUndefined();
            expect(options?.replaceEnv).not.toHaveProperty('GH_TOKEN');
            expect(options?.replaceEnv?.HOME).toMatch(/^\//);
            if (mode === 'gate') {
                steps.push(args[3].slice(join(root, 'node_modules').length + 1));
                if (args[3].endsWith('/tsc')) expect(args.at(-1)).toBe('--noEmit');
                if (args[3].endsWith('vite.js')) expect(args.at(-1)).toBe(join(options!.replaceEnv!.HOME, 'dist'));
                if (args[3].endsWith('.mjs')) expect(args.at(-1)).toBe('tests/unit/ui');
                return '';
            }
            expect(args.at(-1)).toBe(name);
            expect(args).toContain('--silent=true');
            const config = readFileSync(String(args[args.indexOf('--config')+1]), 'utf8');
            expect(config).toContain('127.0.0.1');
            expect(config).toContain('stdout: true');
            const raw = JSON.stringify(report(join(root, name), mode !== 'green'));
            if (mode === 'green') return raw;
            options?.onOutput?.('stdout', raw);
            const error = new CommandFailure('synthetic', 'other', true);
            error.nativeExitCode = 1;
            error.interrupted = mode === 'broken';
            throw error;
        };
        const title = await regression(fake, root, name);
        clean();
        mode = 'green';
        await regression(fake, root, name, title);
        clean();
        mode = 'broken';
        await expect(regression(fake, root, name)).rejects.toThrow();
        clean();
        mode = 'gate';
        await verifyCandidate(fake, root);
        clean();
        expect(steps).toEqual(['typescript/bin/tsc', 'vite/bin/vite.js', 'vitest/vitest.mjs']);
        await expect(verifyCandidate(async () => { throw Error('internal'); }, root)).rejects.toThrow('publication on hold');
        clean();
    } finally { rmSync(root, { recursive: true, force: true }); }
});
