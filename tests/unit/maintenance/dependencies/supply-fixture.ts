import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { chmodSync, mkdirSync, mkdtempSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { arch, hostname, platform, release, tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { dependencyBundleDigest, packageEvidenceDirectory, type DependencyBundleSeal } from '../../../../server/maintenance/dependencies/dependency-bundle';
import { bindDependencyInputs, dependencyConfigurationDigest } from '../../../../server/maintenance/dependencies/dependency-inputs';
import { dependencyHash, hashFields, npmRegistry, pnpmVersion, type DependencyPolicy } from '../../../../server/maintenance/dependencies/dependency-policy';
import type { DependencyMaterializationPolicy } from '../../../../server/maintenance/dependencies/materialize-dependencies';
import { offlineRuntimeClosureDigest, type OfflineDependencyQualification } from '../../../../server/maintenance/dependencies/offline-dependency-runner';
import { inspectPnpmStore } from '../../../../server/maintenance/dependencies/pnpm-store';
import { offlineDependencyControls, type OfflineDependencyControlReceipt } from '../../../../server/maintenance/dependencies/qualification-receipt';
import { inspectPnpmTarball } from '../../../../server/maintenance/dependencies/pnpm-tarball';
import { inventory } from '../../../../server/maintenance/dependencies/protected-files';

import { fixturePnpmIndex } from './support/fixture-pnpm-index';
import { fixtureTarball } from './support/fixture-tarball';

export function writeFixture(path: string, bytes: string | Uint8Array) {
    mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
    writeFileSync(path, bytes, { mode: 0o600 });
}

export function supplyFixture(packageFixture?: { name: string; version: string; file: string; target: { os: string; arch: string } }) {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'office-supply-'));
    const dataRoot = resolve(root, 'office-data');
    const authorityRoot = resolve(dataRoot, 'maintenance-v2', 'dependencies');
    const packageName = packageFixture?.name ?? 'fixture', version = packageFixture?.version ?? '1.0.0';
    const content = Buffer.from(packageFixture ? 'An inert fixture data member.\n' : 'module.exports = 1;\n');
    const indexedFiles = {
        'package.json': { bytes: Buffer.from(JSON.stringify({ name: packageName, version })) },
        [packageFixture?.file ?? 'index.js']: { bytes: content, mode: packageFixture ? 0o644 : 0o755 },
    };
    const payload = fixtureTarball(indexedFiles);
    const integrity = `sha512-${createHash('sha512').update(payload).digest('base64')}`;
    const yamlKey = (value: string) => value.startsWith('@') ? `'${value}'` : value;
    const packageKey = `${packageName}@${version}`, packageTarget = packageFixture?.target;
    const files = {
        'package.json': JSON.stringify({ packageManager: `pnpm@${pnpmVersion}`, dependencies: { [packageName]: version } }),
        'pnpm-lock.yaml': [
            "lockfileVersion: '9.0'", 'importers:', '  .:', '    dependencies:', `      ${yamlKey(packageName)}:`, `        specifier: '${version}'`,
            `        version: '${version}'`, 'packages:', `  ${yamlKey(packageKey)}:`, '    resolution:', `      integrity: ${integrity}`,
            ...(packageTarget ? [`    os: [${packageTarget.os}]`, `    cpu: [${packageTarget.arch}]`] : []),
            'snapshots:', `  ${yamlKey(packageKey)}: {}`, '',
        ].join('\n'),
    };
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const npmConfig = 'registry=https://registry.npmjs.org/\nminimum-release-age=1\n';
    const at = '2030-01-03T10:00:00.000Z', publishedAt = '2030-01-01T10:00:00.000Z';
    const policy: DependencyPolicy = {
        version: 1, project: 'cms-fixture', registry: npmRegistry, registryAuthority: 'fixture-tls-source',
        trustPolicyDigest: dependencyHash(npmConfig), evidencePublicKey: publicKey.export({ format: 'pem', type: 'spki' }).toString(),
        supplyAuthority: 'fixture-signer', maxMetadataAgeMs: 60_000, minimumPackageAgeMs: 86_400_000,
        maxTarballBytes: 8192, maxMetadataBytes: 8192, expiresAt: '2030-01-04T10:00:00.000Z',
        platform: { os: packageTarget?.os ?? platform(), arch: packageTarget?.arch ?? arch(), node: process.version.slice(1), pnpm: pnpmVersion },
        configurationDigest: dependencyConfigurationDigest(files),
    };
    const policyBody = JSON.stringify(policy), policyDigest = dependencyHash(policyBody);
    const inputs = bindDependencyInputs(files, policy), pkg = inputs.packages[0];
    const metadata = Buffer.from(JSON.stringify({ name: pkg.name,
        versions: { [version]: { name: pkg.name, version: pkg.version, dist: { tarball: pkg.tarballUrl, integrity } } },
        time: { [version]: publishedAt } }));
    const response = (url: string, bytes: Uint8Array) => ({
        requestUrl: url, finalUrl: url, status: 200, tlsVerified: true, authority: policy.registryAuthority, fetchedAt: at, sha256: dependencyHash(bytes),
    });
    const trust = { policyDigest: policy.trustPolicyDigest, verifiedAt: at, outcome: 'passed' as const };
    const proofs = { key: pkg.key, packageMetadata: response(pkg.packumentUrl, metadata), tarball: response(pkg.tarballUrl, payload), trust, publishedAt };
    const provisional = resolve(root, 'approved-bundle');
    for (const [path, bytes] of Object.entries(files)) writeFixture(resolve(provisional, 'inputs', path), bytes);
    const storeRoot = resolve(provisional, 'store');
    for (const file of Object.values(indexedFiles)) {
        const contentKey = createHash('sha512').update(file.bytes).digest('hex');
        const executable = 'mode' in file && !!((file.mode ?? 0o644) & 0o111);
        const path = resolve(storeRoot, 'v11', 'files', contentKey.slice(0, 2), contentKey.slice(2) + (executable ? '-exec' : ''));
        writeFixture(path, file.bytes);
        if (executable) chmodSync(path, 0o700);
    }
    const db = new DatabaseSync(resolve(storeRoot, 'v11', 'index.db'));
    db.exec('CREATE TABLE package_index (key TEXT PRIMARY KEY, data BLOB NOT NULL) WITHOUT ROWID');
    db.prepare('INSERT INTO package_index (key,data) VALUES (?, ?)').run(`${integrity}\t${pkg.key}`, fixturePnpmIndex(indexedFiles, { packageName, version }));
    db.close();
    const metadataPath = `v12/metadata/https%3A+registry.npmjs.org/${pkg.name}.jsonl`;
    writeFixture(resolve(provisional, 'cache', metadataPath), Buffer.concat([Buffer.from('{}\n'), metadata]));
    const capture = packageEvidenceDirectory(provisional, pkg.key);
    writeFixture(resolve(capture, 'packument.json'), metadata);
    writeFixture(resolve(capture, 'package.tgz'), payload);
    const seal: DependencyBundleSeal = {
        version: 1, inputsDigest: inputs.digest, policyDigest, supplyAuthority: policy.supplyAuthority, packages: [proofs],
        ...inspectPnpmStore(storeRoot, inputs.packages, new Map([[pkg.key, inspectPnpmTarball(payload)]])), metadataDigest: hashFields(inventory(resolve(provisional, 'cache'), policy.maxMetadataBytes)),
    };
    const bundleDigest = dependencyBundleDigest(seal), signature = sign(null, Buffer.from(bundleDigest, 'hex'), privateKey).toString('base64');
    const bundle = { root: provisional, seal, signature };
    let now = new Date(at), available = true;
    const authority = { now: () => now, current: () => available ? { policy, digest: policyDigest } : undefined };
    const toolRoot = resolve(root, 'tools');
    const pin = (name: string) => {
        const path = resolve(toolRoot, name);
        writeFixture(path, name);
        return { path, sha256: dependencyHash(name) };
    };
    const qualification: OfflineDependencyQualification = {
        version: 1, role: 'materialize', policyDigest, host: { hostname: hostname(), os: platform(), arch: arch(), release: release(), node: process.version.slice(1) },
        expiresAt: policy.expiresAt, sandbox: pin('inactive-sandbox'), node: pin('inactive-node'), pnpm: pin('inactive-pnpm'),
        readRoots: [toolRoot], executables: [], toolFiles: [], controlReceipt: dependencyHash('synthetic confinement'),
        controlScope: 'default-deny-offline-no-credentials',
    };
    const controlReceipt: OfflineDependencyControlReceipt = {
        version: 1, qualification: 'materialize', policyDigest, closureDigest: offlineRuntimeClosureDigest(qualification, { npmConfigDigest: dependencyHash(npmConfig) }),
        observedAt: at, operator: 'independent synthetic control', outcome: 'passed',
        controls: Object.fromEntries(offlineDependencyControls.map(control => [control, 'passed'])) as OfflineDependencyControlReceipt['controls'],
    };
    const controlBytes = JSON.stringify(controlReceipt);
    qualification.controlReceipt = dependencyHash(controlBytes);
    const controlPath = resolve(authorityRoot, 'qualification-receipts', `${qualification.controlReceipt}.json`);
    writeFixture(controlPath, controlBytes);
    const runPolicy: DependencyMaterializationPolicy = { qualification, npmConfig, requiredNative: [] };
    const workspace = resolve(root, 'workspace'), privateRoot = resolve(root, 'preparation');
    for (const [path, bytes] of Object.entries(files)) writeFixture(resolve(workspace, path), bytes);
    mkdirSync(privateRoot, { mode: 0o700 });
    return { root, dataRoot, authorityRoot, authority, policy, policyBody, policyDigest, files, inputs, pkg, bundle, bundleDigest, metadataPath,
        proofs, trust, metadata, payload, content, indexedFiles, integrity, runPolicy, workspace, privateRoot, response, controlPath, controlBytes,
        withdraw: () => { available = false; }, setTime: (next: string) => { now = new Date(next); } };
}

