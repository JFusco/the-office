import { RollupMap, StartupDirectoryRead, validateHostControls } from './host-controls';
import { CmsAggregate, cmsAggregateLeaves } from './cms-aggregate';
import { CmsTestOpenSsl, recheckCmsTestOpenSsl } from './cms-test-openssl';
import { CmsTestShellSelector, recheckCmsTestShellSelector } from './cms-test-shell-selector';
import { createHash } from 'node:crypto';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, isAbsolute, posix, relative, resolve, sep } from 'node:path';
import { z } from 'zod';
import { isStockDependencyShimBinding, stockDependencyShimKinds, stockTypeScriptShimPath, verifyStockDependencyShim } from './stock-dependency-shim';

export const objectId = z.string().regex(/^[a-f0-9]{40}$/);
export const sha256 = z.string().regex(/^[a-f0-9]{64}$/);
export const digest = (value: string | Buffer): string => createHash('sha256').update(value).digest('hex');

export function contains(root: string, path: string): boolean {
    const suffix = relative(root, path);
    return suffix === '' || (!isAbsolute(suffix) && suffix !== '..' && !suffix.startsWith(`..${sep}`));
}

export function pathInTree(path: string): boolean {
    return !!path && !isAbsolute(path) && !/[\\\x00-\x1f\x7f]/.test(path) &&
        path.split('/').every(part => !!part && part !== '.' && part !== '..' && part.toLowerCase() !== '.git');
}

/** Resolve the spelling only. Approval must never follow a proposed link target on this host. */
export function internalLinkDestination(path: string, target: string): string | undefined {
    if (!pathInTree(path) || !target || isAbsolute(target) || /[\\\x00-\x1f\x7f]/.test(target)) return undefined;
    const parts = target.split('/');
    const firstName = parts.findIndex(part => part !== '..' && part !== '.');
    if (firstName < 0 || parts.slice(firstName).some(part => !part || part === '..' || part === '.' || part.toLowerCase() === '.git'))
        return undefined;
    const destination = posix.join(posix.dirname(path), target);
    return pathInTree(destination) ? destination : undefined;
}

export function plainPath(path: string): boolean {
    return isAbsolute(path) && !/[\x00-\x1f\x7f]/.test(path) && resolve(path) === path && realpathSync(path) === path;
}

export function privateFile(path: string, limit: number): Buffer {
    const stat = lstatSync(path);
    if (!plainPath(path) || !stat.isFile() || stat.nlink !== 1 || stat.uid !== process.getuid?.() ||
        (stat.mode & 0o077) !== 0 || stat.size > limit)
        throw new Error('Maintenance verification expected a private bounded file');
    return readFileSync(path);
}

const Pin = z.object({ path: z.string(), sha256 }).strict();
const executableMode = z.number().int().min(0).max(0o777).refine(mode => (mode & 0o100) !== 0);
const StockDependencyShim = z.object({ kind: z.enum(stockDependencyShimKinds), path: z.string(), sha256,
    mode: executableMode, target: z.object({ path: z.string(), sha256, mode: executableMode }).strict(),
}).strict().refine(isStockDependencyShimBinding);
const DependencyExecutable = z.union([Pin, StockDependencyShim]);
const PackedTool = z.object({ program: z.string(), args: z.array(z.string().max(8192)).max(16) }).strict();
const PackedConsumer = z.object({ script: z.string(), npm: PackedTool, pnpm: PackedTool, tar: PackedTool,
    compiler: z.literal(stockTypeScriptShimPath),
    shims: z.object({ 'ai-orchestration': sha256, cos: sha256, generic: sha256 }).strict(),
}).strict();
const Step = z.object({ id: z.string().regex(/^[a-z0-9-]{1,50}$/), program: z.string(),
    args: z.array(z.string().max(8192)).max(128), timeoutMs: z.number().int().positive().max(30 * 60 * 1000),
    rejection: z.object({ exitCode: z.number().int().min(1).max(125), diagnostic: z.string().min(1).max(128) }).strict().optional(),
    writablePaths: z.array(z.string()).max(64).optional(),
    packedConsumer: PackedConsumer.optional(), rollupMap: RollupMap.optional(),
}).strict();
const BaselineLink = z.object({ path: z.string(), object: objectId, target: z.string().min(1).max(1024) }).strict();
const Policy = z.object({
    version: z.literal(1), base: objectId, git: Pin, sandbox: Pin,
    executables: z.array(Pin).min(1).max(256), trustedFiles: z.array(Pin).min(1).max(4096),
    readRoots: z.array(z.string()).min(1).max(96),
    baselineFiles: z.array(z.object({ path: z.string(), sha256 }).strict()).min(1).max(4096),
    dependencyExecutables: z.array(DependencyExecutable).max(256).default([]),
    baselineSymlinks: z.array(BaselineLink).max(64).optional(), startupDirectoryRead: StartupDirectoryRead.optional(),
    editorWatch: z.object({ mode: z.literal('scheduled-metadata-v2'), interpreterSha256: sha256,
        frameworkSha256: sha256, selectSha256: sha256, kernelVersionSha256: sha256, productBuild: z.literal('24D70') }).strict().optional(),
    cmsAggregate: CmsAggregate.optional(), cmsTestOpenSsl: CmsTestOpenSsl.optional(), cmsTestShellSelector: CmsTestShellSelector.optional(),
    lintStaged: Step, commitMessage: Step, checks: z.array(Step).min(1).max(64),
}).strict();
export type BaselineVerificationLink = z.infer<typeof BaselineLink>;
export type VerificationCommand = z.infer<typeof Step>;
export type MaintenanceVerificationPolicy = z.infer<typeof Policy>;

