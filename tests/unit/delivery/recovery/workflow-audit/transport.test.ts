import { existsSync, mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { expect, test } from 'vitest';
import { ghConfigIsCurrent, readWorkflowBinary, workflowAuditTransport } from '../../../../../server/delivery/recovery/workflow-audit/transport';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';

test('the existing CLI config is observed without writing or accepting aliases', () => {
    const dir = mkdtempSync(join(realpathSync(tmpdir()), 'office-audit-config-'));
    try {
        expect(ghConfigIsCurrent(dir)).toBe(false);
        writeFileSync(join(dir, 'config.yml'), 'version: 0\n');
        expect(ghConfigIsCurrent(dir)).toBe(false);
        writeFileSync(join(dir, 'config.yml'), 'version: 1\n');
        expect(ghConfigIsCurrent(dir)).toBe(true);
    } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('a partial binary transfer leaves no scratch', async () => {
    let scratch = '';
    await expect(readWorkflowBinary(async (_bin, _args, opts) => {
        scratch = dirname(opts!.stdoutPath!);
        writeFileSync(opts!.stdoutPath!, 'partial', { flag: 'wx' });
        throw new Error('Connection ended');
    }, ['api', '--method', 'GET', 'fixture'], { readOnly: true }, 64)).rejects.toThrow('Connection ended');
    expect(scratch).toBeTruthy();
    expect(existsSync(scratch)).toBe(false);
});

test('read budget stops dispatch after delayed termination and owns scratch until settlement', async () => {
    let clock = 0, scratch = '';
    const calls: string[] = [];
    let finish: () => void = () => {};
    const blocked = new Promise<void>(resolve => { finish = resolve; });
    let started: () => void = () => {};
    const ready = new Promise<void>(resolve => { started = resolve; });
    const execute: GitHubDelivery['execute'] = async (_program, args, opts) => {
        if (args[0] === '--version') return 'gh version 2.100.0\n';
        calls.push(args[5]);
        if (!opts?.stdoutPath) return '{"kept":true}';
        scratch = dirname(opts.stdoutPath);
        writeFileSync(opts.stdoutPath, 'partial', { flag: 'wx' });
        started();
        await blocked;
        throw new Error('Termination completed after the budget');
    };
    const transport = workflowAuditTransport({ execute, store: { project: { repository: 'Fixture/repo', repo: process.cwd() } } } as GitHubDelivery,
        () => clock, () => true);
    await transport.establish();
    expect(await transport.json('pulls/1')).toEqual({ value: { kept: true } });
    const pending = transport.binary('actions/runs/1/attempts/1/logs', 64);
    await ready;
    clock = 90_001;
    expect(existsSync(scratch)).toBe(true);
    expect(await transport.json('actions/runs/1')).toEqual({ reason: 'budget-exhausted' });
    finish();
    expect(await pending).toEqual({ reason: 'budget-exhausted' });
    expect(existsSync(scratch)).toBe(false);
    expect(calls).toHaveLength(2);
});

test('a FIFO without a writer is rejected without blocking the process', () => {
    const root = mkdtempSync(join(realpathSync(tmpdir()), 'office-audit-fifo-'));
    try {
        const folder = join(root, 'gh');
        mkdirSync(folder);
        const fifo = join(folder, 'run-log-123-456.zip');
        expect(spawnSync('mkfifo', [fifo], { timeout: 1500 }).status).toBe(0);
        const run = spawnSync(process.execPath, ['--import', 'tsx', '--input-type=module', '-e',
            "import {readBoundedBytesNoFollowSync} from './server/store/owned-artifact.ts'; console.log(JSON.stringify(readBoundedBytesNoFollowSync(process.argv[1], 64)));", fifo],
            { timeout: 4000, encoding: 'utf8' });
        expect(run.status).toBe(0);
        expect(JSON.parse(run.stdout)).toEqual({ reason: 'not-owned' });
    } finally { rmSync(root, { recursive: true, force: true }); }
});
