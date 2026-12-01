import { chmodSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { type CommandOptions } from '../../../../server/workers/spawn-command';
import { runCmsPackedConsumer } from '../../../../server/maintenance/verification/packed-consumer';
import { normalizedCmsPackShim } from '../../../../server/maintenance/verification/packed-artifacts';
import { cmsPackedScriptDigest, packedPackage, packedProfiles } from '../../../../server/maintenance/verification/packed-script';
import { digest, type MaintenanceVerificationPolicy, type VerificationCommand } from '../../../../server/maintenance/verification/policy';
import { fixtureTarball } from '../dependencies/support/fixture-tarball';

const source = readFileSync(new URL('./fixtures/cms-packed-consumer-6b8d2a45.mjs', import.meta.url));
const packageManifest = { name: packedPackage, version: '1.8.1', packageManager: 'pnpm@11.29.0',
    publishConfig: { access: 'public', provenance: true }, bin: { [packedPackage]: `bin/${packedPackage}.mjs` } };
const packageFileNames = ['catalog/catalog.json', 'catalog/profiles/optimizely-saas.sdk-2.json', 'definitions/rendering-operations.json',
    'profiles/agent/react-nextjs.json', 'schemas/consumer-config.schema.json', 'schemas/selected-contract.schema.json',
    'sources/evidence-locators.json', 'sources/official-sources.json', 'sources.lock.json'];
const archiveFiles = Object.fromEntries(packageFileNames.map(path => [path, { bytes: Buffer.from('{}'), mode: 0o644 }]));
archiveFiles['catalog/catalog.json'].mode = 0o666;
archiveFiles['package.json'] = { bytes: Buffer.from(JSON.stringify(packageManifest)), mode: 0o644 };
archiveFiles[`bin/${packedPackage}.mjs`] = { bytes: Buffer.from('#!/usr/bin/env node\nconsole.log("inert CLI");\n'), mode: 0o755 };
const archive = fixtureTarball(archiveFiles);
const shim = (root: string, wrapperDirectory: string) => {
    const executable = resolve(root, 'bin', `${packedPackage}.mjs`);
    const line = `exec node "$basedir_abs"/'${relative(wrapperDirectory, executable)}' "$@"\n`;
    return `#!/bin/sh\n${line.repeat(6)}# cmd-shim-target=${executable}\n`;
};

function simulateResolvedWrite(cwd: string, writes: string): void {
    const name = 'resolved-field.json';
    const output = resolve(cwd, name);
    const prefix = resolve(cwd, `.${name}.stage-`);
    const regex = /\(regex \(string-append "\^" \(regex-quote ("[^"]*")\) "([^"]*)" \(regex-quote ("[^"]*")\) "\)\?\$"\)\)/u.exec(writes);
    expect(regex?.[1]).toBe(JSON.stringify(prefix));
    expect(regex?.[3]).toBe(JSON.stringify(name));
    expect(writes).toContain(`(literal ${JSON.stringify(output)})`);
    expect(writes).not.toContain(`(subpath ${JSON.stringify(cwd)})`);
    const quote = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const stagePath = new RegExp(`^${quote(JSON.parse(regex![1]))}${regex![2]}${quote(JSON.parse(regex![3]))})?$`, 'u');
    const allowed = (path: string) => path === output || stagePath.test(path);
    const fakeStage = `${prefix}ABC123`;
    for (const denied of [cwd, `${prefix}ABC1234`, `${fakeStage}-other`, resolve(fakeStage, 'selected-contract.json'),
        resolve(fakeStage, 'other', name), resolve(cwd, 'other.json'), resolve(cwd, 'node_modules', name),
        resolve(dirname(cwd), 'cos', `.${name}.stage-ABC123`, name)]) expect(allowed(denied)).toBe(false);

    const stage = mkdtempSync(prefix);
    const staged = resolve(stage, name);
    expect([stage, staged, output].every(allowed)).toBe(true);
    writeFileSync(staged, '{"canonicalId":"inert-field"}', { flag: 'wx' });
    renameSync(staged, output);
    rmSync(stage, { recursive: true, force: true });
}

function fixture(mode: 'passed' | 'changed-shim' | 'changed-package' | 'import-rejected' |
    'changed-nested-shim' | 'unknown-generated' | 'hardlinked-package' | 'changed-mode', cmsStartup = false) {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'cms-packed-adapter.(test)+-'));
    const paths = { project: resolve(root, 'project'), scratch: resolve(root, 'scratch'), home: resolve(root, 'home'),
        message: resolve(root, 'message'), npmUserConfig: resolve(root, 'npm-user'), npmGlobalConfig: resolve(root, 'npm-global') };
    for (const dir of [paths.project, paths.scratch, paths.home]) mkdirSync(dir, { mode: 0o700 });
    writeFileSync(resolve(paths.project, 'package.json'), JSON.stringify(packageManifest));
    const compiler = resolve(paths.project, 'node_modules/.bin/tsc');
    mkdirSync(dirname(compiler), { recursive: true });
    writeFileSync(compiler, 'inert compiler', { mode: 0o700 });
    const baseline = resolve(root, 'frozen-verify-packed-consumer.mjs');
    writeFileSync(baseline, source);
    const tool = (name: string) => ({ program: `/pinned/${name}`, args: [] });
    const sample = '/sample/consumer', sampleInstall = resolve(sample, 'node_modules', packedPackage);
    const approvedShim = digest(normalizedCmsPackShim(shim(sampleInstall, resolve(sample, 'node_modules/.bin')), sampleInstall, sample));
    const pins = { script: baseline, npm: tool('npm'), pnpm: tool('pnpm'), tar: tool('tar'), compiler: 'node_modules/.bin/tsc' as const,
        shims: { 'ai-orchestration': approvedShim, cos: approvedShim, generic: approvedShim } };
    const toolPin = (path: string) => ({ path, sha256: digest(path) });
    const validation = { id: 'lint', program: '/pinned/node', args: [], timeoutMs: 1000 };
    const policy: MaintenanceVerificationPolicy = { version: 1, base: 'a'.repeat(40), baselineFiles: [], dependencyExecutables: [],
        lintStaged: validation, commitMessage: { ...validation, id: 'message' }, checks: [], readRoots: ['/pinned'],
        git: toolPin('/pinned/git'), sandbox: toolPin('/pinned/sandbox'), executables: ['node', 'npm', 'pnpm', 'tar'].map(name => toolPin('/pinned/' + name)),
        trustedFiles: [{ path: baseline, sha256: digest(source) }],
    };
    const program = cmsStartup ? resolve(root, 'tools/node') : '/pinned/node';
    if (cmsStartup) {
        mkdirSync(dirname(program));
        writeFileSync(program, 'inert node', { mode: 0o700 });
        const pin = { path: program, sha256: digest('inert node') };
        policy.executables = [pin, ...policy.executables.filter(p => p.path !== '/pinned/node')];
        policy.git = { path: resolve(dirname(program), 'git'), sha256: digest('git') };
        policy.startupDirectoryRead = { tools: [pin], stockNodeWrappers: ['cms-cli'] };
    }
    const step = { id: 'packed-consumer', program, args: [baseline], timeoutMs: 20_000, packedConsumer: pins };
    const calls: string[] = [], scopes: { cwd: string; exec: string; writes: string }[] = [];
    const run = async (program: string, args: string[], options?: CommandOptions) => {
        const cwd = options!.cwd!, command = args.slice(3);
        const profile = args[1];
        if (cmsStartup) {
            const cmsCommand = program === resolve(cwd, 'node_modules/.bin', packedPackage);
            expect(profile.includes('(allow file-read-data (literal "/"))')).toBe(cmsCommand || program === step.program);
        }
        const exec = /\(allow process-exec (.*?)\)\(allow file-read-metadata/u.exec(profile)?.[1] || '';
        const writes = /\(allow file-write\* (.*?) \(literal "\/dev\/null"\)\)/u.exec(profile)?.[1] || '';
        expect(profile).toContain('(deny default)');
        expect(profile).toContain('(deny network*)');
        expect(profile).not.toContain('(allow default)');
        expect(options?.replaceEnv).not.toHaveProperty('CODEX_HOME');
        scopes.push({ cwd, exec, writes });
        if (program === '/pinned/npm') {
            expect(command.slice(0, 3)).toEqual(['pack', '--ignore-scripts', '--pack-destination']);
            calls.push('pack');
            writeFileSync(resolve(command[3], `${packedPackage}-1.8.1.tgz`), archive);
            return `${packedPackage}-1.8.1.tgz\n`;
        }
        if (program === '/pinned/tar') {
            calls.push(command[0]);
            if (command[0] === '-tzf') return Object.keys(archiveFiles).map(path => `package/${path}`).join('\n');
            if (command[0] === '-xOf') return JSON.stringify(packageManifest);
            return 'inert packed contents';
        }
        if (program === '/pinned/pnpm') {
            const name = cwd.split('/').at(-1);
            calls.push(`install:${name}`);
            expect(command).toEqual(['install', '--offline', '--ignore-scripts', '--no-frozen-lockfile']);
            expect(options?.replaceEnv).toMatchObject({ PNPM_CONFIG_STORE_DIR: expect.stringMatching(new RegExp(`store-${name}$`)),
                PNPM_CONFIG_PACKAGE_IMPORT_METHOD: 'copy', PNPM_CONFIG_IGNORE_PNPMFILE: 'true' });
            expect(options?.replaceEnv).not.toHaveProperty('npm_config_package_import_method');
            const install = resolve(cwd, 'node_modules', packedPackage);
            for (const [name, file] of Object.entries(archiveFiles)) {
                const path = resolve(install, name);
                mkdirSync(dirname(path), { recursive: true });
                const projected = file.mode & ~process.umask();
                const installedMode = name === `bin/${packedPackage}.mjs` ? projected | 0o111 : projected;
                writeFileSync(path, file.bytes);
                chmodSync(path, name === 'catalog/catalog.json' && mode === 'changed-mode' ? installedMode ^ 0o010 : installedMode);
            }
            const bin = resolve(cwd, 'node_modules/.bin', packedPackage);
            const nested = resolve(install, 'node_modules/.bin', packedPackage);
            for (const [path, changed] of [[bin, mode === 'changed-shim'], [nested, mode === 'changed-nested-shim']] as const) {
                mkdirSync(dirname(path), { recursive: true });
                writeFileSync(path, shim(install, dirname(path)) + (changed ? '# different inert wrapper\n' : ''), { mode: 0o755 });
            }
            if (mode === 'unknown-generated') writeFileSync(resolve(dirname(nested), 'unknown'), 'unknown generated bytes');
            if (mode === 'hardlinked-package') linkSync(resolve(install, 'catalog/catalog.json'), resolve(cwd, 'shared.json'));
            if (mode === 'changed-package') writeFileSync(resolve(install, `bin/${packedPackage}.mjs`), 'different inert executable');
            return 'installed\n';
        }
        if (program === step.program) {
            calls.push(command[0] === '--eval' ? 'commonjs' : 'module');
            if (mode === 'import-rejected') throw new Error('inert baseline import rejected');
            return 'import checked\n';
        }
        if (program === compiler) { calls.push('types'); return 'types checked\n'; }
        const name = cwd.split('/').at(-1);
        expect(program).toBe(resolve(cwd, 'node_modules/.bin', packedPackage));
        expect(exec).toContain(`(literal ${JSON.stringify(program)})`);
        expect(exec).not.toContain('(subpath');
        expect(writes).not.toContain('node_modules');
        calls.push(`${name}:${command[0]}${command.includes('--if-needed') ? ':if-needed' : ''}`);
        if (command[0] === 'sync' && !command.includes('--if-needed')) {
            const generated = resolve(cwd, 'generated', packedPackage);
            mkdirSync(generated, { recursive: true });
            writeFileSync(resolve(generated, 'fields.json'), '{"canonicalId":"inert-field"}');
        }
        if (command[0] === 'resolve') simulateResolvedWrite(cwd, writes);
        else expect(writes).not.toContain('.resolved-field.json.stage-');
        return 'CLI checked\n';
    };
    return { root, paths, step, policy, baseline, compiler, calls, scopes,
        run: () => runCmsPackedConsumer(run, policy, step as VerificationCommand, paths, [compiler]),
        clean: () => rmSync(root, { recursive: true, force: true }) };
}

test('the exact authored CMS baseline retains every packaged check and allows only the proven stock-shim path after each sealed install', async () => {
    expect(digest(source)).toBe(cmsPackedScriptDigest);
    const f = fixture('passed');
    try {
        const result = await f.run();
        expect(f.calls).toEqual(['pack', '-tzf', '-xOzf', '-xOf', ...packedProfiles.flatMap(profile => [
            `install:${profile}`, `${profile}:sync`, `${profile}:sync:if-needed`, `${profile}:check`,
        ]), 'module', 'commonjs', 'types', 'generic:resolve']);
        expect(result.stdout).toContain('PASS packed cms-field-vocabulary@1.8.1 synced all profiles and resolved inert-field.');
        expect(result.stages).toMatchObject({ archiveSha256: digest(archive),
            consumers: packedProfiles.map(profile => ({ profile, nestedShimSha256: expect.stringMatching(/^[a-f0-9]{64}$/) })) });
        expect(readdirSync(resolve(f.root, 'packed-verification'))).toEqual([]);
    } finally { f.clean(); }
});

test('only the dispatched sealed CMS launchers inherit the selected wrapper startup permission', async () => {
    const f = fixture('passed', true);
    try { await f.run(); expect(f.calls.at(-1)).toBe('generic:resolve'); }
    finally { f.clean(); }
});

test('a changed stock shim, changed installed package or failed authored check earns no packed completion', async () => {
    for (const mode of ['changed-shim', 'changed-package', 'import-rejected'] as const) {
        const f = fixture(mode);
        try {
            await expect(f.run()).rejects.toThrow(mode === 'changed-shim' ? /shim identity/ : mode === 'changed-package' ? /differs|differ/ : /import rejected/);
            expect(f.calls).not.toContain('generic:resolve');
            if (mode !== 'import-rejected') expect(f.calls).not.toContain('ai-orchestration:sync');
        } finally { f.clean(); }
    }
    const f = fixture('passed');
    try {
        writeFileSync(f.baseline, 'different inert source');
        await expect(f.run()).rejects.toThrow(/source differs/);
        expect(f.calls).toEqual([]);
    } finally { f.clean(); }
});

test('refuses unknown generated bytes, altered package-local shims, hardlinks and non-stock installed modes', async () => {
    const rows = [
        ['unknown-generated', /unknown generated package files/],
        ['changed-nested-shim', /package-local shim differs/],
        ['hardlinked-package', /not private and bounded/],
        ['changed-mode', /bytes or modes differ/],
    ] as const;
    for (const [mode, error] of rows) {
        const f = fixture(mode);
        try {
            await expect(f.run()).rejects.toThrow(error);
            expect(f.calls).not.toContain('ai-orchestration:sync');
        } finally { f.clean(); }
    }
});
