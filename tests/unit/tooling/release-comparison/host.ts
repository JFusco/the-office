import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative } from 'node:path';
import { digest, install } from './pair.ts';

const loader = `
  exports.load = specifier => ({
    loader: __filename,
    plugin: require.resolve(specifier),
    execute: require(specifier),
  });
`;

type Package = { name: string; version: string; path: string; sha256: string };

// Reproduce lookup from the configured loader, including a separate core in the v26 model.
// Only these generated CommonJS programs run. No project configs or release clients run.
export function host(root: string, version: '25.0.9' | '26.0.2', plugin: string, pin: string, explicit: boolean) {
  const core = version === '26.0.2';
  const dir = install(root, 'semantic-release', version, core ? "module.exports = require('@semantic-release/core');" : loader);
  const lookup = core ? install(dir, '@semantic-release/core', '1.0.0', loader) : dir;
  const config = join(root, '.releaserc.cjs');
  writeFileSync(join(root, 'package.json'), JSON.stringify({ private: true, dependencies: { [plugin]: pin } }));
  const specifier = JSON.stringify(plugin);
  writeFileSync(config, 'module.exports = ' + (explicit ? 'require.resolve(' + specifier + ')' : specifier));
  const project = createRequire(config);
  function identify(file: string): Package {
    const { name, version } = project(join(dirname(file), 'package.json'));
    return { name, version, path: relative(root, file), sha256: digest(readFileSync(file)) };
  }
  function load() {
    const direct = project.resolve(plugin);
    project(plugin);
    const loaded = project('semantic-release').load(project(config));
    return {
      observed: {
        pin: project('./package.json').dependencies[plugin] as string,
        resolution: explicit ? 'explicit' : 'named', configSha256: digest(readFileSync(config)),
        host: identify(project.resolve('semantic-release')),
        loader: identify(loaded.loader), direct: identify(direct), plugin: identify(loaded.plugin),
      },
      execute: loaded.execute,
    };
  }
  return { lookup, load };
}