export function authorityFixture(f: ReturnType<typeof supplyFixture>) {
    const head = 'a'.repeat(40), tree = 'b'.repeat(40), acceptance = dependencyHash('versioned acceptance mapping');
    const materialization = JSON.stringify(f.runPolicy), materializationPolicyDigest = dependencyHash(materialization);
    const current = resolve(f.authorityRoot, 'current.json');
    writeFixture(current, JSON.stringify({ version: 1, acceptancePolicyDigest: acceptance, policyDigest: f.policyDigest, materializationPolicyDigest }));
    writeFixture(resolve(f.authorityRoot, 'policies', `${f.policyDigest}.json`), f.policyBody);
    writeFixture(resolve(f.authorityRoot, 'materialization', `${materializationPolicyDigest}.json`), materialization);
    const bundle = resolve(f.authorityRoot, 'bundles', f.bundleDigest);
    writeFixture(resolve(f.bundle.root, 'bundle.json'), JSON.stringify({ seal: f.bundle.seal, signature: f.bundle.signature }));
    mkdirSync(resolve(f.authorityRoot, 'bundles'), { mode: 0o700 });
    renameSync(f.bundle.root, bundle);
    const rows = Object.entries(f.files).map(([path, bytes]) => {
        const blob = createHash('sha1').update(`blob ${Buffer.byteLength(bytes)}\0`).update(bytes).digest('hex');
        return `100644 blob ${blob}\t${path}\0`;
    }).join('');
    const execute = async (program: string, args: string[]) => {
        if (program === 'git') return args[0] === 'rev-parse' ? tree + '\n' : rows;
        writeFixture(resolve(f.workspace, 'node_modules', 'fixture', 'index.js'), f.content);
        return 'Synthetic offline install completed';
    };
    const store = {
        project: { id: f.policy.project, repo: resolve(f.root, 'real-project'), name: 'CMS synthetic fixture',
            provider: 'github' as const, repository: 'fixture/cms', target: 'main' },
        dataRoot: f.dataRoot, clock: { now: () => f.authority.now(), monotonic: () => 0 },
    };
    const target = { base: head, head, tree, projectRoot: f.workspace, privateRoot: f.privateRoot };
    const pointer = resolve(f.authorityRoot, 'inputs', `${f.inputs.digest}.json`);
    const selectBundle = () => writeFixture(pointer, JSON.stringify({ version: 1, policyDigest: f.policyDigest, bundleDigest: f.bundleDigest }));
    return { head, tree, acceptance, materializationPolicyDigest, current, bundle, execute, store, target, pointer, selectBundle };
}
