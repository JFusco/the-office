import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { it } from 'vitest';

export const digest = (bytes: string | Buffer) => createHash('sha256').update(bytes).digest('hex');

// Only synthetic packages are installed here. Each trial has a fresh loader cache key.
export function install(root: string, name: string, version: string, body: string) {
  const dir = join(root, 'node_modules', name);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name, version, main: 'index.cjs' }));
  writeFileSync(join(dir, 'index.cjs'), body);
  return dir;
}

// One identity covers the case definitions, fixture code and Office dependency lock.
const inputs = readdirSync(import.meta.dirname).filter(name => /\.(?:ts|cjs)$/.test(name)).sort()
  .map(name => [name, digest(readFileSync(join(import.meta.dirname, name)))]);
inputs.push(['pnpm-lock.yaml', digest(readFileSync('pnpm-lock.yaml'))]);
const fixtureSha256 = digest(JSON.stringify(inputs));

type Observations = Record<string, unknown>;
type Trial = { root: string; candidate: boolean; recordResolution: (resolution: Observations) => void };

export function pair(title: string, run: (trial: Trial) => Observations | Promise<Observations>) {
  for (const side of ['base', 'candidate']) {
    it(title + ' (' + side + ')', async ({ task }) => {
      Object.assign(task.meta, {
        evidence: 'offline-simulation', file: relative(process.cwd(), task.file.filepath),
        test: task.fullTestName, side, fixtureSha256,
        packageManager: process.env.npm_config_user_agent?.split(' ')[0] ?? 'unobserved',
        runtime: process.version,
      });
      const root = mkdtempSync(join(realpathSync(tmpdir()), 'office-release-comparison-'));
      try {
        const observations = await run({
          root, candidate: side === 'candidate',
          recordResolution(lastResolution) {
            Object.assign(task.meta, { lastResolution });
          },
        });
        Object.assign(task.meta, { observations });
      } finally {
        rmSync(root, { recursive: true, force: true });
      }
    });
  }
}