export function recheckTools(policy: MaintenanceVerificationPolicy): void {
    recheckCmsTestOpenSsl(policy);
    recheckCmsTestShellSelector(policy);
    for (const pin of [policy.git, policy.sandbox, ...policy.executables, ...policy.trustedFiles]) {
        const stat = lstatSync(pin.path);
        if (!plainPath(pin.path) || !stat.isFile() || stat.size > 512 * 1024 * 1024 || digest(readFileSync(pin.path)) !== pin.sha256)
            throw new Error('Maintenance verification tool or policy input has changed');
    }
}

/** The coordinator grants only this digest. Candidate worktrees never supply the manifest or command pins. */
export function readVerificationPolicy(dataRoot: string, policyDigest: string, base: string,
    protectedRoots: readonly string[]): MaintenanceVerificationPolicy {
    const path = resolve(dataRoot, 'maintenance-v2', 'verification', `${sha256.parse(policyDigest)}.json`);
    const bytes = privateFile(path, 1024 * 1024);
    if (digest(bytes) !== policyDigest) throw new Error('Maintenance verification policy digest changed');
    const policy = Policy.parse(JSON.parse(bytes.toString('utf8')));
    if (policy.base !== base || !objectId.safeParse(base).success || policy.git.path === policy.sandbox.path)
        throw new Error('Maintenance verification policy has a different baseline or tool binding');
    const sealedPolicyFiles = dirname(path), hidden = [dataRoot, homedir(), ...protectedRoots];
    for (const root of policy.readRoots) {
        if (!plainPath(root) || !lstatSync(root).isDirectory() || hidden.some(path => contains(root, path) || contains(path, root)))
            throw new Error('Maintenance verification read closure overlaps a protected root');
    }
    for (const pin of [policy.git, policy.sandbox, ...policy.executables, ...policy.trustedFiles]) {
        const system = policy.readRoots.some(root => contains(root, pin.path));
        const protectedPolicy = contains(sealedPolicyFiles, pin.path) && policy.trustedFiles.includes(pin);
        if (!system && !protectedPolicy) throw new Error('Maintenance verification pin is outside the trusted tool or policy roots');
    }
    const steps = [policy.lintStaged, policy.commitMessage, ...policy.checks];
    const links = policy.baselineSymlinks || [];
    const controls = [...policy.baselineFiles, ...links].map(file => file.path);
    const executables = new Set(policy.executables.map(pin => pin.path));
    const trusted = new Set(policy.trustedFiles.map(pin => pin.path));
    const checkedConfig = (step: VerificationCommand) => {
        const config = step.args.indexOf('--config');
        return config >= 0 && trusted.has(step.args[config + 1]) && step.args.lastIndexOf('--config') === config &&
            !step.args.some(arg => arg.startsWith('--config='));
    };
    if (new Set(steps.map(step => step.id)).size !== steps.length || steps.some(step => !executables.has(step.program)) ||
        !checkedConfig(policy.lintStaged) || !checkedConfig(policy.commitMessage) ||
        [policy.lintStaged, policy.commitMessage].some(step => !!step.packedConsumer) ||
        policy.checks.filter(step => step.packedConsumer).length > 1 ||
        policy.checks.some(step => {
            const packed = step.packedConsumer;
            return packed && (step.args.length !== 1 || step.args[0] !== packed.script || !trusted.has(packed.script) ||
                !!step.writablePaths?.length || !!step.rejection ||
                [packed.npm, packed.pnpm, packed.tar].some(tool => !executables.has(tool.program)));
        }) ||
        policy.dependencyExecutables.some(pin => !pathInTree(pin.path) || !pin.path.startsWith('node_modules/')) ||
        policy.dependencyExecutables.some(pin => 'kind' in pin &&
            policy.dependencyExecutables.some(other => other !== pin && (other.path === pin.path || other.path === pin.target.path))) ||
        steps.some(step => (step.writablePaths || []).some(path => !pathInTree(path) || path.split('/')[0] === 'node_modules' ||
            controls.some(control => path === control || control.startsWith(`${path}/`) || path.startsWith(`${control}/`)))) ||
        policy.commitMessage.args.filter(arg => arg === '{message}').length !== 1 ||
        steps.filter(step => step !== policy.commitMessage).some(step => step.args.includes('{message}')) ||
        policy.baselineFiles.some(file => !pathInTree(file.path)) ||
        links.some(link => !internalLinkDestination(link.path, link.target)) || new Set(controls).size !== controls.length)
        throw new Error('Maintenance verification steps are not a single trusted check graph');
    validateHostControls(policy);
    cmsAggregateLeaves(policy);
    recheckTools(policy);
    return policy;
}

/** Candidate dependencies can supply only the exact executable payloads explicitly pinned by baseline policy. */
export function dependencyExecutables(policy: MaintenanceVerificationPolicy, project: string): string[] {
    const modules = resolve(project, 'node_modules');
    const paths = policy.dependencyExecutables.map(pin => {
        if ('kind' in pin) return verifyStockDependencyShim(project, pin);
        const path = realpathSync(resolve(project, pin.path));
        const stat = lstatSync(path);
        if (!contains(modules, path) || !stat.isFile() || stat.size > 512 * 1024 * 1024 || !(stat.mode & 0o111) ||
            digest(readFileSync(path)) !== pin.sha256)
            throw new Error('A verified dependency executable changed or resolved outside its private workspace');
        return path;
    });
    for (const [index, pin] of policy.dependencyExecutables.entries()) {
        if ('kind' in pin && paths.some((path, other) => other !== index &&
            (path === paths[index] || path === resolve(project, pin.target.path))))
            throw new Error('A declared stock pnpm shim has an ambiguous executable pin');
    }
    return paths;
}
