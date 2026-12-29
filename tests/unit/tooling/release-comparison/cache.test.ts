import { copyFileSync, cpSync, readFileSync, symlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative } from 'node:path';
import { expect } from 'vitest';
import { digest, install, pair } from './pair.ts';

// Use the real cache implementation in the Office lock. The historical glob v15
// package is absent here, so its side exercises a labeled adapter using Node's glob.
const adapter = `
  const { globSync } = require('node:fs');
  const { join } = require('node:path');
  exports.calls = 0;
  exports.glob = async (pattern, options) => {
    exports.calls++;
    return globSync(pattern, { withFileTypes: true })
      .filter(item => !options.nodir || !item.isDirectory())
      .map(item => join(item.parentPath, item.name));
  };
`;

pair('Accessibility Standards #250 verifies and clears real cache entries', async ({ root, candidate }) => {
  let from = createRequire(import.meta.url);
  for (const name of ['sigstore', '@sigstore/sign', 'make-fetch-happen']) {
    from = createRequire(from.resolve(name));
  }
  const source = dirname(from.resolve('cacache/package.json'));
  const dir = join(root, 'cacache');
  cpSync(join(source, 'lib'), join(dir, 'lib'), { recursive: true });
  copyFileSync(join(source, 'package.json'), join(dir, 'package.json'));
  // Only the disposable copy sees a replacement. Resolve other dependencies from Office.
  symlinkSync(dirname(source), join(root, 'node_modules'), 'dir');
  if (candidate) install(dir, 'glob', '15.0.17-simulation', adapter);
  const load = createRequire(join(dir, 'package.json'));
  const cache = load(dir);
  const store = join(root, 'store');
  await cache.put(store, 'first', Buffer.from('one'));
  await cache.put(store, 'second', Buffer.from('two'));
  const orphan = await cache.put(store, 'old', Buffer.from('unused'));
  await cache.rm.entry(store, 'old');
  expect(await cache.get.hasContent(store, orphan)).toBeTruthy();
  await expect(cache.get(store, 'missing')).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await cache.verify(store)).toMatchObject({ verifiedContent: 2, reclaimedCount: 1 });
  expect(await cache.get.hasContent(store, orphan)).toBeFalsy();
  expect(await cache.verify(store)).toMatchObject({ verifiedContent: 2, reclaimedCount: 0 });
  expect((await cache.get(store, 'first')).data.toString()).toBe('one');
  expect((await cache.get(store, 'second')).data.toString()).toBe('two');
  await cache.rm.all(store);
  expect(await cache.ls(store)).toEqual({});
  await expect(cache.get(store, 'first')).rejects.toMatchObject({ code: 'ENOENT' });

  const glob = load.resolve('glob');
  expect(load.cache[glob]).toBeDefined();
  if (candidate) expect(load('glob').calls).toBeGreaterThanOrEqual(3);
  return {
    cacache: load('./package.json').version, glob: load('glob/package.json').version,
    path: relative(candidate ? root : dirname(load.resolve('glob/package.json')), glob), globSha256: digest(readFileSync(glob)),
    live: 2, reclaimed: 1, cleared: true,
  };
});
