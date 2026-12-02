import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';

const { selectUnitTests } = createRequire(import.meta.url)('../../../scripts/ci/unit-test-scope.mjs');
const source = 'src/a module.ts';
const unit = 'tests/unit/scene.test.ts';
let cwd: string;
let base: string;

const git = (...args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
function write(path: string, contents = 'export {};') {
  const file = join(cwd, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}
function commit(message: string) {
  git('add', '.');
  git('commit', '-qm', message);
  return git('rev-parse', 'HEAD');
}

beforeEach(() => {
  cwd = mkdtempSync(join(tmpdir(), 'office-unit-scope-'));
  git('init', '-qb', 'main');
  git('config', 'user.email', 'office-tests@example.invalid');
  git('config', 'user.name', 'Office tests');
  git('config', 'core.hooksPath', '/dev/null');
  write(source);
  write(unit);
  base = commit('initial fixtures');
});
afterEach(() => rmSync(cwd, { recursive: true, force: true }));

test('includes committed, staged, unstaged and new tests and source readers', () => {
  write(source, 'export const updated = true;');
  const changed = commit('change source');
  git('checkout', '-qB', 'base', base);
  write('tests/setup/upstream.ts');
  commit('unrelated upstream change');
  git('checkout', '-q', '--detach', changed);
  write(unit, 'export const staged = true;');
  git('add', unit);
  write('server/scheduling/date.ts');
  git('add', '.');
  write('server/scheduling/date.ts', 'export const local = true;');
  write('tests/unit/new file.test.ts');
  expect(selectUnitTests(cwd, 'base')).toEqual({
    mode: 'related',
    paths: expect.arrayContaining([
      source, unit, 'server/scheduling/date.ts', 'tests/unit/new file.test.ts',
      'tests/unit/ui/ui-source-guard.test.ts', 'tests/unit/overseer/import-boundary.test.ts',
      'tests/unit/office/runtime-startup.test.ts',
    ]),
  });
});

test('limits test-only changes to the changed tests', () => {
  write(unit, 'export const updated = true;');
  expect(selectUnitTests(cwd, base)).toEqual({ mode: 'related', paths: [unit] });
});

test('reports an empty selection on a clean diff with local reports', () => {
  write('reports/local.md');
  write('research_notes/local.md');
  expect(selectUnitTests(cwd, base)).toEqual({ mode: 'none' });
});

test('runs the full suite for changes Vitest cannot reliably map to a file', () => {
  for (const path of [
    'pnpm-lock.yaml', 'vitest.config.ts', 'tests/setup/data-root.ts', 'tests/fixtures/startup.json',
    'tests/unit/shared-fixture.ts', 'src/style.css', 'tests/unit/new\nfile.test.ts',
  ]) {
    write(path);
    expect(selectUnitTests(cwd, base), path).toMatchObject({ mode: 'full' });
    rmSync(join(cwd, path));
  }
});

test.each([
  ['deletion', () => rmSync(join(cwd, source))],
  ['rename', () => renameSync(join(cwd, source), join(cwd, 'src/renamed.ts'))],
  ['mode change', () => chmodSync(join(cwd, source), 0o755)],
  ['untracked symlink', () => symlinkSync(source, join(cwd, 'linked.test.ts'))],
] as const)('runs the full suite for a %s', (_label, change) => {
  change();
  expect(selectUnitTests(cwd, base)).toMatchObject({ mode: 'full' });
});

test('runs the full suite when Git cannot resolve the requested range', () => {
  expect(selectUnitTests(cwd, 'unavailable-base')).toMatchObject({ mode: 'full' });
});
