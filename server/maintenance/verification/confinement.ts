import { hostProfileRules, type HostProfilePhase } from './host-controls';
import { cmsTestOpenSslRules } from './cms-test-openssl';
import { cmsTestShellSelectorRules } from './cms-test-shell-selector';
import { basename, dirname, delimiter, resolve } from 'node:path';
import type { spawnCommand } from '../../workers/spawn-command';
import type { LifecycleDiagnostic } from '../../workers/lifecycle/contract';
import type { VerificationNativeInput } from './native-output';
import { ProposalVerificationRejected } from './disposition';
import type { MaintenanceVerificationPolicy, VerificationCommand } from './policy';

type Execute = typeof spawnCommand;
export interface VerificationPaths {
    project: string; scratch: string; home: string; message: string; npmUserConfig: string; npmGlobalConfig: string;
}

const filters = (name: string, paths: readonly string[]) => paths.map(path => `(${name} ${JSON.stringify(path)})`).join(' ');

/** The packed resolver creates a mkdtemp sibling, renames its single file and removes the stage. */
function stagedOutputFilter(output: string): string {
    const name = basename(output);
    const prefix = resolve(dirname(output), `.${name}.stage-`);
    const suffix = '[A-Za-z0-9]'.repeat(6);
    return `(regex (string-append "^" (regex-quote ${JSON.stringify(prefix)}) "${suffix}(/" (regex-quote ${JSON.stringify(name)}) ")?$"))`;
}

export function verificationProfile(policy: MaintenanceVerificationPolicy,
    reads: readonly string[], writes: readonly string[], readFiles: readonly string[] = [],
    extraExecutables: readonly string[] = [], immutable: readonly string[] = [], writeFiles: readonly string[] = [],
    stagedOutput?: string, phase?: HostProfilePhase): string {
    const readRoots = [...new Set([...policy.readRoots, ...reads, ...writes])];
    const executable = [...new Set([policy.git.path, ...policy.executables.map(pin => pin.path), ...extraExecutables])];
    const outputFiles = stagedOutput ? [...writeFiles, stagedOutput] : writeFiles;
    const stage = stagedOutput ? ` ${stagedOutputFilter(stagedOutput)}` : '';
    const files = [...new Set([...executable, ...policy.trustedFiles.map(pin => pin.path), ...readFiles, ...outputFiles, '/dev/null', '/dev/random', '/dev/urandom'])];
    const ancestors = new Set<string>();
    for (const path of [...readRoots, ...files]) {
        for (let parent = dirname(path); !ancestors.has(parent); parent = dirname(parent)) ancestors.add(parent);
    }
    return [
        '(version 1)(deny default)(allow process-fork)(allow signal (target self))(allow sysctl-read)',
        `(allow process-exec ${filters('literal', executable)})`,
        `(allow file-read-metadata ${filters('literal', [...ancestors])})`,
        `(allow file-read* ${filters('subpath', readRoots)} ${filters('literal', files)})`,
        `(allow file-write* ${filters('subpath', writes)} ${filters('literal', outputFiles)}${stage} (literal "/dev/null"))`,
        immutable.length ? `(deny file-write* ${filters('subpath', immutable)})` : '',
        hostProfileRules(policy, phase, executable),
        cmsTestOpenSslRules(policy, phase),
        cmsTestShellSelectorRules(policy, phase),
        '(deny network*)',
    ].join('');
}

export function verificationEnvironment(policy: MaintenanceVerificationPolicy, paths: Pick<VerificationPaths, 'home' | 'scratch'>,
    localGit = false): Record<string, string> {
    const bins = [...new Set([dirname(policy.git.path), ...policy.executables.map(pin => dirname(pin.path))])];
    return { HOME: paths.home, PATH: bins.join(delimiter), TMPDIR: paths.scratch,
        XDG_CONFIG_HOME: paths.home, XDG_CACHE_HOME: paths.scratch, LC_ALL: 'C',
        GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0',
        GIT_OPTIONAL_LOCKS: '0', GIT_NO_REPLACE_OBJECTS: '1', GIT_NO_LAZY_FETCH: '1', GIT_ALLOW_PROTOCOL: localGit ? 'file' : '',
        npm_config_offline: 'true', npm_config_cache: paths.scratch };
}

/** Runs only the command admitted by the protected manifest. The default-deny profile is never replaced by a fallback. */
export async function runVerificationCommand(execute: Execute, policy: MaintenanceVerificationPolicy, step: VerificationCommand,
    paths: VerificationPaths, verifiedExecutables: readonly string[] = [], lintFiles?: readonly string[], native?: VerificationNativeInput, mappedFile?: string): Promise<{ stdout: string; stderr: string }> {
    const insert: Record<string, string> = { '{project}': paths.project, '{scratch}': paths.scratch, '{message}': paths.message };
    const nativeInput = native?.checkId === step.id ? native : undefined;
    nativeInput?.assertCurrent();
    const args = step.args.map(arg => nativeInput && arg === nativeInput.argument ? nativeInput.path : Object.hasOwn(insert, arg) ? insert[arg] : arg);
    const output = [paths.scratch, ...(step.writablePaths || []).map(path => resolve(paths.project, path))];
    if (lintFiles) output.push(resolve(paths.project, '.git'));
    const profile = verificationProfile(policy, [paths.project, paths.home], output,
        [paths.message, paths.npmUserConfig, paths.npmGlobalConfig, ...(nativeInput ? [nativeInput.path] : [])], verifiedExecutables, [resolve(paths.project, 'node_modules')],
        lintFiles?.map(path => resolve(paths.project, path)), undefined,
        { entrypoint: step.program, args, dependencyRoot: resolve(paths.project, 'node_modules'), stepId: step.id, mappedFile });
    let stderr = '', diagnosticOutput = '';
    const observation: { lifecycle?: LifecycleDiagnostic } = {};
    try {
        const stdout = await execute(step.program, ['-p', profile, step.program, ...args], {
            executablePath: policy.sandbox.path, cwd: paths.project, timeout: step.timeoutMs,
            replaceEnv: { ...verificationEnvironment(policy, paths), npm_config_userconfig: paths.npmUserConfig,
                npm_config_globalconfig: paths.npmGlobalConfig },
            onOutput: (stream, chunk) => {
                if (stderr.length < 128_000 && stream === 'stderr') stderr += chunk;
                if (diagnosticOutput.length < 128_000) diagnosticOutput += chunk;
            },
            onLifecycle: value => { observation.lifecycle = value; },
        });
        nativeInput?.assertCurrent();
        if (stderr.length > 128_000) throw new Error('Maintenance validation diagnostic output exceeded its bound');
        return { stdout, stderr };
    } catch (error) {
        const expected = step.rejection, lifecycle = observation.lifecycle;
        if (expected && lifecycle?.events.some(event => event.phase === 'close' && event.code === expected.exitCode && event.signal === null) &&
            !lifecycle.events.some(event => event.phase === 'term' || event.phase === 'kill') && diagnosticOutput.includes(expected.diagnostic))
            throw new ProposalVerificationRejected(`Independent maintenance check rejected the proposal: ${step.id}`);
        throw error;
    }
}
