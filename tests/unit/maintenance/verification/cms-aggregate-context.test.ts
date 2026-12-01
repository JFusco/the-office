import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { cmsAggregateLeaves } from '../../../../server/maintenance/verification/cms-aggregate';
import { cmsAggregateContext } from '../../../../server/maintenance/verification/cms-aggregate-context';
import { runCmsAggregateLeaf } from '../../../../server/maintenance/verification/cms-aggregate-evidence';
import { runVerificationCommand } from '../../../../server/maintenance/verification/confinement';
import { fixtureContext, fixturePaths, fixturePolicy, fixturePrebuilt } from './cms-aggregate-support';

test('only the physical CMS checkout name can feed the basename-dependent release notes check', () => {
    const f = fixturePaths(), policy = fixturePolicy('verify:ci');
    try {
        expect(fixtureContext(policy, f.paths).contextSha256).toMatch(/^[a-f0-9]{64}$/);
        for (const name of ['project', 'other-cms-field-vocabulary']) {
            expect(() => fixtureContext(policy, { ...f.paths, project: resolve(f.paths.project, '..', name) }))
                .toThrow(/canonical checkout basename/);
        }
    } finally { f.clean(); }
});

test('refuses altered workspace context or inherited invocation before dispatch', async () => {
    const policy = fixturePolicy('verify:push'), f = fixturePaths();
    const { paths } = f;
    const fake = async () => { throw new Error('unexpected dispatch'); };
    const leaf = [...cmsAggregateLeaves(policy).values()][0];
    try {
        const { contextSha256 } = fixtureContext(policy, paths);
        await expect(runCmsAggregateLeaf(leaf, policy, paths, contextSha256, fake,
            track => runVerificationCommand((program, args, options) =>
                track(program, args, { ...options, replaceEnv: { ...options?.replaceEnv, INIT_CWD: '/wrong' } }), policy, leaf.step, paths),
            (result, accepted) => { expect(accepted).toBe(false); expect(result).toMatchObject({ submitted: false }); }, fixtureContext))
            .rejects.toThrow(/protected runner context/);
        writeFileSync(resolve(paths.project, 'tsup.config.mts'), 'inert unsupported override');
        expect(() => fixtureContext(policy, paths)).toThrow(/unsupported pnpm project/);
        rmSync(resolve(paths.project, 'tsup.config.mts'));
        for (const lock of ['pnpm-lock.yaml', 'node_modules/.pnpm/lock.yaml']) writeFileSync(resolve(paths.project, lock), 'changed lock');
        await expect(runCmsAggregateLeaf(leaf, policy, paths, contextSha256, fake,
            track => runVerificationCommand(track, policy, leaf.step, paths), () => {}, fixtureContext)).rejects.toThrow(/changed between/);
    } finally { f.clean(); }
});

test('binds intentionally unrun install scripts to the current complete prebuilt platform proof', () => {
    const policy = fixturePolicy('verify:push'), f = fixturePaths();
    const { paths } = f;
    const metadata = resolve(paths.project, 'node_modules/.modules.yaml');
    const installed = JSON.parse(readFileSync(metadata, 'utf8'));
    try {
        const current = fixtureContext(policy, paths);
        expect(current.dependencyState).toEqual({ pendingInstallScripts: ['.', 'esbuild@0.28.2'], prebuiltEsbuildSha256: fixturePrebuilt });
        expect(current.settings.PNPM_CONFIG_STORE_DIR).toBe(resolve(paths.project, '../supply/dependency-materialization/store'));
        expect(() => cmsAggregateContext(policy, paths)).toThrow(/lock does not bind.*prebuilt esbuild/);
        for (const next of [
            { pendingBuilds: ['.', 'unbound@1.0.0'] },
            { pendingBuilds: ['.', '.'] },
            { skipped: ['@esbuild/darwin-arm64@0.28.2'] },
            { included: { dependencies: true, devDependencies: true, optionalDependencies: false } },
            { storeDir: '/different/private/store/v11' },
        ]) {
            writeFileSync(metadata, JSON.stringify({ ...installed, ...next }));
            expect(() => fixtureContext(policy, paths)).toThrow(/current frozen isolated pnpm installation/);
        }
        writeFileSync(metadata, JSON.stringify(installed));
        writeFileSync(resolve(paths.project, 'node_modules/.pnpm/lock.yaml'), 'not the checkout lock');
        expect(() => fixtureContext(policy, paths)).toThrow(/current frozen isolated pnpm installation/);
    } finally { f.clean(); }
});
