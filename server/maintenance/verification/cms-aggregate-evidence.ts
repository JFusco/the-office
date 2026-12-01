import { createHash } from 'node:crypto';
import { basename, resolve } from 'node:path';
import { z } from 'zod';
import { LifecycleDiagnostic } from '../../workers/lifecycle/contract';
import type { spawnCommand } from '../../workers/spawn-command';
import { cmsCheckoutName, parents, type CmsLeaf } from './cms-aggregate';
import { cmsAggregateContext, skippedCmsScripts } from './cms-aggregate-context';
import type { VerificationPaths } from './confinement';
import type { MaintenanceVerificationPolicy } from './policy';

type Execute = typeof spawnCommand;
const hash = (value: string | Buffer) => createHash('sha256').update(value).digest('hex');
const equal = (a: readonly unknown[], b: readonly unknown[]) => JSON.stringify(a) === JSON.stringify(b);

interface CmsTerminal {
    state: 'exited' | 'signaled' | 'unavailable';
    code: number | null;
    signal: string | null;
    source: 'runner-settled' | 'lifecycle-close' | 'unavailable';
}

/** Observe the actual stock leaf through the existing confined runner. A failure keeps its prefix evidence. */
export async function runCmsAggregateLeaf(leaf: CmsLeaf, policy: MaintenanceVerificationPolicy, paths: VerificationPaths,
    context: string, execute: Execute, run: (tracked: Execute) => Promise<{ stdout: string; stderr: string }>,
    record: (evidence: unknown, accepted: boolean) => void, readContext: typeof cmsAggregateContext = cmsAggregateContext): Promise<void> {
    const { original, settings, dependencyState, contextSha256 } = readContext(policy, paths);
    if (contextSha256 !== context) throw new Error('The CMS aggregate checkout or pnpm context changed between leaf checks');
    const stdout = createHash('sha256'), stderr = createHash('sha256');
    let diagnostic: LifecycleDiagnostic | undefined;
    let submitted = false, started = false, runnerSettled = false, diagnostics = 0;
    let result: { stdout: string; stderr: string } | undefined;
    const terminal = (): CmsTerminal => {
        if (diagnostics > 1 || (diagnostics === 1 && !diagnostic))
            return { state: 'unavailable', code: null, signal: null, source: 'unavailable' };
        const close = diagnostic?.events.filter(event => event.phase === 'close');
        if (close?.length === 1 && close[0].code === null && typeof close[0].signal === 'string')
            return { state: 'signaled', code: null, signal: close[0].signal, source: 'lifecycle-close' };
        if (close?.length === 1 && typeof close[0].code === 'number' && close[0].signal === null)
            return { state: 'exited', code: close[0].code, signal: null, source: 'lifecycle-close' };
        // The stock runner reports ordinary drain and zero exit by resolving. Detailed lifecycle
        // diagnostics are emitted only for abnormal outcomes.
        if (runnerSettled && started && diagnostics === 0)
            return { state: 'exited', code: 0, signal: null, source: 'runner-settled' };
        return { state: 'unavailable', code: null, signal: null, source: 'unavailable' };
    };
    const tracked: Execute = async (program, args, options, pins) => {
        const env = options?.replaceEnv;
        if (submitted || program !== leaf.step.program || args[0] !== '-p' ||
            !equal(args.slice(2), [leaf.step.program, ...leaf.step.args]) || options?.cwd !== paths.project ||
            options.executablePath !== policy.sandbox.path || options.env || !env ||
            Object.keys(env).length !== Object.keys(original).length ||
            Object.entries(original).some(([key, value]) => env[key] !== value))
            throw new Error('The CMS leaf invocation does not match the protected runner context');
        submitted = true;
        const output = await execute(program, args, { ...options, replaceEnv: { ...env, ...settings },
            onSpawn: pid => { started = true; options.onSpawn?.(pid); },
            onOutput: (stream, chunk) => { (stream === 'stdout' ? stdout : stderr).update(chunk); options.onOutput?.(stream, chunk); },
            onLifecycle: observed => {
                diagnostics++;
                diagnostic = LifecycleDiagnostic.safeParse(observed).data;
                options.onLifecycle?.(observed);
            } }, pins);
        runnerSettled = true;
        return output;
    };
    let passed = false;
    try {
        result = await run(tracked);
        const disposition = terminal();
        if (!runnerSettled || !started || diagnostics > 1 || disposition.state !== 'exited' || disposition.code !== 0 ||
            (diagnostic && (diagnostic.outcome !== 'completed' || diagnostic.events.some(event => event.phase === 'term' || event.phase === 'kill'))) ||
            stdout.copy().digest('hex') !== hash(result.stdout) || stderr.copy().digest('hex') !== hash(result.stderr))
            throw new Error('The CMS leaf lacks a completed ordinary zero exit');
        passed = true;
    } finally {
        record({ kind: 'cms-decomposed-leaf', rootParent: leaf.rootParent, parents: leaf.parents,
            script: leaf.script, ordinal: leaf.ordinal, count: leaf.count, contextSha256, dependencyState, submitted, started, terminal: terminal(),
            lifecycle: diagnostics > 1 ? 'ambiguous' : diagnostics === 1 ? (diagnostic ? 'observed' : 'malformed') : 'none',
            command: { program: leaf.step.program, args: leaf.step.args, cwd: paths.project },
            stdoutSha256: stdout.digest('hex'), stderrSha256: stderr.digest('hex'), outcome: passed ? 'passed' : 'held',
            ...(passed ? { result } : {}) }, passed);
    }
}

