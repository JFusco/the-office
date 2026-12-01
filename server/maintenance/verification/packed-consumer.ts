import { mkdirSync, realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { spawnCommand } from '../../workers/spawn-command';
import { verificationEnvironment, verificationProfile, type VerificationPaths } from './confinement';
import { bindPackedArchive, sealPackedConsumer, type PackedArchive, type PackedConsumerSeal } from './packed-artifacts';
import { packedPackage, packedPath, packedProfiles, readPackedFile, runPinnedPackedScript, type PackedCommand,
    type PackedProfile } from './packed-script';
import { contains, digest, type MaintenanceVerificationPolicy, type VerificationCommand } from './policy';
import { bindStockNodeStartup } from './stock-node-startup';

type Execute = typeof spawnCommand;
type PackedPolicy = NonNullable<VerificationCommand['packedConsumer']>;
const installedCommand = (cwd: string) => resolve(cwd, 'node_modules', '.bin', packedPackage);
const config = 'cms-field-vocabulary.config.json';
const resolvedOutput = 'resolved-field.json';
const same = (actual: string[], exact: string[]) => JSON.stringify(actual) === JSON.stringify(exact);
const quietRun = { mounted: [] as string[], outputs: [] as string[] };

interface RunState { archive?: PackedArchive; manifestChecked: boolean; nodeEvaluations: number; compiled: boolean;
    installs: Map<PackedProfile, PackedConsumerSeal>; consumed: Map<PackedProfile, number> }

function profileFor(request: PackedCommand, workspace: string): PackedProfile {
    const profile = packedProfiles.find(item => request.cwd === resolve(workspace, 'consumer', item));
    if (!profile) throw new Error('The packed check requested an unbound consumer');
    return profile;
}

function matchedInstall(request: PackedCommand, profile: PackedProfile, archive: PackedArchive): void {
    const spec = JSON.parse(readPackedFile(request.cwd, resolve(request.cwd, 'package.json'), 64 * 1024).toString('utf8'));
    if (!same(request.args, ['install', '--offline', '--ignore-scripts', '--no-frozen-lockfile']) || !request.offline || request.capture ||
        spec.name !== `${packedPackage}-packed-${profile}` || spec.private !== true || spec.packageManager !== 'pnpm@11.29.0' ||
        JSON.stringify(spec.dependencies) !== JSON.stringify({ [packedPackage]: `file:${archive.path}` }))
        throw new Error('The packed check requested an unapproved install or candidate input');
}

/** Only the exact reviewed normal fixture exercises this adapter. A missing seal never opens execution in scratch. */
export async function runCmsPackedConsumer(execute: Execute, policy: MaintenanceVerificationPolicy, step: VerificationCommand,
    paths: VerificationPaths, dependencyTools: readonly string[]): Promise<{ stdout: string; stderr: string; stages: unknown }> {
    const pins: PackedPolicy | undefined = step.packedConsumer;
    if (!pins) throw new Error('The CMS packed consumer has no approved baseline adapter');
    const source = readPackedFile(dirname(pins.script), pins.script);
    const approvedNpm = pins.npm, approvedPnpm = pins.pnpm, approvedTar = pins.tar;
    // Other proposal checks may write their ordinary scratch. No prior command had this sibling root.
    const packedScratch = resolve(dirname(paths.scratch), 'packed-verification');
    mkdirSync(packedScratch, { mode: 0o700 });
    const deadline = performance.now() + step.timeoutMs;
    const state: RunState = { manifestChecked: false, nodeEvaluations: 0, compiled: false, installs: new Map(), consumed: new Map() };
    const installUmask = process.umask();
    const commandEvidence: { step: string; resultDigest: string }[] = [];
    let combined = '', diagnostic = '';
    const run = async (request: PackedCommand, tool: { program: string; args: string[] }, kind: string,
        grants: { mounted: string[]; outputs: string[]; stagedOutput?: string }, added: string[] = [], pnpmStore?: string,
        wrapper?: Parameters<typeof bindStockNodeStartup>[1]) => {
        const workspace = dirname(request.cache), temporary = resolve(workspace, 'tool-temp');
        mkdirSync(temporary, { recursive: true, mode: 0o700 });
        const environment = verificationEnvironment(policy, { home: paths.home, scratch: temporary });
        const stockStartup = wrapper && bindStockNodeStartup(policy, wrapper, tool.program, step.program, environment.PATH);
        const profile = verificationProfile(policy, [request.cwd, paths.home, ...grants.mounted], [temporary, ...grants.outputs],
            [paths.npmUserConfig, paths.npmGlobalConfig], [...dependencyTools, ...added], [], [], grants.stagedOutput,
            { entrypoint: tool.program, dependencyRoot: resolve(paths.project, 'node_modules'), stockStartup });
        const remaining = Math.floor(deadline - performance.now());
        if (remaining < 1) throw new Error('The confined packed check exceeded its deadline');
        const result = await execute(tool.program, ['-p', profile, tool.program, ...tool.args, ...request.args], {
            executablePath: policy.sandbox.path, cwd: request.cwd, timeout: remaining,
            replaceEnv: { ...environment,
                npm_config_userconfig: paths.npmUserConfig, npm_config_globalconfig: paths.npmGlobalConfig,
                npm_config_audit: 'false', npm_config_fund: 'false', npm_config_cache: request.cache,
                ...(pnpmStore ? { PNPM_CONFIG_STORE_DIR: pnpmStore, PNPM_CONFIG_PACKAGE_IMPORT_METHOD: 'copy', PNPM_CONFIG_IGNORE_PNPMFILE: 'true' } : {}),
            },
            onOutput: (stream, chunk) => { if (stream === 'stderr' && diagnostic.length < 128_000) diagnostic += chunk; },
        });
        if (!request.capture) combined += result;
        if (combined.length > 4 * 1024 * 1024 || diagnostic.length > 128_000) throw new Error('Packed verification exceeded its bounded output');
        commandEvidence.push({ step: kind, resultDigest: digest(result) });
        return result;
    };
    const readback = (profile: PackedProfile, cwd: string) => {
        const recorded = state.installs.get(profile);
        if (!recorded || !state.archive) throw new Error('Packed consumer has no completed protected install');
        const current = sealPackedConsumer(cwd, state.archive, pins.shims[profile], installUmask);
        if (JSON.stringify(current) !== JSON.stringify(recorded)) throw new Error('The sealed installed consumer changed');
        return current;
    };
    const finalOutput = await runPinnedPackedScript(source, paths.project, packedScratch, async request => {
        const workspace = dirname(request.cache), pack = resolve(workspace, 'pack');
        if (workspace === packedScratch || !contains(packedScratch, workspace)) throw new Error('Packed scope is not private harness scratch');
        packedPath(workspace, pack);
        if (request.command === 'npm') {
            if (state.archive || request.cwd !== paths.project || !request.capture ||
                !same(request.args, ['pack', '--ignore-scripts', '--pack-destination', pack]))
                throw new Error('The packed check requested an unapproved archive build');
            mkdirSync(request.cache, { mode: 0o700 });
            const result = await run(request, approvedNpm, 'pack', { mounted: [], outputs: [pack, request.cache] });
            state.archive = bindPackedArchive(pack, result);
            return result;
        }
        const archive = state.archive;
        if (!archive) throw new Error('The packed check did not bind a candidate archive');
        if (request.command === 'tar') {
            if (request.cwd !== paths.project || !request.capture || ![
                ['-tzf', archive.path], ['-xOzf', archive.path], ['-xOf', archive.path, 'package/package.json'],
            ].some(args => same(request.args, args))) throw new Error('The packed check requested an unapproved archive read');
            const result = await run(request, approvedTar, 'archive-read', { ...quietRun, mounted: [pack] });
            if (request.args[0] === '-xOf') {
                const manifest = JSON.parse(result);
                const runtimeDependencies = ['dependencies', 'optionalDependencies', 'peerDependencies'];
                if (manifest.name !== packedPackage || manifest.packageManager !== 'pnpm@11.29.0' ||
                    manifest.bin?.[packedPackage] !== `bin/${packedPackage}.mjs` ||
                    runtimeDependencies.some(field => Object.keys(manifest[field] || {}).length > 0))
                    throw new Error('The candidate packed manifest needs a separately reviewed offline runtime dependency closure');
                state.manifestChecked = true;
            }
            return result;
        }
        const profile = profileFor(request, workspace), cwd = request.cwd;
        if (request.command === 'pnpm') {
            matchedInstall(request, profile, archive);
            if (!state.manifestChecked || state.installs.has(profile) || packedProfiles[state.installs.size] !== profile)
                throw new Error('The packed consumer install order or authority is unavailable');
            const store = resolve(workspace, `store-${profile}`);
            mkdirSync(store, { mode: 0o700 });
            if (process.umask() !== installUmask) throw new Error('The packed verification inherited file mode changed');
            const result = await run(request, approvedPnpm, `install-${profile}`, { mounted: [pack], outputs: [cwd, store, request.cache] }, [], store);
            state.installs.set(profile, sealPackedConsumer(cwd, archive, pins.shims[profile], installUmask));
            return result;
        }
        const sealed = readback(profile, cwd), node = { program: step.program, args: [] };
        const count = state.consumed.get(profile) || 0;
        if (request.command === installedCommand(cwd)) {
            const supported = [ ['sync', '--config', config], ['sync', '--config', config, '--if-needed'], ['check', '--config', config] ];
            const ordinary = count < 3 && same(request.args, supported[count]);
            const final = profile === 'generic' && count === 3 && state.compiled && request.args.length === 7 &&
                !!request.args[4] && request.args[4].length <= 1024 && !/[\x00-\x1f]/.test(request.args[4]) &&
                same(request.args, ['resolve', '--config', config, '--field-id', request.args[4], '--output', resolvedOutput]);
            if ((!ordinary && !final) || !request.offline || request.capture) throw new Error('The installed packed CLI command differs from the authored check');
            const writeRoots = ordinary && count < 2 ? [resolve(cwd, 'generated')] : [];
            const stagedOutput = final ? resolve(cwd, resolvedOutput) : undefined;
            const result = await run(request, { program: sealed.shim, args: [] }, `${profile}-${request.args[0]}`,
                { mounted: [], outputs: writeRoots, stagedOutput }, [sealed.shim, sealed.executable], undefined,
                { kind: 'cms-cli', cwd, seal: sealed, approvedShim: pins.shims[profile] });
            readback(profile, cwd);
            state.consumed.set(profile, count + 1);
            return result;
        }
        if (profile !== 'generic' || count !== 3 || state.compiled || request.capture)
            throw new Error('Packed generic check ran outside the authored stage order');
        if (request.command === 'node') {
            const args = request.args;
            if (state.nodeEvaluations === 0 ? args.length !== 3 || !same(args.slice(0, 2), ['--input-type=module', '--eval'])
                : state.nodeEvaluations !== 1 || args.length !== 2 || args[0] !== '--eval')
                throw new Error('Packed consumer requested an unapproved Node import check');
            const result = await run(request, node, 'generic-import', quietRun);
            ++state.nodeEvaluations;
            return result;
        }
        const compiler = resolve(paths.project, pins.compiler);
        if (request.command !== compiler || state.nodeEvaluations !== 2 ||
            !same(request.args, ['--noEmit', '--strict', '--module', 'NodeNext', '--moduleResolution', 'NodeNext', '--target', 'ES2023', resolve(cwd, 'typecheck.mts')]))
            throw new Error('Packed consumer requested an unapproved compiler check');
        // Preserve the installed caller path and confirm the approved physical tool independently.
        if (!dependencyTools.includes(realpathSync(compiler)))
            throw new Error('Packed consumer compiler no longer resolves to its pinned executable');
        const result = await run(request, { program: compiler, args: [] }, 'generic-types', { ...quietRun, mounted: [paths.project] },
            [compiler], undefined, { kind: 'tsc', project: paths.project });
        state.compiled = true;
        return result;
    });
    if (!state.archive || !state.manifestChecked || state.nodeEvaluations !== 2 || !state.compiled ||
        !packedProfiles.every(profile => state.installs.has(profile) && state.consumed.get(profile) === (profile === 'generic' ? 4 : 3)))
        throw new Error('The authored packed consumer did not complete every required stage');
    return { stdout: combined + finalOutput, stderr: diagnostic, stages: { archiveSha256: state.archive.sha256, steps: commandEvidence,
        consumers: packedProfiles.map(profile => {
            const { shimSha256, contentSha256, nestedShimSha256 } = state.installs.get(profile)!;
            return { profile, shimSha256, contentSha256, nestedShimSha256 };
        }) } };
}
