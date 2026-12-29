import { join, relative } from 'node:path';
import { expect } from 'vitest';
import { host } from './host.ts';
import { install, pair } from './pair.ts';

// A synthetic notes wrapper receives commits through the configured host.
const wrapper = `
  module.exports = (history, tags = []) => {
    const visible = history.filter(subject => !subject.includes('[skip release]'));
    const bump = visible.some(subject => subject.includes('!: ')) ? 'major'
      : visible.some(subject => subject.startsWith('feat: ')) ? 'minor'
      : visible.some(subject => subject.startsWith('fix: ')) ? 'patch' : null;
    return { bump, notes: visible, since: tags.at(-1) };
  };
`;

for (const [change, notesUpgrade] of [
  ['UI Design Brain #235 filters notes', true],
  ['Accessibility Standards #256 processes mixed histories', false],
] as const) {
  pair(change, ({ root, candidate, recordResolution }) => {
    const release = !notesUpgrade && candidate ? '26.0.2' : '25.0.9';
    const version = notesUpgrade && !candidate ? '14.1.1' : '15.0.1';
    const name = '@semantic-release/release-notes-generator';
    const { lookup, load } = host(root, release, name, version, false);
    install(root, name, version, wrapper);
    install(lookup, name, version, wrapper);
    const { observed, execute } = load();
    recordResolution(observed);
    expect(observed.host.version).toBe(release);
    expect(observed.loader.name).toBe(release === '26.0.2' ? '@semantic-release/core' : 'semantic-release');
    expect(observed.plugin.version).toBe(version);
    expect(observed.plugin.path).toBe(relative(root, join(lookup, 'node_modules', name, 'index.cjs')));
    const fix = 'fix: handle a missing title', feature = 'feat: add a title', breaking = 'feat!: remove labels';
    const suppressed = 'fix: tooling [skip release]';
    expect(execute([fix]).bump).toBe('patch');
    expect(execute([feature]).bump).toBe('minor');
    expect(execute([breaking]).bump).toBe('major');
    expect(execute([suppressed])).toEqual({ bump: null, notes: [] });
    const history = Object.freeze([feature, suppressed, breaking, fix]);
    const tags = Object.freeze(['v1.0.0', 'v1.1.0']);
    const mixed = execute(history, tags);
    expect(mixed).toEqual({ bump: 'major', notes: [feature, breaking, fix], since: 'v1.1.0' });
    return { ...observed, mixed, suppressed: 'no release' };
  });
}
