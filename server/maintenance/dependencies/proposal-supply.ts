import { lstatSync, mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import type { MaintenanceEditorClone } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { readRollupSupplyFile, type RollupSupplyFilePin } from './rollup-supply-file';
import { readAcquisitionApproval } from './acquisition-approval';
import { dependencyAcquisitionJournal, readDependencyRequest, recordDependencyRequest } from './acquisition-journal';
import { assertBundleSealApproval, dependencyBundleDigest, revalidateDependencyBundle, type DependencyBundle, type VerifiedDependencySnapshot } from './dependency-bundle';
import { bindDependencyInputs, dependencyPath, type DependencyFiles } from './dependency-inputs';
import { currentDependencyPolicy, DependencySupplyWait, dependencyHash, hashFields, sha256Pattern, supplyWait,
    type DependencyAuthority, type DependencyPolicy } from './dependency-policy';
import { acquireDependencyBundle, acquisitionIdentity } from './dependency-supply';
import { dependencyCommit, readDependencyTree } from './dependency-tree';
import { currentNativeLifecycle, materializeDependencies, verifyMaterialization, type DependencyMaterializationPolicy,
    type DependencyMaterializationReceipt, type NativeOutputConsumer } from './materialize-dependencies';
import { nativePermitBinding } from './native-lifecycle-request';
import { checkOfflineQualification, type OfflineDependencyQualification } from './offline-dependency-runner';
import { verifyOfflineDependencyReceipt } from './qualification-receipt';
import { inventory, pathsDisjoint, privateDirectory, protectedBytes } from './protected-files';

type SupplyStore = Pick<Store, 'dataRoot' | 'clock' | 'project'>;
interface SupplySelection {
    version: 1;
    acceptancePolicyDigest: string;
    policyDigest: string;
    materializationPolicyDigest: string;
}
interface SupplyPointer { version: 1; policyDigest: string; bundleDigest: string }

interface SupplyBinding extends VerifiedDependencySnapshot {
    acceptancePolicyDigest: string;
    materializationPolicyDigest: string;
}
export interface SupplyEvidence extends SupplyBinding {
    materializationProof: {
        modulesDigest: string;
        outputDigest: string;
        isolationDigest: string;
        native?: { key: string; relativeOutput: string; consumer: NativeOutputConsumer; digest: string; outputDigest: string; isolationDigest: string };
    };
}
interface PreparedReceipt {
    version: 1;
    head: string;
    tree: string;
    supply: SupplyEvidence;
    output: DependencyMaterializationReceipt;
}

const recordLimit = 32 * 1024 * 1024;
const digest = (value: unknown): value is string => typeof value === 'string' && sha256Pattern.test(value);

function trustedRecord<T>(path: string, pin?: string): T {
    const bytes = protectedBytes(path, recordLimit);
    if (pin !== undefined && dependencyHash(bytes) !== pin)
        return supplyWait('policy', 'A protected dependency authority record differs from its approved bytes');
    try {
        const result: unknown = JSON.parse(bytes.toString('utf8'));
        if (result && typeof result === 'object' && !Array.isArray(result)) return result as T;
    } catch { /* Invalid authority records stay held. */ }
    return supplyWait('policy', 'A protected dependency authority record is malformed');
}

function readSupplyAuthority(store: SupplyStore, acceptancePolicyDigest: string, readToolBytes = true) {
    const path = resolve(store.dataRoot, 'maintenance-v2', 'dependencies');
    if (!lstatSync(resolve(path, 'current.json'), { throwIfNoEntry: false }))
        return supplyWait('policy', 'No current dependency authority is approved');
    const root = privateDirectory(path);
    const select = () => {
        const current = trustedRecord<SupplySelection>(resolve(root, 'current.json'));
        if (current.version !== 1 || !digest(acceptancePolicyDigest) || current.acceptancePolicyDigest !== acceptancePolicyDigest ||
            !digest(current.policyDigest) || !digest(current.materializationPolicyDigest))
            return supplyWait('policy', 'The current dependency authority does not approve this acceptance policy');
        return current;
    };
    const selection = select();
    const authority: DependencyAuthority = {
        now: () => store.clock.now(),
        current: () => {
            const current = select();
            if (hashFields(current) !== hashFields(selection)) return undefined;
            const policy = trustedRecord<DependencyPolicy>(resolve(root, 'policies', `${current.policyDigest}.json`), current.policyDigest);
            return policy.project === store.project.id ? { digest: current.policyDigest, policy } : undefined;
        },
    };
    const { policy, now } = currentDependencyPolicy(authority, selection.policyDigest);
    const materialization = trustedRecord<DependencyMaterializationPolicy>(
        resolve(root, 'materialization', `${selection.materializationPolicyDigest}.json`), selection.materializationPolicyDigest);
    if (typeof materialization.npmConfig !== 'string' || !materialization.qualification || !Array.isArray(materialization.requiredNative) ||
        dependencyHash(materialization.npmConfig) !== policy.trustPolicyDigest)
        return supplyWait('policy', 'The current dependency authority lacks the exact approved offline configuration');
    const native = materialization.native;
    if (native ? materialization.requiredNative.length !== 1 || native.permit?.key !== materialization.requiredNative[0]
        : materialization.requiredNative.length !== 0)
        return supplyWait('lifecycle', 'The selected policy lacks the required separate native lifecycle permission');
    const verifyBoundary = (qualification: OfflineDependencyQualification, role: OfflineDependencyQualification['role'], capability: unknown) => {
        checkOfflineQualification(qualification, role, selection.policyDigest, now, false);
        const protectedRoots = [store.dataRoot, store.project.repo, homedir()].map(path => resolve(path));
        const pins = [qualification.sandbox, qualification.node, qualification.pnpm, ...qualification.executables, ...qualification.toolFiles];
        const openSsl = qualification.startupOpenSslConfig ?? qualification.nativeLifecycleStartup?.openSslConfig;
        if ([...qualification.readRoots, ...pins.map(pin => pin.path), ...(openSsl ? [openSsl.path] : [])].some(path =>
            protectedRoots.some(protectedRoot => !pathsDisjoint(path, protectedRoot))))
            return supplyWait('policy', 'An offline dependency read or executable path overlaps a protected environment');
        verifyOfflineDependencyReceipt(root, qualification, capability, now);
        if (readToolBytes) checkOfflineQualification(qualification, role, selection.policyDigest, now);
    };
    verifyBoundary(materialization.qualification, 'materialize', { npmConfigDigest: dependencyHash(materialization.npmConfig) });
    if (native) {
        if (!native.qualification || !(now < Date.parse(native.permit.expiresAt)))
            return supplyWait('lifecycle', 'The separate native lifecycle qualification or permit is no longer current');
        verifyBoundary(native.qualification, 'native-lifecycle', {
            npmConfigDigest: dependencyHash(materialization.npmConfig), permit: nativePermitBinding(native.permit),
        });
    }
    return { root, selection, policy, authority, materialization };
}

type SupplyAuthority = ReturnType<typeof readSupplyAuthority>;

function readBundle(state: SupplyAuthority, inputsDigest: string) {
    if (!digest(inputsDigest)) return supplyWait('integrity', 'Invalid dependency input digest');
    const pointer = trustedRecord<SupplyPointer>(resolve(state.root, 'inputs', `${inputsDigest}.json`));
    if (pointer.version !== 1 || pointer.policyDigest !== state.selection.policyDigest || !digest(pointer.bundleDigest))
        return supplyWait('miss', 'No reviewed dependency bundle is selected for these committed inputs');
    const directory = resolve(state.root, 'bundles', pointer.bundleDigest);
    if (!lstatSync(directory, { throwIfNoEntry: false }))
        return supplyWait('miss', 'The selected dependency bundle has not arrived');
    const root = privateDirectory(directory);
    const saved = trustedRecord<Omit<DependencyBundle, 'root'>>(resolve(root, 'bundle.json'));
    if (!saved.seal || typeof saved.signature !== 'string' || dependencyBundleDigest(saved.seal) !== pointer.bundleDigest)
        return supplyWait('integrity', 'The selected dependency bundle does not match its recorded identity');
    return { root, seal: saved.seal, signature: saved.signature };
}

function supplyBinding(selection: SupplySelection, snapshot: VerifiedDependencySnapshot): SupplyBinding {
    return { ...snapshot, acceptancePolicyDigest: selection.acceptancePolicyDigest, materializationPolicyDigest: selection.materializationPolicyDigest };
}

function bundleInputs(bundle: DependencyBundle) {
    const root = resolve(bundle.root, 'inputs');
    const files: Record<string, Buffer> = Object.create(null);
    for (const file of inventory(root, recordLimit)) files[file.path] = protectedBytes(resolve(root, file.path), recordLimit);
    return files as DependencyFiles;
}

export interface SupplyPolicyStamp {
    nativeRequired: boolean;
    policyDigest: string;
    materializationPolicyDigest: string;
    expiresAt: number;
}

function supplyPolicyStamp(state: SupplyAuthority): SupplyPolicyStamp {
    const { selection, materialization, policy } = state, native = materialization.native;
    const expiresAt = Math.min(...[policy.expiresAt, materialization.qualification.expiresAt,
        ...(native ? [native.permit.expiresAt, native.qualification.expiresAt] : [])].map(time => Date.parse(time)));
    if (!(state.authority.now().getTime() < expiresAt))
        return supplyWait('expired', 'Verified dependency policy expired before dispatch');
    return { nativeRequired: !!native, policyDigest: selection.policyDigest, materializationPolicyDigest: selection.materializationPolicyDigest, expiresAt };
}

export function assertDependencyPolicyCurrent(store: SupplyStore, acceptancePolicyDigest: string): SupplyPolicyStamp {
    return supplyPolicyStamp(readSupplyAuthority(store, acceptancePolicyDigest));
}

/** Cheap fence for an issue or assignment before an exact candidate bundle exists. */
export function assertSupplyPolicyDispatchCurrent(store: SupplyStore, acceptancePolicyDigest: string, expected: SupplyPolicyStamp): number {
    const stamp = supplyPolicyStamp(readSupplyAuthority(store, acceptancePolicyDigest, false));
    if ((Object.keys(stamp) as (keyof SupplyPolicyStamp)[]).some(field => stamp[field] !== expected[field]))
        return supplyWait('policy', 'The final dependency policy changed before dispatch');
    return stamp.expiresAt;
}

/** Cheap final authority/clock fence after full content validation and immediately before ref or Effect dispatch. */
export function assertSupplyDispatchCurrent(store: SupplyStore, evidence: SupplyBinding): number {
    const state = readSupplyAuthority(store, evidence.acceptancePolicyDigest, false);
    const bundle = readBundle(state, evidence.inputsDigest);
    const stamp = supplyPolicyStamp(state);
    const earliest = Math.min(Date.parse(evidence.expiresAt), stamp.expiresAt);
    if (stamp.policyDigest !== evidence.policyDigest || stamp.materializationPolicyDigest !== evidence.materializationPolicyDigest ||
        bundle.seal.policyDigest !== evidence.policyDigest || bundle.seal.inputsDigest !== evidence.inputsDigest ||
        dependencyBundleDigest(bundle.seal) !== evidence.bundleDigest)
        return supplyWait('policy', 'The final dependency authority or selected bundle changed before dispatch');
    assertBundleSealApproval(bundle, state.policy, evidence.bundleDigest);
    if (!(state.authority.now().getTime() < earliest))
        return supplyWait('expired', 'Verified dependency authority expired before dispatch');
    return earliest;
}

function readCurrentSupply(store: SupplyStore, evidence: SupplyEvidence) {
    const state = readSupplyAuthority(store, evidence.acceptancePolicyDigest);
    const bundle = readBundle(state, evidence.inputsDigest);
    const inputs = bindDependencyInputs(bundleInputs(bundle), state.policy);
    const fresh = supplyBinding(state.selection, revalidateDependencyBundle(bundle, inputs, state.authority));
    if ((Object.keys(fresh) as (keyof SupplyBinding)[]).some(key => fresh[key] !== evidence[key]))
        return supplyWait('policy', 'The current dependency authority no longer matches the verified preparation');
    const proof = evidence.materializationProof;
    const native = currentNativeLifecycle(state.materialization, inputs, fresh.policyDigest, state.authority.now().getTime());
    if (!proof || ![proof.outputDigest, proof.modulesDigest, proof.isolationDigest].every(digest))
        return supplyWait('integrity', 'The independent dependency materialization proof is incomplete');
    if (!native && proof.native || native && (!proof.native || !dependencyPath(proof.native.relativeOutput) ||
        proof.native.key !== native.permit.key || proof.native.relativeOutput !== native.permit.output ||
        proof.native.consumer?.checkId !== native.permit.consumer.checkId || proof.native.consumer.argument !== native.permit.consumer.argument ||
        proof.native.digest !== native.permit.outputDigest || ![proof.native.outputDigest, proof.native.isolationDigest].every(digest)))
        return supplyWait('lifecycle', 'The native lifecycle proof no longer matches the current separate permit');
    return { state, bundle, inputs };
}

/** Used synchronously at the acceptance boundary, including after an interrupted QA run. */
export function assertSupplyCurrent(store: SupplyStore, evidence: SupplyEvidence): void {
    readCurrentSupply(store, evidence);
}

/** Reverify the selected signed archive, complete stock index/CAS and exact admitted native file. */
export function assertRollupSupplyFile(store: SupplyStore, evidence: SupplyEvidence, pin: RollupSupplyFilePin) {
    const { state, bundle, inputs } = readCurrentSupply(store, evidence);
    const file = readRollupSupplyFile(bundle, inputs, state.policy, pin);
    assertSupplyDispatchCurrent(store, evidence);
    return file;
}

function verifySelectedBundle(state: SupplyAuthority, inputs: ReturnType<typeof bindDependencyInputs>) {
    const bundle = readBundle(state, inputs.digest);
    if (bindDependencyInputs(bundleInputs(bundle), state.policy).digest !== inputs.digest)
        return supplyWait('integrity', 'The sealed source inputs do not match the exact candidate dependency inputs');
    return { bundle, snapshot: revalidateDependencyBundle(bundle, inputs, state.authority) };
}

function supplyIsUnavailable(error: unknown): error is DependencySupplyWait & { code: 'miss' | 'expired' } {
    return error instanceof DependencySupplyWait && (error.code === 'miss' || error.code === 'expired');
}

/** Callable only by the separately approved supply actor; Office never configures a transport or runs this route itself. */
export async function acquireRequestedDependencies(store: SupplyStore, acceptancePolicyDigest: string, requestId: string, approvalDigest: string,
    transport: Parameters<typeof acquireDependencyBundle>[4], verifyTrust: Parameters<typeof acquireDependencyBundle>[5]) {
    const state = readSupplyAuthority(store, acceptancePolicyDigest);
    const request = readDependencyRequest(state.root, requestId);
    const { binding } = request;
    const { selection } = state;
    if (binding.project !== state.policy.project || binding.acceptancePolicyDigest !== selection.acceptancePolicyDigest ||
        binding.policyDigest !== selection.policyDigest || binding.materializationPolicyDigest !== selection.materializationPolicyDigest ||
        ![binding.base, binding.head, binding.tree].every(value => dependencyCommit.test(value)))
        return supplyWait('policy', 'The acquisition request belongs to another project, candidate, or policy');
    const inputs = bindDependencyInputs(request.files, state.policy);
    if (inputs.digest !== binding.inputsDigest)
        return supplyWait('integrity', 'The acquisition request no longer matches its committed dependency inputs');
    const assertCurrent = () => {
        const { policy, now } = currentDependencyPolicy(state.authority, binding.policyDigest);
        const decision = readAcquisitionApproval(state.root, request, approvalDigest, policy, new Date(now));
        return { decision, now: new Date(now) };
    };
    const { decision } = assertCurrent();
    const authority = { now: () => state.authority.now(), current: () => { assertCurrent(); return state.authority.current(); } };
    const id = acquisitionIdentity(binding.project, inputs.digest, binding.policyDigest, approvalDigest);
    const journal = dependencyAcquisitionJournal(state.root, { acquisitionId: id, requestId, approvalDigest, nonce: decision.nonce,
        inputScope: hashFields([binding.project, inputs.digest, binding.policyDigest]), assertCurrent: () => assertCurrent().now });
    // A verified bundle from another equivalent target satisfies a new request without dispatch.
    if (!journal.read(id)) {
        let verified = false;
        try { verifySelectedBundle(state, inputs); verified = true; }
        catch (error) { if (!supplyIsUnavailable(error)) throw error; }
        if (verified) return supplyWait('acquisition', 'The exact dependency request already has a current verified bundle');
    }
    const packages = await acquireDependencyBundle(inputs, binding.policyDigest, authority, journal, transport, verifyTrust, approvalDigest);
    return { request, packages, acquisitionId: id };
}

interface SupplyTarget { base: string; head: string; tree?: string; projectRoot: string; privateRoot: string }

async function prepareDependencies(store: SupplyStore, target: SupplyTarget, acceptancePolicyDigest: string, execute: typeof command) {
    if (!dependencyCommit.test(target.base) || !pathsDisjoint(target.privateRoot, target.projectRoot))
        return supplyWait('integrity', 'The dependency request has an invalid candidate or overlapping private custody');
    const state = readSupplyAuthority(store, acceptancePolicyDigest);
    if (!pathsDisjoint(state.root, target.projectRoot) || !pathsDisjoint(state.root, target.privateRoot))
        return supplyWait('integrity', 'Dependency preparation overlaps its protected supply');
    const { tree, files } = await readDependencyTree(execute, target.projectRoot, target.head, target.tree);
    const inputs = bindDependencyInputs(files, state.policy);
    let verified: ReturnType<typeof verifySelectedBundle>;
    try { verified = verifySelectedBundle(state, inputs); }
    catch (error) {
        if (!supplyIsUnavailable(error)) throw error;
        const { now } = currentDependencyPolicy(state.authority, state.selection.policyDigest);
        const requestId = recordDependencyRequest(state.root, {
            project: state.policy.project, base: target.base, head: target.head, tree, inputsDigest: inputs.digest,
            acceptancePolicyDigest, policyDigest: state.selection.policyDigest, materializationPolicyDigest: state.selection.materializationPolicyDigest,
        }, files, new Date(now).toISOString(), error.code);
        throw new DependencySupplyWait(error.code, 'The exact dependency supply is waiting for a separately approved acquisition', requestId);
    }
    const { bundle, snapshot } = verified;
    const binding = supplyBinding(state.selection, snapshot);
    if (!lstatSync(target.privateRoot, { throwIfNoEntry: false })) mkdirSync(target.privateRoot, { mode: 0o700 });
    privateDirectory(target.privateRoot);
    const path = resolve(target.privateRoot, 'dependency-preparation.json');
    if (lstatSync(path, { throwIfNoEntry: false })) {
        const saved = trustedRecord<PreparedReceipt>(path);
        if (saved.version !== 1 || saved.head !== target.head || saved.tree !== tree ||
            saved.supply?.materializationProof?.isolationDigest !== saved.output?.isolationDigest ||
            state.materialization.native?.qualification.nativeLifecycleStartup &&
            saved.supply?.materializationProof?.native?.isolationDigest !== saved.output?.native?.isolationDigest)
            return supplyWait('materialization', 'The private preparation is already bound to another candidate');
        assertSupplyCurrent(store, saved.supply);
        verifyMaterialization(saved.output, state.materialization, target.projectRoot, target.privateRoot, binding, inputs, state.authority, bundle,
            () => assertSupplyDispatchCurrent(store, binding));
        return saved.supply;
    }
    const output = await materializeDependencies(execute, bundle, inputs, state.authority, state.materialization, target.projectRoot, target.privateRoot,
        () => assertSupplyDispatchCurrent(store, binding));
    const after = await readDependencyTree(execute, target.projectRoot, target.head, tree);
    if (bindDependencyInputs(after.files, state.policy).digest !== binding.inputsDigest)
        return supplyWait('integrity', 'The candidate dependency inputs changed during materialization');
    const { modulesDigest, outputDigest, isolationDigest } = output;
    const supply: SupplyEvidence = { ...binding, materializationProof: {
        modulesDigest, outputDigest, isolationDigest,
        ...(output.native ? { native: { key: output.native.key, relativeOutput: output.native.relativeOutput, consumer: output.native.consumer,
            digest: output.native.digest, outputDigest: output.native.outputDigest, isolationDigest: output.native.isolationDigest } } : {}),
    } };
    assertSupplyCurrent(store, supply);
    const receipt: PreparedReceipt = { version: 1, head: target.head, tree, supply, output };
    writeFileSync(path, JSON.stringify(receipt), { flag: 'wx', mode: 0o600 });
    return supply;
}

/** Read back the original never-launched editor's request without creating or materializing another request. */
export function assertEditorSupplyAvailable(store: SupplyStore, acceptancePolicyDigest: string, base: string, requestId: string) {
    const state = readSupplyAuthority(store, acceptancePolicyDigest);
    const request = readDependencyRequest(state.root, requestId);
    const b = request.binding;
    const inputs = bindDependencyInputs(request.files, state.policy);
    if (b.project !== store.project.id || b.base !== base || b.head !== base || !dependencyCommit.test(b.tree) ||
        b.acceptancePolicyDigest !== acceptancePolicyDigest || b.policyDigest !== state.selection.policyDigest ||
        b.materializationPolicyDigest !== state.selection.materializationPolicyDigest || b.inputsDigest !== inputs.digest)
        return supplyWait('policy', 'The cold editor request no longer matches its admitted base and policy');
    const { snapshot } = verifySelectedBundle(state, inputs);
    assertSupplyDispatchCurrent(store, supplyBinding(state.selection, snapshot));
}

export function prepareEditorDependencies(store: SupplyStore, editor: MaintenanceEditorClone, acceptancePolicyDigest: string, execute: typeof command) {
    if (!editor.verified || editor.worktree !== resolve(editor.root, 'repo'))
        return supplyWait('integrity', 'Supply preparation requires the verified private editor clone');
    privateDirectory(editor.root);
    return prepareDependencies(store, {
        base: editor.base, head: editor.base, projectRoot: editor.worktree, privateRoot: resolve(editor.root, 'dependency-supply'),
    }, acceptancePolicyDigest, execute);
}

export function prepareProposalDependencies(store: SupplyStore, proposal: SupplyTarget & { tree: string },
    acceptancePolicyDigest: string, execute: typeof command) {
    return prepareDependencies(store, proposal, acceptancePolicyDigest, execute);
}
