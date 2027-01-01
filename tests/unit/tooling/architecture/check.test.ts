import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { check } from '../../../../scripts/architecture/check';

test('the local command includes committed, staged, unstaged, deleted and untracked files', () => {
    const cwd = mkdtempSync(join(tmpdir(), 'office-architecture-'));
    const git = (...args: string[]) => execFileSync('git', ['-c', 'core.hooksPath=/dev/null',
        '-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', ...args], {cwd});
    const write = (path: string, body: string) => writeFileSync(join(cwd, path), body);
    try {
        git('init', '-qb', 'main');
        mkdirSync(join(cwd, 'src'));
        mkdirSync(join(cwd, 'tests/unit'), { recursive: true });
        write('tsconfig.json', '{}');
        write('src/page.ts', 'export function show() {}');
        write('tests/unit/page.test.ts', "import '../../src/page'; test('shows', () => {})");
        git('add', '.');
        git('commit', '-qm', 'base');
        git('switch', '-qc', 'feature');
        write('src/shared.ts', 'export type Thing = number;');
        git('add', '.');
        git('commit', '-qm', 'candidate');
        write('src/helpers.ts', 'export {};');
        git('add', '.');
        write('src/utils.ts', 'export {};');
        write('src/shared.ts', 'export type Thing = number; export type More = number;');
        rmSync(join(cwd, 'tests/unit/page.test.ts'));
        const report = check(cwd, 'main').errors.join('\n');
        for (const name of ['Thing', 'More', 'helpers.ts', 'utils.ts', 'page.ts']) expect(report).toContain(name);
        renameSync(join(cwd, 'src/helpers.ts'), join(cwd, 'src/view.ts'));
        expect(check(cwd, 'main').errors.join(' ')).not.toContain('helpers.ts');
    } finally {
        rmSync(cwd, { recursive: true, force: true });
    }
});
