import { spawnSync } from 'node:child_process';
import { renameSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { fixture } from './fixture';

test('the local CLI reports missing backup material and usage without an HTTP or path diagnostic', () => {
    const { root, add, backups } = fixture();
    add(1);
    const cli = (...args: string[]) => spawnSync(process.execPath, ['--import', 'tsx', 'server/cli.ts', 'backup-preview', ...args], {
        encoding: 'utf8', env: { ...process.env, OFFICE_DATA_ROOT: root }, timeout: 30000,
    });
    const ok = cli();
    expect(ok.status).toBe(0);
    expect(JSON.parse(ok.stdout)).toMatchObject({ reviewOnly: true, eligibleBytes: 0 });
    renameSync(backups, join(root, 'missing'));
    const failed = cli();
    expect(failed.status).toBe(1);
    expect(failed.stderr).toContain('Backup preview failed');
    expect(failed.stderr).not.toContain('http://');
    expect(failed.stderr).not.toContain(root);
    for (const flag of ['--remove', '--project']) {
        const usage = cli(flag);
        expect(usage.status).toBe(2);
        expect(usage.stderr.trim()).toBe('Usage: pnpm office backup-preview');
        expect(usage.stdout).toBe('');
    }
}, 100000);

test('backup review is a separate read-only command with no removal flags', () => {
    const { root, add } = fixture();
    add(1);
    const cli = (...args: string[]) => spawnSync(process.execPath, ['--import', 'tsx', 'server/cli.ts', 'backup-review', ...args], {
        encoding: 'utf8', env: { ...process.env, OFFICE_DATA_ROOT: root }, timeout: 30000,
    });
    const reviewed = cli();
    expect(reviewed.status).toBe(0);
    expect(JSON.parse(reviewed.stdout)).toMatchObject({ candidates: [], reviewSha256: expect.stringMatching(/^[a-f0-9]{64}$/) });
    expect(reviewed.stdout).not.toContain(root);
    expect(cli('--remove').status).toBe(2);
}, 75000);
