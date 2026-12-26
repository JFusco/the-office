import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { recoveryRevision } from '../../../../../server/workers/subscription/review/recovery-revision';

it('requires a committed clean checkout including staged and untracked files', () => {
    const root = mkdtempSync(join(tmpdir(), 'source-test-'));
    const git = (...args: string[]) => execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', ...args], {
        cwd: root, encoding: 'utf8', env: { PATH: '/usr/bin:/bin', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' },
    }).trim();
    try {
        expect(() => recoveryRevision(root)).toThrow();
        git('init', '-q');
        expect(() => recoveryRevision(root)).toThrow();
        writeFileSync(join(root, 'file'), 'one');
        git('add', 'file');
        git('commit', '-qm', 'one');
        expect(recoveryRevision(root)).toBe(git('rev-parse', 'HEAD'));
        git('checkout', '-q', '--detach');
        expect(recoveryRevision(root)).toBe(git('rev-parse', 'HEAD'));
        writeFileSync(join(root, 'file'), 'two');
        expect(() => recoveryRevision(root)).toThrow();
        git('add', 'file');
        expect(() => recoveryRevision(root)).toThrow();
        git('commit', '-qm', 'two');
        writeFileSync(join(root, 'extra'), 'three');
        expect(() => recoveryRevision(root)).toThrow();
    } finally { rmSync(root, { recursive: true, force: true }); }
});
