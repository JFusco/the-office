import { assertRollupSupplyFile } from '../dependencies/proposal-supply';
import { installedRollupMap } from './host-controls';
import { lstatSync, mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import { spawnCommand } from '../../workers/spawn-command';
import { prepareProposalDependencies } from '../dependencies/proposal-supply';
import { DependencySupplyWait } from '../dependencies/dependency-policy';
import { openVerificationAttempt } from './attempt';
import { cmsAggregateLeaves, cmsCheckoutName } from './cms-aggregate';
import { cmsAggregateContext } from './cms-aggregate-context';
import { cmsReleaseDispatchTools } from './cms-release-dispatch';
import { readCmsAggregateLeaf, runCmsAggregateLeaf } from './cms-aggregate-evidence';
import { bindVerificationNativeInput, verifyNativeConsumerDeclaration } from './native-output';
import { ProposalVerificationHold, ProposalVerificationRejected } from './disposition';
import { runVerificationCommand, verificationEnvironment, type VerificationPaths } from './confinement';
import { captureProposal, parseProposalCommit, prepareVerificationCheckout, runVerificationGit, text,
    type GitRunner, type GitScope } from './git';
import { runCmsPackedConsumer } from './packed-consumer';
import { dependencyExecutables, digest, plainPath, privateFile, readVerificationPolicy, recheckTools,
    type MaintenanceVerificationPolicy, type VerificationCommand } from './policy';
import { parseProposalTree, proposalDelta, verifyBaselineControls, verifyBaselineLinks, verifyProposalFiles } from './proposal-tree';
import { MAX_CHECK_OUTPUT, MAX_TOTAL_OUTPUT, readBoundVerificationReceipt, sealFile, sealVerificationReceipt,
    verificationRoot, type BoundMaintenanceVerification, type VerificationCheck,
    type VerificationIdentity, type VerificationReadback } from './receipt';

export { readBoundVerificationReceipt } from './receipt';
export { ProposalVerificationHold, ProposalVerificationRejected } from './disposition';
export type { BoundMaintenanceVerification, VerificationIdentity, VerificationReadback } from './receipt';

export interface BoundMaintenanceProposalInput extends VerificationIdentity {
    store: Store;
    run: Pick<MaintenanceRun, 'id'>;
    editorGitDir: string;
}

interface VerificationDependencies {
    execute: typeof spawnCommand;
    git: GitRunner;
    supply: typeof prepareProposalDependencies;
}

function temporaryWork(store: Pick<Store, 'dataRoot'>, policy: MaintenanceVerificationPolicy) {
    const work = mkdtempSync(resolve(verificationRoot(store, true), 'verification-work-'));
    const contents = { work, project: resolve(work, policy.cmsAggregate ? cmsCheckoutName : 'project'), scratch: resolve(work, 'scratch'),
        home: resolve(work, 'home'), supply: resolve(work, 'supply'), message: resolve(work, 'commit-message'),
        npmUserConfig: resolve(work, 'npm-user.config'), npmGlobalConfig: resolve(work, 'npm-global.config') };
    for (const dir of [contents.project, contents.scratch, contents.home, contents.supply]) mkdirSync(dir, { mode: 0o700 });
    sealFile(contents.npmUserConfig, Buffer.alloc(0));
    sealFile(contents.npmGlobalConfig, Buffer.alloc(0));
    return contents;
}

function scope(cwd: string, paths: VerificationPaths, writable: boolean): GitScope {
    return { cwd, reads: [], writes: writable ? [cwd] : [], scratch: paths.scratch, home: paths.home };
}

/** The trusted evaluator produces this receipt from Git and completed confined commands, not from a worker result. */
export async function verifyMaintenanceProposal(input: BoundMaintenanceProposalInput,
    dependencies: VerificationDependencies): Promise<BoundMaintenanceVerification> {
    const { store, run, attemptId, branch, base, head, policyDigest, editorGitDir } = input;
    if (!run.id || !attemptId || attemptId.length > 4096) throw new Error('Maintenance verification requires its original run and attempt');
    const identity = { attemptId, branch, base, head, policyDigest };
    const { execute, git, supply: materialize } = dependencies;
    const policy = readVerificationPolicy(store.dataRoot, policyDigest, base, [store.project.repo, editorGitDir]);
    if (dependencies.git === runVerificationGit && (process.platform !== 'darwin' || policy.sandbox.path !== '/usr/bin/sandbox-exec'))
        throw new Error('Maintenance verification requires its qualified native macOS sandbox');
    const attempt = openVerificationAttempt(store, identity, run.id);
    if (attempt.completed !== undefined)
        return readBoundVerification(store, { ...identity, artifactSha256: attempt.completed, runId: run.id }, git);
    const { quarantine } = attempt;
    const paths = temporaryWork(store, policy);
    try {
        const readQuarantine = (args: string[]) => git(policy, scope(quarantine.repository, paths, false), args);
        if (!attempt.fresh && text(await readQuarantine(['show-ref', '--verify', '--hash', 'refs/maintenance/proposal'])).trim() !== head)
            throw new ProposalVerificationHold('reconcile', 'The saved supply wait has no matching quarantine ref');
        const captured = attempt.fresh
            ? await captureProposal(git, policy, scope(quarantine.repository, paths, true), editorGitDir, branch, base, head)
            : parseProposalCommit(await readQuarantine(['cat-file', 'commit', head]), base, head);
        const { message, ...proposal } = captured;
        sealFile(paths.message, message);
        const allowedLinks = policy.baselineSymlinks || [];
        const baseFiles = parseProposalTree(await readQuarantine(['ls-tree', '-r', '-z', base]), allowedLinks);
        const target = parseProposalTree(await readQuarantine(['ls-tree', '-r', '-z', head]), allowedLinks);
        await verifyBaselineLinks(baseFiles, target, allowedLinks, object => readQuarantine(['cat-file', 'blob', object]));
        const delta = proposalDelta(baseFiles, target);
        const targetPaths = new Set(target.map(entry => entry.path));
        const removed = delta.filter(path => !targetPaths.has(path));
        if (!delta.length) throw new Error('Maintenance proposal has no changed files');
        const projectScope = scope(paths.project, paths, true);
        await prepareVerificationCheckout(git, policy, projectScope, quarantine.repository, head);
        const projectGit = (args: string[]) => git(policy, projectScope, args);
        const config = resolve(paths.project, '.git/config');
        const configDigest = digest(readFileSync(config));
        const checkoutHead = resolve(paths.project, '.git/HEAD');
        const verifyCheckout = async (expectedHead: string, rejectFix = false) => {
            if (!plainPath(config) || !lstatSync(config).isFile() || digest(readFileSync(config)) !== configDigest ||
                !plainPath(checkoutHead) || !lstatSync(checkoutHead).isFile() || readFileSync(checkoutHead, 'utf8').trim() !== expectedHead ||
                text(await projectGit(['rev-parse', '--verify', 'HEAD'])).trim() !== expectedHead)
                throw new Error('Independent maintenance checks changed the private proposal Git binding');
            if (text(await projectGit(['write-tree'])).trim() !== proposal.tree) {
                if (rejectFix) throw new ProposalVerificationRejected('Independent lint-staged changed the proposed index; return a fresh ordinary commit');
                throw new Error('Independent maintenance checks changed the private staged tree');
            }
            verifyProposalFiles(paths.project, target);
            if (removed.some(path => lstatSync(resolve(paths.project, path), { throwIfNoEntry: false })?.isFile()))
                throw new ProposalVerificationRejected('Independent maintenance checks recreated a removed proposed file');
        };
        await verifyCheckout(head);
        await verifyBaselineControls(paths.project, policy.baselineFiles, path => readQuarantine(['cat-file', 'blob', `${base}:${path}`]));
        const supply = await materialize(store, { base, head, tree: proposal.tree, projectRoot: paths.project, privateRoot: paths.supply }, policyDigest, execute);
        if (supply.acceptancePolicyDigest !== policyDigest) throw new Error('Maintenance verification materialized dependencies for another acceptance policy');
        const nativeInput = bindVerificationNativeInput(policy, supply, paths);
        const aggregate = cmsAggregateLeaves(policy);
        const aggregateContext = aggregate.size ? cmsAggregateContext(policy, paths).contextSha256 : '';
        if (nativeInput && aggregate.has(nativeInput.checkId))
            throw new ProposalVerificationHold('reconcile', 'CMS aggregate leaves cannot consume an additional native lifecycle output');
        const checks: VerificationCheck[] = [];
        let totalOutput = 0;
        const executeCheck = async (step: VerificationCommand, lintFiles?: string[], runner = execute) => {
            recheckTools(policy);
            const tools = dependencyExecutables(policy, paths.project);
            tools.push(...cmsReleaseDispatchTools(policy, aggregate.get(step.id), paths.project, verificationEnvironment(policy, paths).PATH));
            if (step.packedConsumer && nativeInput?.checkId === step.id)
                throw new ProposalVerificationHold('reconcile', 'The packed check has no approved native lifecycle consumer route');
            const checkedMap = () => step.rollupMap ? installedRollupMap(paths.project, step,
                assertRollupSupplyFile(store, supply, step.rollupMap).path) : undefined;
            const mappedFile = checkedMap();
            const result = step.packedConsumer
                ? await runCmsPackedConsumer(runner, policy, step, paths, tools)
                : await runVerificationCommand(runner, policy, step, paths, tools, lintFiles, nativeInput, mappedFile);
            if (mappedFile) checkedMap();
            return result;
        };
        const saveCheck = (id: string, result: unknown, accepted: boolean) => {
            const output = Buffer.from(`${JSON.stringify(result)}\n`);
            totalOutput += output.length;
            if (output.length > MAX_CHECK_OUTPUT || totalOutput > MAX_TOTAL_OUTPUT)
                throw new Error('Independent maintenance check output exceeded its evidence bound');
            sealFile(resolve(quarantine.checks, `${id}.json`), output);
            if (accepted) checks.push({ id, outputSha256: digest(output) });
        };
        const runCheck = async (step: VerificationCommand, lintFiles?: string[]) => {
            const leaf = aggregate.get(step.id);
            if (leaf) {
                await runCmsAggregateLeaf(leaf, policy, paths, aggregateContext, execute,
                    runner => executeCheck(step, lintFiles, runner), (record, accepted) => saveCheck(step.id, record, accepted));
                return;
            }
            saveCheck(step.id, await executeCheck(step, lintFiles), true);
        };
        await verifyCheckout(head);
        await runCheck(policy.commitMessage);
        await verifyCheckout(head);
        // Keep target bytes in the private index and worktree while stateless lint-staged derives the actual staged diff from the admitted parent.
        await projectGit(['update-ref', '--no-deref', 'HEAD', base, head]);
        await verifyCheckout(base);
        const staged = text(await projectGit(['diff', '--cached', '--name-only', '--no-renames', '-z', base, '--'])).split('\0');
        if (staged.pop() !== '' || JSON.stringify(staged.sort()) !== JSON.stringify(delta))
            throw new Error('Maintenance staged comparison differs from the committed proposal delta');
        await runCheck(policy.lintStaged, delta.filter(path => targetPaths.has(path)));
        await verifyCheckout(base, true);
        await projectGit(['update-ref', '--no-deref', 'HEAD', head, base]);
        await verifyCheckout(head);
        for (const step of policy.checks) {
            await runCheck(step);
            await verifyCheckout(head);
        }
        if (aggregate.size && cmsAggregateContext(policy, paths).contextSha256 !== aggregateContext)
            throw new Error('The CMS aggregate checkout or pnpm context changed after its leaf checks');
        recheckTools(policy);
        const artifactSha256 = sealVerificationReceipt(quarantine.receipt, { ...identity, ...proposal, runId: run.id,
            supply, version: 1, outcome: 'passed', deltaSha256: digest(JSON.stringify(delta)), checks });
        return readBoundVerificationReceipt(store, { ...identity, artifactSha256, runId: run.id });
    } catch (error) {
        if (error instanceof DependencySupplyWait) {
            if (error.code === 'miss' || error.code === 'expired') attempt.suspendForSupply();
            throw new ProposalVerificationHold('supply', 'Verified dependencies are unavailable for this exact maintenance proposal', error);
        }
        if (error instanceof ProposalVerificationRejected) { attempt.reject(error.message); throw error; }
        if (error instanceof ProposalVerificationHold) throw error;
        throw new ProposalVerificationHold('reconcile', 'Independent maintenance verification ended without complete attributable evidence', error);
    } finally {
        rmSync(paths.work, { recursive: true, force: true });
    }
}

/** Production entry point. All executable, rule and supply evidence comes from protected Harness sources. */
export function verifyBoundMaintenanceProposal(input: BoundMaintenanceProposalInput,
    execute: typeof spawnCommand = spawnCommand): Promise<BoundMaintenanceVerification> {
    return verifyMaintenanceProposal(input, { execute, git: runVerificationGit, supply: prepareProposalDependencies });
}

/** The caller separately revalidates live supply policy and authority at the ref compare-and-swap. */
export async function readBoundVerification(store: Pick<Store, 'dataRoot' | 'project'>,
    expected: VerificationReadback, git: GitRunner = runVerificationGit): Promise<BoundMaintenanceVerification> {
    const receipt = readBoundVerificationReceipt(store, expected);
    const policy = readVerificationPolicy(store.dataRoot, receipt.policyDigest, receipt.base, [store.project.repo]);
    const paths = temporaryWork(store, policy);
    try {
        const repo = receipt.quarantineGitDir;
        const run = (args: string[]) => git(policy, scope(repo, paths, false), args);
        if (text(await run(['show-ref', '--verify', '--hash', 'refs/maintenance/proposal'])).trim() !== receipt.head)
            throw new Error('Maintenance quarantine ref changed');
        const checked = parseProposalCommit(await run(['cat-file', 'commit', receipt.head]), receipt.base, receipt.head);
        const links = policy.baselineSymlinks || [];
        const files = parseProposalTree(await run(['ls-tree', '-r', '-z', receipt.head]), links);
        const base = parseProposalTree(await run(['ls-tree', '-r', '-z', receipt.base]), links);
        await verifyBaselineLinks(base, files, links, object => run(['cat-file', 'blob', object]));
        verifyNativeConsumerDeclaration(policy, receipt.supply);
        const requiredChecks = [policy.commitMessage, policy.lintStaged, ...policy.checks].map(step => step.id);
        if (checked.tree !== receipt.tree || checked.messageSha256 !== receipt.messageSha256 ||
            digest(JSON.stringify(proposalDelta(base, files))) !== receipt.deltaSha256 ||
            JSON.stringify(requiredChecks) !== JSON.stringify(receipt.checks.map(check => check.id)))
            throw new Error('Maintenance quarantine and trusted check bindings changed');
        const aggregate = cmsAggregateLeaves(policy);
        let aggregateContext: string | undefined;
        for (const check of receipt.checks) {
            const leaf = aggregate.get(check.id);
            if (!leaf) continue;
            const output = privateFile(resolve(dirname(receipt.quarantineGitDir), 'checks', `${check.id}.json`), MAX_CHECK_OUTPUT);
            if (digest(output) !== check.outputSha256) throw new Error('CMS aggregate leaf output changed during read-back');
            const current = JSON.stringify(readCmsAggregateLeaf(leaf, output));
            if (aggregateContext !== undefined && aggregateContext !== current)
                throw new Error('CMS aggregate leaf evidence does not name one checkout and context');
            aggregateContext = current;
        }
        return receipt;
    } finally {
        rmSync(paths.work, { recursive: true, force: true });
    }
}