const outputDigest = z.string().regex(/^[a-f0-9]{64}$/);
const AcceptedLeaf = z.object({
    kind: z.literal('cms-decomposed-leaf'), rootParent: z.enum(parents), parents: z.array(z.enum(parents)).min(1).max(2),
    script: z.string(), ordinal: z.number().int(), count: z.number().int(), contextSha256: outputDigest,
    dependencyState: z.object({ pendingInstallScripts: z.array(z.enum(skippedCmsScripts)).max(2), prebuiltEsbuildSha256: outputDigest }).strict(),
    submitted: z.literal(true), started: z.literal(true), outcome: z.literal('passed'),
    lifecycle: z.enum(['none', 'observed']),
    terminal: z.object({ state: z.literal('exited'), code: z.literal(0), signal: z.null(),
        source: z.enum(['runner-settled', 'lifecycle-close']) }).strict(),
    command: z.object({ program: z.string(), args: z.array(z.string()), cwd: z.string() }).strict(),
    stdoutSha256: outputDigest, stderrSha256: outputDigest,
    result: z.object({ stdout: z.string(), stderr: z.string() }).strict(),
}).strict();

export function readCmsAggregateLeaf(leaf: CmsLeaf, bytes: Buffer) {
    const evidence = AcceptedLeaf.parse(JSON.parse(bytes.toString('utf8')));
    if (resolve(evidence.command.cwd) !== evidence.command.cwd || basename(evidence.command.cwd) !== cmsCheckoutName ||
        evidence.rootParent !== leaf.rootParent || !equal(evidence.parents, leaf.parents) || evidence.script !== leaf.script ||
        evidence.ordinal !== leaf.ordinal || evidence.count !== leaf.count || evidence.command.program !== leaf.step.program ||
        !equal(evidence.command.args, leaf.step.args) || hash(evidence.result.stdout) !== evidence.stdoutSha256 ||
        hash(evidence.result.stderr) !== evidence.stderrSha256 ||
        (evidence.lifecycle === 'none') !== (evidence.terminal.source === 'runner-settled'))
        throw new Error('CMS aggregate read-back differs from the trusted leaf or output binding');
    return { cwd: evidence.command.cwd, contextSha256: evidence.contextSha256, dependencyState: evidence.dependencyState };
}
