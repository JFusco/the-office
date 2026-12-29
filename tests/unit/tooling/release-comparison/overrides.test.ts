import { createRequire } from 'node:module';
import { relative } from 'node:path';
import { satisfies } from 'semver';
import { expect } from 'vitest';
import { install, pair } from './pair.ts';

pair('Accessibility Standards #252 applies the glob override only to matching requests', ({ root, candidate }) => {
  const frozen = candidate ? '15.0.17' : '14.0.9';
  function observe(request: string) {
    // Model a frozen installation. Resolve the result through the consuming package.
    const dir = install(root, 'consumer-' + request, '1.0.0', "module.exports = require('glob');");
    const selected = satisfies(request, '<14.0.6') ? frozen : request;
    install(dir, 'glob', selected, "module.exports = { file: __filename, version: require('./package.json').version };");
    const { file, version } = createRequire(import.meta.url)(dir);
    return { request, version, path: relative(root, file) };
  }
  const matching = observe('13.0.6');
  const excluded = observe('14.0.9');
  expect(matching.version).toBe(candidate ? '15.0.17' : '14.0.9');
  expect(excluded.version).toBe('14.0.9');
  expect(observe('14.0.6').version).toBe('14.0.6');
  expect(matching.path).not.toBe(excluded.path);
  return { matching, excluded };
});
