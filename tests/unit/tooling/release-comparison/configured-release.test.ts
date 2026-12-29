import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { expect } from 'vitest';
import { host } from './host.ts';
import { install, pair } from './pair.ts';

const github = `
  module.exports = (requested, clone) => {
    if (requested !== clone) throw new Error('repository mismatch');
    return 'verified';
  };
`;
const npm = `
  const fs = require('node:fs');
  module.exports = file => {
    if (!fs.existsSync(file)) throw new Error('missing manifest');
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
    manifest.version = '1.1.0';
    fs.writeFileSync(file, JSON.stringify(manifest));
    return { publishable: !manifest.private };
  };
`;

for (const [project, githubPr, npmPr] of [
  ['Accessibility Standards', 247, 248], ['UI Design Brain', 230, 232],
] as const) {
  for (const [pr, name, previous, next, code] of [
    [githubPr, '@semantic-release/github', '12.0.11', '13.0.0', github],
    [npmPr, '@semantic-release/npm', '13.2.0', '14.0.0', npm],
  ] as const) {
    pair(project + ' #' + pr + ' selects ' + name + ' through its release host', ({ root, candidate, recordResolution }) => {
      const pin = candidate ? next : previous;
      const wrong = candidate ? previous : next;
      let index = 0;
      function trial(explicit: boolean, substitute?: { path: string; version: string }) {
        const dir = join(root, String(index++));
        const { load, lookup } = host(dir, '25.0.9', name, pin, explicit);
        const plugin = (base: string, version: string) => install(base, name, version,
          code + '\nmodule.exports.loaded = { file: __filename, version: ' + JSON.stringify(version) + ' };');
        const direct = plugin(dir, pin);
        const nested = plugin(lookup, previous);
        if (substitute) {
          const target = join(dir, dirname(substitute.path));
          expect([direct, nested]).toContain(target);
          plugin(target === direct ? dir : lookup, substitute.version);
        }
        const { observed, execute } = load();
        recordResolution(observed);
        expect(observed.host.version).toBe('25.0.9');
        expect(observed.loader).toEqual(observed.host);
        expect(observed.plugin.name).toBe(name);
        expect(execute.loaded).toEqual({ file: join(dir, observed.plugin.path), version: observed.plugin.version });
        expect(observed.plugin.path).toBe(relative(dir, join(explicit ? direct : nested, 'index.cjs')));
        if (name === '@semantic-release/github') {
          expect(execute(project, project)).toBe('verified');
          expect(() => execute(project, 'other')).toThrow('repository mismatch');
        } else {
          mkdirSync(join(dir, 'dist'));
          const file = join(dir, 'dist', 'package.json');
          expect(() => execute(file)).toThrow('missing manifest');
          writeFileSync(file, JSON.stringify({ private: true, version: '1.0.0' }));
          expect(execute(file)).toEqual({ publishable: false });
          expect(JSON.parse(readFileSync(file, 'utf8')).version).toBe('1.1.0');
        }
        return observed;
      }

      function requirePin(observed: ReturnType<typeof trial>) {
        if (observed.plugin.version !== observed.pin) throw new Error('loaded plugin differs from project pin');
      }
      const named = trial(false);
      if (!candidate) requirePin(named);
      const nestedPath = named.plugin.path;
      const fallback = candidate ? named : trial(false, { path: nestedPath, version: wrong });
      expect(fallback.direct.version).toBe(pin);
      expect(fallback.plugin.version).toBe(wrong);
      expect(() => requirePin(fallback)).toThrow('loaded plugin differs from project pin');
      const repaired = trial(false, { path: nestedPath, version: pin });
      requirePin(repaired);

      const explicit = trial(true);
      requirePin(explicit);
      expect(trial(true, { path: nestedPath, version: '0.0.0' })).toEqual(explicit);
      const active = trial(true, { path: explicit.plugin.path, version: wrong });
      expect(active.plugin.version).toBe(wrong);
      expect(() => requirePin(active)).toThrow('loaded plugin differs from project pin');
      expect(trial(true, { path: explicit.plugin.path, version: pin })).toEqual(explicit);
      return { pin, named, fallback, repaired, explicit, active, unusedNested: 'unchanged',
        controls: code === github ? 'wrong repository rejected' : 'prepared privately and rejected missing manifest' };
    });
  }
}
