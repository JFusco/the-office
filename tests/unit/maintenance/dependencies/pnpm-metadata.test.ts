import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { bindDependencyInputs } from '../../../../server/maintenance/dependencies/dependency-inputs';
import { inspectPnpmMetadata } from '../../../../server/maintenance/dependencies/pnpm-metadata';
import { inspectPnpmStore } from '../../../../server/maintenance/dependencies/pnpm-store';
import { supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>;
beforeEach(() => { f = supplyFixture(); });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

it('requires real-versioned registry metadata for an off-platform lock entry without requiring it in the install index', () => {
    const offPlatform = f.policy.platform.os === 'darwin' ? 'linux' : 'darwin';
    const files = { ...f.files, 'pnpm-lock.yaml': f.files['pnpm-lock.yaml']
        .replace('snapshots:', `  offplatform@2.0.0:\n    resolution:\n      integrity: ${f.integrity}\n    os: [${offPlatform}]\nsnapshots:`)
        .replace('  fixture@1.0.0: {}', '  fixture@1.0.0:\n    optionalDependencies:\n      offplatform: 2.0.0\n  offplatform@2.0.0: {}') };
    const inputs = bindDependencyInputs(files, f.policy);
    const off = inputs.registryPackages.find(pkg => pkg.name === 'offplatform')!;
    expect(inputs.packages.map(pkg => pkg.key)).toEqual([f.pkg.key]);
    expect(inputs.registryPackages.map(pkg => pkg.key)).toEqual([f.pkg.key, off.key]);
    expect(inspectPnpmStore(resolve(f.bundle.root, 'store'), inputs.packages).indexDigest).toBe(f.bundle.seal.indexDigest);
    const observations = new Map([[f.pkg.key, f.proofs], [off.key, { ...f.proofs, key: off.key }]]);
    const cache = resolve(f.bundle.root, 'cache');
    expect(() => inspectPnpmMetadata(cache, inputs.registryPackages, observations, f.policy.maxMetadataBytes))
        .toThrowError(expect.objectContaining({ code: 'miss' }));
    const headers = Buffer.from(JSON.stringify({ etag: 'synthetic' }));
    const manifest = Buffer.from(JSON.stringify({
        name: off.name, version: off.version, dist: { integrity: off.integrity, tarball: off.tarballUrl },
    }));
    const index = Buffer.from(JSON.stringify({
        name: off.name, versions: [[off.version, 0, manifest.length]], time: { [off.version]: f.proofs.publishedAt },
    }));
    writeFixture(resolve(cache, 'v12/metadata-full/https%3A+registry.npmjs.org/offplatform.jsonl'),
        Buffer.concat([Buffer.from(`pnpm-meta-v1 ${headers.length} ${index.length}\n`), headers, index, manifest]));
    expect(inspectPnpmMetadata(cache, inputs.registryPackages, observations, f.policy.maxMetadataBytes)).toMatch(/^[a-f0-9]{64}$/);
    observations.set(off.key, { ...f.proofs, key: off.key, publishedAt: '2020-01-01T00:00:00.000Z' });
    expect(() => inspectPnpmMetadata(cache, inputs.registryPackages, observations, f.policy.maxMetadataBytes))
        .toThrowError(expect.objectContaining({ code: 'provenance' }));
});
