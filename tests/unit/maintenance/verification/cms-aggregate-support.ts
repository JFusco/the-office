import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { cmsAggregateContext } from '../../../../server/maintenance/verification/cms-aggregate-context';
import { cmsDispatchInputs } from '../../../../server/maintenance/verification/cms-release-dispatch';
import type { VerificationPaths } from '../../../../server/maintenance/verification/confinement';
import { digest, type MaintenanceVerificationPolicy, type VerificationCommand } from '../../../../server/maintenance/verification/policy';

const packageFile = new URL('./fixtures/cms-aggregate-package-6b8d2a45.json', import.meta.url);
const workspaceFile = new URL('./fixtures/cms-aggregate-workspace-6b8d2a45.yaml', import.meta.url);
export const executable = '/tool/node';
export const entry = '/tool/pnpm/bin/pnpm.mjs';
const genericDigest = 'a'.repeat(64);
export const expectedPush = ['validate', 'catalog:check', 'types:build', 'test', 'context:check', 'wiki:check'];
export const expectedCi = ['lint', 'release:preflight', ...expectedPush];
export const check = (name: string): VerificationCommand => ({
    id: name.replace(':', '-'), program: executable, args: [entry, 'run', name], timeoutMs: 5000,
});

export function fixturePolicy(parent: 'verify:ci' | 'verify:push'): MaintenanceVerificationPolicy {
    const checks = (parent === 'verify:ci' ? expectedCi : expectedPush).map(check);
    const types = checks.find(s => s.id === 'types-build')!;
    types.writablePaths = ['dist'];
    types.rollupMap = { lockIntegrity: 'sha512-' + 'b'.repeat(86) + '==', sha256: genericDigest, sha512: 'c'.repeat(128),
        size: 40, archiveMode: 0o644, installedMode: 0o600 };
    const baselineFiles = {
        'package.json': digest(readFileSync(packageFile)),
        'pnpm-workspace.yaml': digest(readFileSync(workspaceFile)),
        'eslint.config.js': '175a59013728771567ff1246c5a07c7159f06450c85136dff0477ee041918c47',
        'scripts/build-catalog.mjs': '865bba02d86f9278a18b7e33109c381f86ab072b9af97f6107120c5df19b9a5e',
        'scripts/check-context-budget.mjs': 'abc5e9d4cb3c779991c047bbce92abb4096aefc435e814ac4e091eb81dc0557a',
        'scripts/check-release-commit.cjs': '24ee1b984dbde74f30278ad81ad4757da903e201bf1f22cf10e0a33472aba11f',
        'scripts/validate.mjs': '2ac828b9d2efa3a0ab0666b489fbca36f3b937ca42d4b1d5aea1f54efe4cbe01',
        'scripts/wiki/check.cjs': '9207e674ebff45423a5135efbe98da2a3180e8ea772c0f7f4c4ee530d6c16105',
        'tests/release-policy.test.mjs': 'd84c02a290179044588006547a18557ee3b73cd3a51423512a15a08f9f837039',
        'tsconfig.json': '00eed5156e52319f152d89eb5c11f2ef674f7e46082b0cff5fb9c2fee47d2b59',
    };
    const stock = (tool: 'tsup' | 'eslint') => ({
        kind: `pnpm-stock-${tool}` as const, path: `node_modules/.bin/${tool}`, sha256: genericDigest, mode: 0o755,
        target: { path: `node_modules/.pnpm/${tool}@1.0.0/node_modules/${tool}/${tool === 'tsup' ? 'dist/cli-default.js' : 'bin/eslint.js'}`,
            sha256: genericDigest, mode: 0o711 },
    });
    return {
        version: 1, base: '6b8d2a45ec07c90ca1233aeb7f4ea00a15b76342',
        git: { path: '/tool/git', sha256: genericDigest }, sandbox: { path: '/tool/sandbox', sha256: genericDigest },
        executables: [executable, '/bin/sh', '/bin/bash'].map(path => ({ path, sha256: genericDigest })),
        trustedFiles: [
            { path: entry, sha256: 'ff3224d46b47fbb24a7e9fe15fededef7e00892d07d4e376b6762d4899906bfd' },
            { path: '/tool/pnpm/dist/pnpm.mjs', sha256: '5c9072ac7e8f6b464f3dac32ef7105ef90d708f65700d55822301d2fae3e9086' },
        ],
        readRoots: ['/tool'], baselineFiles: Object.entries(baselineFiles).map(([path, sha256]) => ({ path, sha256 })),
        dependencyExecutables: [stock('tsup'), stock('eslint')],
        lintStaged: check('lint-staged'), commitMessage: check('commit-message'), checks,
        cmsAggregate: { parent, leafChecks: checks.map(s => s.id) },
    };
}

export const dispatchRevisions = [
    { base: 'ac40a34517b62e25d73efed348d9d79a22ba608b', testDigest: '32e7d76ff70bb877ae1fcccb419d881cfda76eb468332ec505dc18e2918e11d9' },
    { base: '6c1bf0ec620f5a366e6c301d81ff0f6a3ad99429', testDigest: '4cd2bd93dbdc025759f628bc8f2348c31d8e28e12fce5b9cfede8b8b1fb2a727' },
];

export function dispatchFixturePolicy(revision = dispatchRevisions[0]) {
    const policy = fixturePolicy('verify:ci');
    policy.base = revision.base;
    const inputs = { ...cmsDispatchInputs, 'tests/release-policy.test.mjs': revision.testDigest };
    policy.baselineFiles = policy.baselineFiles.filter(pin => !Object.hasOwn(inputs, pin.path))
        .concat(Object.entries(inputs).map(([path, sha256]) => ({ path, sha256 })));
    return policy;
}

export function fixturePaths() {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'cms-aggregate-'));
    const paths: VerificationPaths = { project: resolve(root, 'cms-field-vocabulary'), scratch: resolve(root, 'scratch'),
        home: resolve(root, 'home'), message: resolve(root, 'message'),
        npmUserConfig: resolve(root, 'npm-user.conf'), npmGlobalConfig: resolve(root, 'npm-global.conf') };
    for (const path of [resolve(paths.project, 'node_modules/.pnpm'), paths.scratch, paths.home]) mkdirSync(path, { recursive: true, mode: 0o700 });
    copyFileSync(packageFile, resolve(paths.project, 'package.json'));
    copyFileSync(workspaceFile, resolve(paths.project, 'pnpm-workspace.yaml'));
    for (const path of ['pnpm-lock.yaml', 'node_modules/.pnpm/lock.yaml']) writeFileSync(resolve(paths.project, path), 'fixture lock');
    writeFileSync(resolve(paths.project, 'node_modules/.modules.yaml'), JSON.stringify({
        packageManager: 'pnpm@11.29.0', nodeLinker: 'isolated', virtualStoreDir: '.pnpm', pendingBuilds: ['.', 'esbuild@0.28.2'],
        storeDir: resolve(root, 'supply/dependency-materialization/store/v11'), layoutVersion: 5,
        included: { dependencies: true, devDependencies: true, optionalDependencies: true }, skipped: [],
    }));
    for (const path of [paths.npmUserConfig, paths.npmGlobalConfig]) writeFileSync(path, '');
    return { paths, clean: () => rmSync(root, { recursive: true, force: true }) };
}

export const fixturePrebuilt = 'd'.repeat(64);
export const fixtureContext = (policy: MaintenanceVerificationPolicy, paths: VerificationPaths) =>
    cmsAggregateContext(policy, paths, () => fixturePrebuilt);
