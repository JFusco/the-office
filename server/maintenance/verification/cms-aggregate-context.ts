import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { cmsCheckoutName, cmsInputs, cmsScripts, tsupConfigNames } from './cms-aggregate';
import { verificationEnvironment, type VerificationPaths } from './confinement';
import type { MaintenanceVerificationPolicy } from './policy';

const hash = (value: string | Buffer) => createHash('sha256').update(value).digest('hex');
const esbuild = 'node_modules/.pnpm/esbuild@0.28.2/node_modules/esbuild';
const arm64 = 'node_modules/.pnpm/@esbuild+darwin-arm64@0.28.2/node_modules/@esbuild/darwin-arm64';
export const skippedCmsScripts = ['.', 'esbuild@0.28.2'] as const;

function confinedInput(path: string, limit: number): Buffer {
    const st = lstatSync(path);
    if (realpathSync(path) !== path || !st.isFile() || st.nlink !== 1 || st.uid !== process.getuid?.() || st.size > limit)
        throw new Error('CMS aggregate inputs must remain ordinary private files');
    return readFileSync(path);
}

function assertPrebuiltEsbuild(project: string, lock: Buffer): string {
    const text = lock.toString('utf8');
    const lockEntries = [
        ['esbuild@0.28.2', 'HKVLS8dvII+xoKW9kmqxbRKrnWEXfJJr/FZhhJmiqIB0e053QNYFqOBouTMO/k5sID4MvCiUCvv8b9M4h32wIA=='],
        ["'@esbuild/darwin-arm64@0.28.2'", 'n4KqkOQrraxHJcgjM1RvwbigfQKIKJVpM7xp+KsxiyUSrRdIXnt73VhrPAx0fV44hgfmIVKjxMN9J1t5jySVkw=='],
    ];
    if (lockEntries.some(([key, sri]) => !text.includes(`\n  ${key}:\n    resolution: {integrity: sha512-${sri}}\n`)))
        throw new Error('CMS aggregate lock does not bind its exact prebuilt esbuild input');
    const pins = [
        [`${esbuild}/package.json`, '9d0bc453f4e791553c4cc2298ba023b409241fd9801e494741666eb0f6051490'],
        [`${esbuild}/bin/esbuild`, '183d6ead2dbc3af51aec767d5395f86fe54fbbc2d2aa8e54feb4e31d76a62f7e'],
        [`${arm64}/package.json`, '4e652c9e4410daf03da852a664940153601fac397233cdcf276b4b1a312454b9'],
    ];
    if (pins.some(([file, digest]) => hash(confinedInput(resolve(project, file), 1024 * 1024)) !== digest))
        throw new Error('CMS aggregate esbuild manifests or launcher differ from their pinned bytes');
    const executable = resolve(project, arm64, 'bin/esbuild');
    const native = confinedInput(executable, 16 * 1024 * 1024);
    const digest = hash(native);
    if (native.length !== 10590882 || native.readUInt32LE(0) !== 0xfeedfacf || native.readUInt32LE(4) !== 0x0100000c ||
        native.readUInt32LE(12) !== 2 || !(lstatSync(executable).mode & 0o100) ||
        digest !== '10b6243df618d374bb2d5c9cfbe7052e1405f6aa4e53a6164f11a91b9f2e1384')
        throw new Error('CMS aggregate esbuild input is not the pinned runnable Darwin arm64 prebuild');
    return digest;
}

