import { createHash } from 'node:crypto';
import { lstatSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { delimiter, dirname, resolve } from 'node:path';
import { cmsDispatchMarker } from '../dependencies/dependency-policy';
import type { CmsLeaf } from './cms-aggregate';
import type { MaintenanceVerificationPolicy } from './policy';

export const cmsDispatchBase = 'ac40a34517b62e25d73efed348d9d79a22ba608b';
const directory = 'tests/fixtures/release-dispatch';
const sentinel = '761fe4d99fcee922d91c810d6745010d4f137c9db4f1b2deed1b5d9d628825e5';
const files = {
    gh: '2c2ca45fab23a45f17034c6ec03e15bfd49c89ffb8e20c118895b1b052ec4249',
    npm: sentinel, pnpm: sentinel,
    'package.json': cmsDispatchMarker.sha256,
};
export const cmsDispatchInputs = {
    'tests/release-policy.test.mjs': '32e7d76ff70bb877ae1fcccb419d881cfda76eb468332ec505dc18e2918e11d9',
    'scripts/notify-pin-courier.cjs': '39fb1e9c5dcc02a4c1c841c3d030fab7c16b2175526907dfd8019b5142daa28f',
    ...Object.fromEntries(Object.entries(files).map(([name, sha256]) => [directory + '/' + name, sha256])),
};

const dispatchInputsByBase = new Map<string, Readonly<Record<string, string>>>([
    [cmsDispatchBase, cmsDispatchInputs],
    ['6c1bf0ec620f5a366e6c301d81ff0f6a3ad99429', {
        ...cmsDispatchInputs,
        'tests/release-policy.test.mjs': '4cd2bd93dbdc025759f628bc8f2348c31d8e28e12fce5b9cfede8b8b1fb2a727',
    }],
]);

export function cmsDispatchInputsForBase(base: string) {
    return dispatchInputsByBase.get(base);
}

/** Only the authored test leaf in an admitted CMS revision runs these three tracked commands. */
export function cmsReleaseDispatchTools(policy: MaintenanceVerificationPolicy, leaf: CmsLeaf | undefined,
    project: string, searchPath: string): string[] {
    if (!cmsDispatchInputsForBase(policy.base) || leaf?.script !== 'test') return [];
    const root = resolve(project, directory);
    if (realpathSync(root) !== root || readdirSync(root).sort().join('\0') !== Object.keys(files).sort().join('\0'))
        throw new Error('CMS dispatch fixture directory differs from the reviewed checkout');
    // The authored child prepends its own tools to the stock pnpm 11.29.0 script PATH.
    const gypBin = resolve(dirname(leaf.step.args[0]), '../dist/node-gyp-bin');
    const lookup = [root, resolve(project, 'node_modules/.bin'), gypBin, ...searchPath.split(delimiter)];
    const node = lookup.map(dir => resolve(dir, 'node')).find(path => lstatSync(path, { throwIfNoEntry: false }));
    if (node !== leaf.step.program || realpathSync(node) !== node ||
        ![node, '/usr/bin/env'].every(path => policy.executables.some(pin => pin.path === path)))
        throw new Error('CMS dispatch fixtures require their protected env and Node executables');
    const tools: string[] = [];
    for (const [name, sha256] of Object.entries(files)) {
        const path = resolve(root, name);
        const stat = lstatSync(path);
        const executable = name !== 'package.json';
        if (!stat.isFile() || realpathSync(path) !== path || stat.nlink !== 1 || stat.uid !== process.getuid?.() ||
            stat.size > 4096 || (stat.mode & 0o7022) !== 0 || Boolean(stat.mode & 0o100) !== executable ||
            (!executable && (stat.mode & 0o111) !== 0) ||
            createHash('sha256').update(readFileSync(path)).digest('hex') !== sha256)
            throw new Error('CMS dispatch fixture changed type, mode or content: ' + name);
        if (executable) tools.push(path);
    }
    return tools;
}
