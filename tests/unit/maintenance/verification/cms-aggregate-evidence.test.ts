import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { rollupSupplyPath } from '../../../../server/maintenance/dependencies/rollup-supply-file';
import { cmsAggregateLeaves } from '../../../../server/maintenance/verification/cms-aggregate';
import { readCmsAggregateLeaf, runCmsAggregateLeaf } from '../../../../server/maintenance/verification/cms-aggregate-evidence';
import { runVerificationCommand } from '../../../../server/maintenance/verification/confinement';
import { digest } from '../../../../server/maintenance/verification/policy';
import type { spawnCommand } from '../../../../server/workers/spawn-command';
import type { LifecycleDiagnostic } from '../../../../server/workers/lifecycle/contract';
import { entry, executable, expectedCi, fixtureContext, fixturePaths, fixturePolicy, fixturePrebuilt } from './cms-aggregate-support';

const close = (code: number | null, signal: string | null): LifecycleDiagnostic => ({
    version: 1, processGroup: 12, providerTerminalObserved: false, outcome: 'failed',
    probeCount: 0, omittedEvents: 0, snapshots: [],
    events: [{ at: '2026-11-30T00:00:00.000Z', phase: 'close', code, signal }],
});

test('runs original leaves in one checkout, exposes the mapping only to types:build and verifies retained evidence', async () => {
    const policy = fixturePolicy('verify:ci'), f = fixturePaths();
    const { paths } = f;
    const leafs = [...cmsAggregateLeaves(policy).values()];
    const calls: string[] = [];
    const records: unknown[] = [];
    const mapped = resolve(paths.project, rollupSupplyPath);
    const fake: typeof spawnCommand = async (_, args, options) => {
        const [script] = args.slice(-1);
        calls.push(script);
        expect(args.slice(2)).toEqual([executable, entry, 'run', script]);
        expect(options?.cwd).toBe(paths.project);
        expect(options?.replaceEnv).toMatchObject({
            HOME: paths.home, TMPDIR: paths.scratch, PNPM_CONFIG_WORKSPACE_DIR: paths.project,
            PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN: 'error', PNPM_CONFIG_IGNORE_PNPMFILE: 'true', PNPM_CONFIG_OFFLINE: 'true',
            PNPM_CONFIG_FROZEN_LOCKFILE: 'true', PNPM_CONFIG_ENABLE_PRE_POST_SCRIPTS: 'true', PNPM_CONFIG_SCRIPT_SHELL: '/bin/sh',
        });
        expect(options?.replaceEnv).not.toHaveProperty('npm_lifecycle_event');
        expect(args[1]).toContain('(deny network*)');
        expect(args[1]).toContain(`(deny file-map-executable (subpath ${JSON.stringify(resolve(paths.project, 'node_modules'))}))`);
        const permit = args[1].match(/\(allow process-exec (.*?)\)\(allow file-read-metadata/u)?.[1];
        expect(permit).not.toContain(mapped);
        if (script === 'types:build') {
            expect(args[1]).toContain(`(allow file-map-executable (literal ${JSON.stringify(mapped)}))`);
            mkdirSync(resolve(paths.project, 'dist'));
            writeFileSync(resolve(paths.project, 'dist/build.txt'), 'prior leaf output');
        } else expect(args[1]).not.toContain(mapped);
        if (script === 'test') expect(readFileSync(resolve(paths.project, 'dist/build.txt'), 'utf8')).toBe('prior leaf output');
        options?.onSpawn?.(12);
        options?.onOutput?.('stdout', script);
        return script;
    };
    try {
        const { contextSha256 } = fixtureContext(policy, paths);
        for (const leaf of leafs) await runCmsAggregateLeaf(leaf, policy, paths, contextSha256, fake,
            track => runVerificationCommand(track, policy, leaf.step, paths, [], undefined, undefined,
                leaf.script === 'types:build' ? mapped : undefined),
            (evidence, accepted) => { expect(accepted).toBe(true); records.push(evidence); }, fixtureContext);
        expect(calls).toEqual(expectedCi);
        for (const [i, record] of records.entries()) {
            expect(record).toMatchObject({ ordinal: i + 1, count: leafs.length, outcome: 'passed',
                terminal: { code: 0, signal: null, source: 'runner-settled' }, stdoutSha256: digest(expectedCi[i]) });
            expect(readCmsAggregateLeaf(leafs[i], Buffer.from(JSON.stringify(record)))).toEqual({ cwd: paths.project, contextSha256,
                dependencyState: { pendingInstallScripts: ['.', 'esbuild@0.28.2'], prebuiltEsbuildSha256: fixturePrebuilt } });
        }
        const changed = { ...(records[0] as object), result: { stdout: 'changed stdout', stderr: '' } };
        expect(() => readCmsAggregateLeaf(leafs[0], Buffer.from(JSON.stringify(changed)))).toThrow(/output binding/);
        const testIndex = expectedCi.indexOf('test');
        const testRecord = JSON.parse(JSON.stringify(records[testIndex]));
        expect(testRecord.command.cwd).toBe(paths.project);
        expect(testRecord.command.args.slice(-2)).toEqual(['run', 'test']);
        testRecord.command.cwd = resolve(paths.project, '../project');
        expect(() => readCmsAggregateLeaf(leafs[testIndex], Buffer.from(JSON.stringify(testRecord)))).toThrow(/binding/);
    } finally { f.clean(); }
});

test.each([[3, null], [null, 'SIGTERM']] as const)('preserves the failed leaf and stops siblings on terminal %s %s', async (code, signal) => {
    const policy = fixturePolicy('verify:push'), f = fixturePaths();
    const { paths } = f;
    const calls: string[] = [];
    const records: unknown[] = [];
    const fake: typeof spawnCommand = async (_, args, options) => {
        const script = args.at(-1)!;
        calls.push(script);
        options?.onSpawn?.(12);
        options?.onOutput?.('stdout', script);
        if (script === 'catalog:check') {
            options?.onOutput?.('stderr', 'inert failure');
            options?.onLifecycle?.(close(code, signal));
            throw new Error('author check refused');
        }
        return script;
    };
    try {
        const { contextSha256 } = fixtureContext(policy, paths);
        const run = async () => {
            for (const leaf of cmsAggregateLeaves(policy).values()) await runCmsAggregateLeaf(leaf, policy, paths, contextSha256, fake,
                track => runVerificationCommand(track, policy, leaf.step, paths), evidence => records.push(evidence), fixtureContext);
        };
        await expect(run()).rejects.toThrow('author check refused');
        expect(calls).toEqual(['validate', 'catalog:check']);
        expect(records).toMatchObject([
            { script: 'validate', ordinal: 1, outcome: 'passed' },
            { script: 'catalog:check', ordinal: 2, outcome: 'held', terminal: { code, signal, source: 'lifecycle-close' },
                stderrSha256: digest('inert failure') },
        ]);
    } finally { f.clean(); }
});

test('a clean runner return with a malformed lifecycle report cannot earn clean-exit evidence', async () => {
    const policy = fixturePolicy('verify:push'), f = fixturePaths();
    const leaf = [...cmsAggregateLeaves(policy).values()][0];
    const records: unknown[] = [];
    const fake: typeof spawnCommand = async (_, __, options) => {
        options?.onSpawn?.(12);
        options?.onLifecycle?.({ ...close(0, null), events: [{ at: 'invalid', phase: 'close', code: 0, signal: null }] });
        return '';
    };
    try {
        const { contextSha256 } = fixtureContext(policy, f.paths);
        await expect(runCmsAggregateLeaf(leaf, policy, f.paths, contextSha256, fake,
            track => runVerificationCommand(track, policy, leaf.step, f.paths),
            (record, accepted) => { expect(accepted).toBe(false); records.push(record); }, fixtureContext)).rejects.toThrow(/ordinary zero exit/);
        expect(records).toMatchObject([{ outcome: 'held', started: true, lifecycle: 'malformed', terminal: { state: 'unavailable' } }]);
    } finally { f.clean(); }
});
