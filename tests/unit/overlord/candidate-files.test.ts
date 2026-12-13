import { linkSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { checkedFiles, proposedFiles, stageFiles } from '../../../server/overlord/candidate-files';

const testPath = 'tests/unit/ui/display.test.ts';
const display = { path: 'src/health/status.ts', text: 'new' };
const regression = { path: testPath, text: 'regression' };
test.each(['src/health/../office/id.ts', 'src/health/.env', '/src/health/a.ts', 'server/scheduling/id.ts',
    'tests/unit/ui/another.test.ts', 'src/health//a.ts', 'src/health/a.ts\n', 'src/health/a.ts\0'])('refuses %j before staging', path => {
    expect(() => proposedFiles([{ path, text: 'x' }, regression], testPath)).toThrow();
});
test('only one bounded regression with distinct case-insensitive paths', () => {
    expect(proposedFiles([regression, display], testPath)).toEqual([display, regression]);
    expect(() => proposedFiles([display, { ...display, path: 'src/health/STATUS.ts' }, regression], testPath)).toThrow();
    expect(() => proposedFiles([display, { ...regression, text: 'x'.repeat(129 * 1024) }], testPath)).toThrow();
    expect(() => proposedFiles([display, { ...regression, path: testPath + 'x' }], testPath + 'x')).toThrow();
    expect(() => proposedFiles([display, { ...regression, text: 'abc\0def' }], testPath)).toThrow();
});

test.each(['symlink', 'directory', 'hardlink', 'executable', 'existing-test'])('no write through %s', async scenario => {
    const root = mkdtempSync(join(tmpdir(), 'office-stage-'));
    try {
        const cwd = join(root, 'target'), outside = join(root, 'status.ts');
        mkdirSync(join(cwd, '.git'), { recursive: true });
        mkdirSync(join(cwd, 'src'));
        writeFileSync(outside, 'protected');
        if (scenario === 'directory') symlinkSync(root, join(cwd, 'src/health'));
        else mkdirSync(join(cwd, 'src/health'));
        if (scenario === 'symlink') symlinkSync(outside, join(cwd, display.path));
        if (scenario === 'hardlink') linkSync(outside, join(cwd, display.path));
        if (scenario === 'executable') writeFileSync(join(cwd, display.path), 'script', { mode: 0o755 });
        if (scenario === 'existing-test') {
            mkdirSync(join(cwd, 'tests/unit/ui'), { recursive: true });
            writeFileSync(join(cwd, testPath), 'existing');
        }
        const git = vi.fn(async () => '');
        await expect(stageFiles(cwd, git, [scenario === 'existing-test' ? regression : display], testPath)).rejects.toThrow();
        expect(readFileSync(outside, 'utf8')).toBe('protected');
        expect(git).not.toHaveBeenCalled();
    } finally { rmSync(root, { recursive: true, force: true }); }
});

test.each(['mode', 'extra', 'wrong-blob'])('the full Git comparison refuses %s', async fault => {
    const root = mkdtempSync(join(tmpdir(), 'office-stage-proof-'));
    try {
        mkdirSync(join(root, 'src/health'), { recursive: true });
        writeFileSync(join(root, display.path), display.text);
        const metadata = ':100644 ' + (fault === 'mode' ? '100755' : '100644') + ' ' + 'a'.repeat(40) + ' ' + 'b'.repeat(40);
        const entry = metadata + ' M\0' + display.path + '\0';
        await expect(checkedFiles(root, async () => fault === 'extra' ? entry + entry : entry, 'c'.repeat(40), [display])).rejects.toThrow();
    } finally { rmSync(root, { recursive: true, force: true }); }
});
