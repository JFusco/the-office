import { execFileSync, spawnSync } from 'node:child_process';
import { lstatSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const regularChange = /^:(?:100644 100644 [0-9a-f]+ [0-9a-f]+ M|000000 100644 0+ [0-9a-f]+ A)$/;
const modulePath = /^(?:server|src|contracts)\/.+\.tsx?$/;
const unitTest = /^tests\/unit\/.+\.test\.ts$/;
const localNotes = /^(?:reports|research_notes)\//;
const full = reason => ({ mode: 'full', reason });

function pathsFromDiff(rawDiff) {
  if (!rawDiff) return [];
  const fields = rawDiff.split('\0');
  if (fields.pop() !== '' || fields.length % 2 !== 0) return null;
  const paths = [];
  for (let index = 0; index < fields.length; index += 2) {
    if (!regularChange.test(fields[index]) || !fields[index + 1]) return null;
    paths.push(fields[index + 1]);
  }
  return paths;
}

function selectPaths(paths) {
  const related = new Set();
  let hasSource = false;
  for (const path of paths) {
    if (modulePath.test(path)) {
      hasSource = true;
      if (path.startsWith('src/')) related.add('tests/unit/ui/ui-source-guard.test.ts');
      if (path.startsWith('server/')) related.add('tests/unit/overseer/import-boundary.test.ts');
    } else if (!unitTest.test(path)) {
      return full('shared or non-module input changed (' + JSON.stringify(path) + ')');
    }
    related.add(path);
  }
  // It starts the real application in a child process, outside the import graph.
  if (hasSource) related.add('tests/unit/office/runtime-startup.test.ts');
  return related.size ? { mode: 'related', paths: [...related] } : { mode: 'none' };
}

export function selectUnitTests(cwd, base) {
  const git = (...args) => execFileSync('git', args, {
    cwd, encoding: 'utf8', timeout: 8000, stdio: ['ignore', 'pipe', 'pipe'],
  });
  try {
    const reference = git('rev-parse', '--verify', '--end-of-options', base + '^{commit}').trim();
    const ancestor = git('merge-base', '--all', reference, 'HEAD').trim();
    const rawDiff = git('diff', '--raw', '-z', '--no-renames', '--no-ext-diff',
      '--ignore-submodules=none', ancestor, '--');
    const tracked = pathsFromDiff(rawDiff);
    if (!tracked) return full('deletion, move, or non-regular change');
    const untracked = git('ls-files', '--others', '--exclude-standard', '-z')
      .split('\0').filter(path => path && !localNotes.test(path));
    const paths = [...new Set([...tracked, ...untracked])];
    if (paths.some(path => !lstatSync(join(cwd, path)).isFile())) return full('non-regular input');
    return selectPaths(paths);
  } catch {
    return full('Git range or changed paths could not be verified');
  }
}

if (import.meta.main) {
  const cwd = fileURLToPath(new URL('../..', import.meta.url));
  const base = process.argv[2] ?? 'origin/main';
  const selection = selectUnitTests(cwd, base);
  if (selection.mode === 'none') {
    console.log('No changed unit test inputs since ' + JSON.stringify(base) + '.');
  } else {
    const scoped = selection.mode === 'related';
    console.log(scoped ? 'Selecting related unit tests since ' + JSON.stringify(base) + '.'
      : 'Running all unit tests because ' + selection.reason + '.');
    const args = scoped ? ['related', '--run', ...selection.paths] : ['run'];
    const require = createRequire(import.meta.url);
    const vitest = join(dirname(require.resolve('vitest/package.json')), 'vitest.mjs');
    const result = spawnSync(process.execPath, [vitest, ...args], { cwd, stdio: 'inherit' });
    if (result.error) console.error(result.error.message);
    process.exitCode = result.status ?? 1;
  }
}
