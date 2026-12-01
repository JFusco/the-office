import { chmodSync, linkSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { cmsAggregateLeaves } from '../../../../server/maintenance/verification/cms-aggregate';
import { cmsReleaseDispatchTools } from '../../../../server/maintenance/verification/cms-release-dispatch';
import { dispatchFixturePolicy, dispatchRevisions, fixturePaths, fixturePolicy } from './cms-aggregate-support';

let work: ReturnType<typeof fixturePaths>;
beforeEach(() => { work = fixturePaths(); });
afterEach(() => work.clean());

function fixture(revision = dispatchRevisions[0]) {
    const project = work.paths.project, root = resolve(project, 'tests/fixtures/release-dispatch');
    const bin = resolve(work.paths.home, 'bin'), node = resolve(bin, 'node');
    mkdirSync(root, { recursive: true });
    mkdirSync(bin);
    writeFileSync(node, 'pinned test runner', { mode: 0o700 });
    const put = (name: string, script: string) => writeFileSync(resolve(root, name), script, { mode: 0o700 });
    put('gh', "#!/usr/bin/env node\nconst fs = require('node:fs');\n" +
        "fs.appendFileSync(process.env.FAKE_RECEIPT, JSON.stringify({args:process.argv.slice(2),body:JSON.parse(fs.readFileSync(0,'utf8'))}) + '\\n');\n" +
        "process.exit(Number(process.env.FAKE_GH_EXIT));\n");
    for (const name of ['npm', 'pnpm']) put(name,
        "#!/usr/bin/env node\nrequire('node:fs').writeFileSync(process.env.FAKE_PUBLICATION, 'attempted');\nprocess.exit(97);\n");
    writeFileSync(resolve(root, 'package.json'), '{\n  "type": "commonjs"\n}\n', { mode: 0o600 });
    const policy = dispatchFixturePolicy(revision);
    const entry = resolve(work.paths.home, 'pnpm/bin/pnpm.mjs');
    for (const step of policy.checks) {
        step.program = node;
        step.args[0] = entry;
    }
    for (const pin of policy.trustedFiles) pin.path = pin.path.replace('/tool/pnpm/', resolve(work.paths.home, 'pnpm') + '/');
    policy.executables.push({ path: node, sha256: 'b'.repeat(64) }, { path: '/usr/bin/env', sha256: 'c'.repeat(64) });
    const leaves = cmsAggregateLeaves(policy);
    const run = (id = 'test') => cmsReleaseDispatchTools(policy, leaves.get(id), project, bin);
    return { project, root, policy, run };
}

it.each(dispatchRevisions)('grants only the three literal tracked executables to the test leaf at $base', revision => {
    const f = fixture(revision);
    expect(f.run()).toEqual(['gh', 'npm', 'pnpm'].map(name => resolve(f.root, name)));
    for (const id of ['types-build', 'release-preflight', 'other']) expect(f.run(id)).toEqual([]);
    f.policy.base = fixturePolicy('verify:ci').base;
    expect(f.run()).toEqual([]);
});

it.each(dispatchRevisions)('binds the exact release-policy test to $base', revision => {
    const policy = dispatchFixturePolicy(revision);
    const pin = policy.baselineFiles.find(file => file.path === 'tests/release-policy.test.mjs')!;
    pin.sha256 = dispatchRevisions.find(other => other.base !== revision.base)!.testDigest;
    expect(() => cmsAggregateLeaves(policy)).toThrow(/exact baseline/);
    policy.baselineFiles = policy.baselineFiles.filter(file => file !== pin);
    expect(() => cmsAggregateLeaves(policy)).toThrow(/exact baseline/);
});

it('requires a reviewed revision even when every file pin matches', () => {
    const f = fixture(dispatchRevisions[1]);
    f.policy.base = 'f'.repeat(40);
    expect(() => cmsAggregateLeaves(f.policy)).toThrow(/exact baseline/);
    expect(f.run()).toEqual([]);
});

it.each(['gh', 'package.json', 'npm', 'pnpm'] as const)('requires a baseline digest for %s', name => {
    const f = fixture();
    f.policy.baselineFiles = f.policy.baselineFiles.filter(pin => !pin.path.endsWith('/release-dispatch/' + name));
    expect(() => cmsAggregateLeaves(f.policy)).toThrow(/exact baseline/);
});

it.each(['altered marker', 'altered executable', 'symlink', 'alias', 'mode', 'extra', 'shadowed node', 'pnpm helper shadow'] as const)(
    'refuses a changed physical fixture: %s', change => {
        const f = fixture(), path = resolve(f.root, 'npm');
        switch (change) {
            case 'altered marker': writeFileSync(resolve(f.root, 'package.json'), '{}'); break;
            case 'altered executable': writeFileSync(path, 'changed fixture'); break;
            case 'symlink': rmSync(path); symlinkSync(resolve(f.root, 'pnpm'), path); break;
            case 'alias': linkSync(path, resolve(work.paths.scratch, 'copy')); break;
            case 'mode': chmodSync(path, 0o600); break;
            case 'extra': writeFileSync(resolve(f.root, 'extra'), ''); break;
            case 'shadowed node':
                mkdirSync(resolve(f.project, 'node_modules/.bin'));
                writeFileSync(resolve(f.project, 'node_modules/.bin/node'), 'different executable'); break;
            case 'pnpm helper shadow': {
                const gyp = resolve(work.paths.home, 'pnpm/dist/node-gyp-bin');
                mkdirSync(gyp, { recursive: true });
                writeFileSync(resolve(gyp, 'node'), 'different executable'); break;
            }
        }
        expect(() => f.run()).toThrow(/CMS dispatch fixture/);
    });
