import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { expect } from 'vitest';
import { digest, pair } from './pair.ts';

const bundle = readFileSync(join(import.meta.dirname, 'action-bundle.cjs'), 'utf8');

// Independent pins for the base and candidate synthetic bundles.
const pins = {
  'setup-python': [
    '0c5a84ef99200aa8867e88e5f97b6f77c08967b31dedd375e48088b026aaea3b',
    '006b9bc9d19b56c181f574e62a851ef15a2e465fa643f878efceca98199ac2e1',
  ],
  'cache': [
    'da982aac1d693eb5f7c881f9da64ea68a41d29023e5ee522d92d8a35ded8dff6',
    '3553ce9bc711634f281271d380050635a55f6f28c5983fb812777c9c7ccb6f24',
  ],
  'checkout': [
    '53a6954210791bcc5672a53dad14b66f9e192ede80d95fb1bb4eac888ebd1ba9',
    '5e9cbeda3cfa8347b90cc0c6f92706696f44e04fc8f7b5b5c752ffd3a5833ff4',
  ],
  'setup-node': [
    '13c8f75a328c480b55157ce8dc3b89dc52955770ee0f45e2f8f4b7164f31eff1',
    '9d7a9d2378e9eeecd56051dfd2f81e72df48333cf6a951e656ffc785c7530b66',
  ],
};

for (const [project, action, major] of [
  ['Accessibility Standards #249', 'setup-python', 7],
  ['UI Design Brain #238', 'cache', 6],
  ['UI Design Brain #239', 'checkout', 7],
  ['UI Design Brain #241', 'setup-node', 7],
] as const) {
  pair(project + ' exercises actions/' + action + ' inputs', ({ root, candidate }) => {
    const version = candidate ? major : major - 1;
    const program = bundle + '\nmodule.exports = { version: ' + version + ', run: exports[' + JSON.stringify(action) + '] };';
    const pin = pins[action][candidate ? 1 : 0];
    const file = join(root, 'bundle.cjs');
    writeFileSync(file, program);
    function load(expected: string) {
      if (digest(readFileSync(file)) !== expected) throw new Error('bundle pin mismatch');
      return createRequire(import.meta.url)(file);
    }
    expect(() => load(pins[action][candidate ? 0 : 1])).toThrow('bundle pin mismatch');
    const loaded = load(pin);
    expect(loaded.version).toBe(version);
    const { run } = loaded;
    if (action === 'setup-python') {
      const version = '3.13.14';
      writeFileSync(join(root, version), version);
      expect(() => run({ root, version })).toThrow('incomplete tool cache');
      writeFileSync(join(root, version + '.complete'), '');
      expect(run({ root, version })).toBe(version);
    } else if (action === 'cache') {
      expect(run({ key: 'next', available: true })).toBe('miss');
      expect(run({ key: 'next', restored: 'next', available: true })).toBe('skip redundant save');
      expect(run({ key: 'next', available: false })).toBe('unavailable');
      expect(() => run({ available: true })).toThrow('missing cache key');
    } else if (action === 'checkout') {
      const ref = 'a'.repeat(40);
      writeFileSync(join(root, ref), ref);
      writeFileSync(join(root, 'main'), 'b'.repeat(40));
      run({ root, ref, destination: 'work' });
      expect(readFileSync(join(root, 'work', 'HEAD'), 'utf8')).toBe(ref);
      expect(existsSync(join(root, 'work', 'auth'))).toBe(false);
      expect(() => run({ root, ref, destination: '..' })).toThrow('destination outside workspace');
    } else {
      const versionFile = '.node-version';
      expect(() => run({ root, versionFile })).toThrow('missing version file');
      for (const runtime of ['24', '26', '24']) {
        writeFileSync(join(root, versionFile), runtime);
        expect(run({ root, versionFile })).toBe(runtime);
      }
    }
    return { action, version: loaded.version, bundleSha256: pin, wrongPin: 'rejected' };
  });
}
