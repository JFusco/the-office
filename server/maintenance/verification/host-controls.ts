import { createHash } from 'node:crypto';
import { lstatSync, realpathSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { z } from 'zod';
import { rollupSupplyPath } from '../dependencies/rollup-supply-file';
import { protectedBytes } from '../dependencies/protected-files';
import type { MaintenanceVerificationPolicy, VerificationCommand } from './policy';
import type { StockNodeStartup } from './stock-node-startup';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const startupTool = z.object({ path: z.string(), sha256: hash }).strict();
export const StartupDirectoryRead = z.object({
    tools: z.array(startupTool).min(1).max(2),
    stockNodeWrappers: z.array(z.enum(['cms-cli', 'tsc'])).min(1).max(2).optional(),
}).strict();
export const RollupMap = z.object({
    lockIntegrity: z.string().regex(/^sha512-[A-Za-z0-9+/]{86}==$/), sha256: hash, sha512: z.string().regex(/^[a-f0-9]{128}$/),
    size: z.number().int().positive().max(32 * 1024 * 1024), archiveMode: z.literal(0o644), installedMode: z.literal(0o600),
}).strict();

export { rollupSupplyPath as installedRollupModule };
export interface HostProfilePhase { entrypoint: string; args?: readonly string[]; dependencyRoot?: string; stepId?: string; mappedFile?: string; stockStartup?: StockNodeStartup }

/** Both permissions are granted by the protected policy. Neither is inferred from a successful rehearsal. */
export function validateHostControls(policy: MaintenanceVerificationPolicy): void {
    const tools = policy.startupDirectoryRead?.tools ?? [];
    const pins = [policy.git, ...policy.executables];
    if (new Set(tools.map(t => t.path)).size !== tools.length ||
        tools.some(t => !pins.some(p => p.path === t.path && p.sha256 === t.sha256) ||
            !(t.path === policy.git.path || basename(t.path) === 'node')))
        throw new Error('Root directory startup access requires an exact pinned Node or Git entrypoint');
    const wrappers = policy.startupDirectoryRead?.stockNodeWrappers;
    if (wrappers && (new Set(wrappers).size !== wrappers.length || tools.filter(t => basename(t.path) === 'node').length !== 1 ||
        !policy.checks.some(step => step.packedConsumer && tools.some(t => t.path === step.program && basename(t.path) === 'node')) ||
        (wrappers.includes('tsc') && !policy.dependencyExecutables.some(p => 'kind' in p && p.kind === 'pnpm-stock-tsc'))))
        throw new Error('Stock wrapper startup requires the packed consumer and its unique pinned Node binding');
    const mapped = policy.checks.filter(s => s.rollupMap);
    if (policy.commitMessage.rollupMap || policy.lintStaged.rollupMap || mapped.length > 1)
        throw new Error('Rollup mapping requires exactly its designated build');
    for (const step of mapped) {
        if (basename(step.program) !== 'node' || step.args.length !== 3 || step.args[1] !== 'run' || step.args[2] !== 'types:build' ||
            basename(step.args[0]) !== 'pnpm.mjs' || !policy.trustedFiles.some(pin => pin.path === step.args[0]) ||
            !policy.baselineFiles.some(pin => pin.path === 'package.json') || step.packedConsumer)
            throw new Error('The sealed Rollup module can be mapped only by the pinned authored types:build command');
    }
}

/** Seatbelt rules apply to the launched process tree for its duration. A literal / cannot grant reads of its children. */
export function hostProfileRules(policy: MaintenanceVerificationPolicy, phase?: HostProfilePhase, executables: readonly string[] = []): string {
    if (!phase) return '';
    const startup = phase.stockStartup;
    if (startup && (startup.wrapper !== phase.entrypoint || !policy.startupDirectoryRead?.stockNodeWrappers?.includes(startup.kind)))
        throw new Error('Startup evidence belongs to another wrapper or policy');
    const root = policy.startupDirectoryRead?.tools.some(t => t.path === (startup?.node ?? phase.entrypoint))
        ? '(allow file-read-data (literal "/"))' : '';
    if (!policy.checks.some(step => step.rollupMap) || !phase.dependencyRoot) {
        if (phase.mappedFile) throw new Error('No protected Rollup mapping applies to this phase');
        return root;
    }
    const scope = JSON.stringify(phase.dependencyRoot);
    const selected = policy.checks.find(s => s.rollupMap && s.id === phase.stepId && s.program === phase.entrypoint);
    if (phase.mappedFile && (!selected || phase.mappedFile !== resolve(phase.dependencyRoot, rollupSupplyPath.slice('node_modules/'.length)) ||
        executables.includes(phase.mappedFile)))
        throw new Error('The build-only Rollup map must be a separate file from executable grants');
    const dependencyTools = executables.filter(path => path.startsWith(phase.dependencyRoot! + '/'));
    const allowed = [...dependencyTools, ...(phase.mappedFile ? [phase.mappedFile] : [])];
    return root + `(deny file-map-executable (subpath ${scope}))` +
        (allowed.length ? '(allow file-map-executable ' + allowed.map(path => `(literal ${JSON.stringify(path)})`).join(' ') + ')' : '');
}

export function installedRollupMap(project: string, step: VerificationCommand, relativePath: string): string {
    const pin = step.rollupMap;
    const expected = rollupSupplyPath;
    if (!pin || relativePath !== expected || realpathSync(project) !== project) throw new Error('Rollup module belongs to another role or package');
    const file = resolve(project, expected);
    const st = lstatSync(file);
    if (realpathSync(file) !== file || !st.isFile() || st.nlink !== 1 || st.size !== pin.size || (st.mode & 0o7777) !== pin.installedMode)
        throw new Error('Installed Rollup module is not the exact private regular file');
    const bytes = protectedBytes(file, pin.size);
    if (bytes.length !== pin.size || bytes.length < 32 || bytes.readUInt32LE(0) !== 0xfeedfacf ||
        bytes.readUInt32LE(4) !== 0x0100000c || bytes.readUInt32LE(12) !== 6 ||
        createHash('sha256').update(bytes).digest('hex') !== pin.sha256 || createHash('sha512').update(bytes).digest('hex') !== pin.sha512)
        throw new Error('Installed Rollup module differs from its authorized arm64 library');
    return file;
}