export function cmsAggregateContext(policy: MaintenanceVerificationPolicy, paths: VerificationPaths,
    bindPrebuilt = assertPrebuiltEsbuild) {
    const { project, home, scratch, npmUserConfig, npmGlobalConfig } = paths;
    if (basename(project) !== cmsCheckoutName || realpathSync(project) !== project)
        throw new Error('The authored CMS release-note assertions require the canonical checkout basename');
    const absent = (root: string, names: readonly string[]) => {
        if (names.some(name => lstatSync(resolve(root, name), { throwIfNoEntry: false })))
            throw new Error('An unsupported pnpm project, loader or user configuration is present');
    };
    absent(project, ['.npmrc', '.pnpmfile.cjs', '.pnpmfile.mjs', 'pnpmfile.cjs', 'pnpmfile.mjs', '.pnp.cjs', '.pnp.js',
        '.pnp.loader.mjs', '.pnp.data.json', 'pnpm-workspace.yml', 'package.json5', 'package.yaml', ...tsupConfigNames,
        ...['ts', 'mts', 'cts', 'mjs', 'cjs'].map(ext => `eslint.config.${ext}`)]);
    absent(dirname(project), ['package.json', ...tsupConfigNames]);
    absent(resolve(project, 'node_modules/.bin'), ['node', 'pnpm', 'git', 'sh', 'bash']);
    absent(home, ['.npmrc', 'pnpm/rc', 'pnpm/config.yaml', 'pnpm/config.yml']);
    const manifest = confinedInput(resolve(project, 'package.json'), 256 * 1024);
    const pkg = JSON.parse(manifest.toString('utf8'));
    const workspace = confinedInput(resolve(project, 'pnpm-workspace.yaml'), 256 * 1024);
    if (pkg.packageManager !== 'pnpm@11.29.0' || Object.entries(cmsScripts).some(([name, definition]) =>
        pkg.scripts?.[name] !== definition || Object.hasOwn(pkg.scripts, 'pre' + name) || Object.hasOwn(pkg.scripts, 'post' + name)) ||
        hash(manifest) !== cmsInputs['package.json'] ||
        hash(workspace) !== cmsInputs['pnpm-workspace.yaml'])
        throw new Error('The approved CMS script definitions or lifecycle graph changed');
    if (confinedInput(npmUserConfig, 1024).length || confinedInput(npmGlobalConfig, 1024).length)
        throw new Error('The CMS aggregate requires empty confined npm settings');
    const lock = confinedInput(resolve(project, 'pnpm-lock.yaml'), 16 * 1024 * 1024);
    const lockSha256 = hash(lock);
    const installedLockSha256 = hash(confinedInput(resolve(project, 'node_modules/.pnpm/lock.yaml'), 16 * 1024 * 1024));
    const installed = JSON.parse(confinedInput(resolve(project, 'node_modules/.modules.yaml'), 4 * 1024 * 1024).toString('utf8'));
    const store = resolve(dirname(project), 'supply/dependency-materialization/store');
    const pending: unknown = installed.pendingBuilds;
    if (installedLockSha256 !== lockSha256 || installed.packageManager !== 'pnpm@11.29.0' || installed.nodeLinker !== 'isolated' ||
        installed.virtualStoreDir !== '.pnpm' || installed.storeDir !== resolve(store, 'v11') || installed.layoutVersion !== 5 ||
        !['dependencies', 'devDependencies', 'optionalDependencies'].every(key => installed.included?.[key] === true) ||
        !Array.isArray(installed.skipped) || installed.skipped.includes('@esbuild/darwin-arm64@0.28.2') ||
        !Array.isArray(pending) || new Set(pending).size !== pending.length ||
        pending.some(entry => !skippedCmsScripts.some(known => entry === known)))
        throw new Error('The CMS aggregate requires the current frozen isolated pnpm installation');
    // The declared Husky prepare and esbuild postinstall may be pending after --ignore-scripts.
    // Read their trusted inputs and the published binary. Only the ordinary build exit proves compatibility.
    if (pkg.scripts.prepare !== 'husky') throw new Error('CMS aggregate project prepare binding changed');
    const dependencyState = { pendingInstallScripts: skippedCmsScripts.filter(entry => pending.includes(entry)),
        prebuiltEsbuildSha256: bindPrebuilt(project, lock) };

    const settings = {
        PNPM_CONFIG_WORKSPACE_DIR: project,
        PNPM_CONFIG_STORE_DIR: store,
        PNPM_CONFIG_OFFLINE: 'true',
        PNPM_CONFIG_FROZEN_LOCKFILE: 'true',
        PNPM_CONFIG_VERIFY_DEPS_BEFORE_RUN: 'error',
        PNPM_CONFIG_IGNORE_PNPMFILE: 'true',
        PNPM_CONFIG_ENABLE_PRE_POST_SCRIPTS: 'true',
        PNPM_CONFIG_SCRIPT_SHELL: '/bin/sh',
        PNPM_CONFIG_SHELL_EMULATOR: 'false',
        XDG_DATA_HOME: home, PNPM_HOME: resolve(home, 'pnpm'),
    };
    const original = { ...verificationEnvironment(policy, paths), npm_config_userconfig: npmUserConfig, npm_config_globalconfig: npmGlobalConfig };
    return { original, settings, dependencyState, contextSha256: hash(JSON.stringify({ project, lockSha256, original, settings, dependencyState })) };
}
