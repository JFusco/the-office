import { existsSync, mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { expect, test, vi } from 'vitest';
import { ghConfigIsCurrent, readWorkflowBinary, workflowAuditTransport } from '../../../../../server/delivery/recovery/workflow-audit/transport';
import type { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';

vi.mock('node:fs', async importOriginal => {
    const fs = await importOriginal<typeof import('node:fs')>();
    return { ...fs, mkdtempSync: vi.fn(fs.mkdtempSync) };
});

function fixtureDelivery(execute: GitHubDelivery['execute']) {
    return { execute, store: { project: { repository: 'Fixture/repo', repo: process.cwd() } } } as GitHubDelivery;
}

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
    const transport = workflowAuditTransport(fixtureDelivery(execute), () => clock, () => true);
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

test('each JSON or binary GET requires current CLI configuration', async () => {
    let current = true;
    const calls: string[] = [];
    const execute: GitHubDelivery['execute'] = async (_program, args) => {
        calls.push(args[0]);
        if (args[0] === '--version') return 'gh version 2.100.0\n';
        current = false;
        return '{"kept":true}';
    };
    const transport = workflowAuditTransport(fixtureDelivery(execute), () => 0, () => current);
    await transport.establish();
    expect(await transport.json('pulls/1')).toEqual({ value: { kept: true } });
    expect(await transport.binary('actions/runs/1/attempts/1/logs', 64)).toEqual({ reason: 'provider-transport-unavailable' });
    expect(await transport.json('actions/runs/1')).toEqual({ reason: 'provider-transport-unavailable' });
    expect(calls).toEqual(['--version', 'api']);
});

test.each([
    ['JSON configuration', 'json', 2, 0],
    ['binary configuration', 'binary', 2, 0],
    ['binary scratch setup', 'binary', 0, 2],
] as const)('the deadline can expire during %s before dispatch', async (_phase, kind, configDelay, scratchDelay) => {
    const fs = await vi.importActual<typeof import('node:fs')>('node:fs');
    let clock = 0, scratch = '';
    const execute = vi.fn<GitHubDelivery['execute']>(async () => 'gh version 2.100.0\n');
    const transport = workflowAuditTransport(fixtureDelivery(execute), () => clock, () => {
            if (clock > 0) clock += configDelay;
            return true;
        });
    await transport.establish();
    execute.mockClear();
    clock = 89_999;
    if (kind === 'binary') {
        vi.mocked(mkdtempSync).mockImplementationOnce(prefix => {
            scratch = fs.mkdtempSync(prefix);
            clock += scratchDelay;
            return scratch;
        });
    }
    const result = kind === 'binary' ? await transport.binary('logs', 64) : await transport.json('pulls/1');
    expect(result).toEqual({ reason: 'budget-exhausted' });
    expect(execute).not.toHaveBeenCalled();
    if (kind === 'binary') {
        expect(scratch).toBeTruthy();
        expect(existsSync(scratch)).toBe(false);
    }
});

test.each(['json', 'binary'] as const)('a dispatched %s GET uses the remaining budget at dispatch', async kind => {
    const fs = await vi.importActual<typeof import('node:fs')>('node:fs');
    let clock = 0;
    const execute = vi.fn<GitHubDelivery['execute']>(async (_program, args, options) => {
        if (args[0] === '--version') return 'gh version 2.100.0\n';
        if (options?.stdoutPath) writeFileSync(options.stdoutPath, '{}', { flag: 'wx' });
        return '{}';
    });
    const transport = workflowAuditTransport(fixtureDelivery(execute), () => clock, () => {
            if (clock > 0) clock += 100;
            return true;
        });
    await transport.establish();
    execute.mockClear();
    clock = 89_000;
    if (kind === 'binary') {
        vi.mocked(mkdtempSync).mockImplementationOnce(prefix => {
            const scratch = fs.mkdtempSync(prefix);
            clock += 300;
            return scratch;
        });
    }
    const result = kind === 'binary' ? await transport.binary('logs', 64) : await transport.json('pulls/1');
    expect(result).toHaveProperty('value');
    expect(execute).toHaveBeenCalledExactlyOnceWith('gh', expect.arrayContaining(['--method', 'GET']),
        expect.objectContaining({ timeout: kind === 'binary' ? 600 : 900 }));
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
