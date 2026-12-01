import { createHash } from 'node:crypto';
import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { packageEvidenceDirectory } from '../../../../server/maintenance/dependencies/dependency-bundle';
import { dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import { assertRollupSupplyFile, prepareProposalDependencies } from '../../../../server/maintenance/dependencies/proposal-supply';
import { rollupSupplyPath, type RollupSupplyFilePin } from '../../../../server/maintenance/dependencies/rollup-supply-file';
import { authorityFixture, supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>, a: ReturnType<typeof authorityFixture>, pin: RollupSupplyFilePin;

beforeEach(() => {
    f = supplyFixture({ name: '@rollup/rollup-darwin-arm64', version: '4.68.0', file: 'rollup.darwin-arm64.node',
        target: { os: 'darwin', arch: 'arm64' } });
    a = authorityFixture(f);
    a.selectBundle();
    pin = { lockIntegrity: f.integrity, sha256: dependencyHash(f.content), sha512: createHash('sha512').update(f.content).digest('hex'),
        size: f.content.length, archiveMode: 0o644 };
});
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

it('returns one literal file identity only after fresh signed package, archive, stock index and CAS verification', async () => {
    const supply = await prepareProposalDependencies(a.store, a.target, a.acceptance, a.execute);
    expect(assertRollupSupplyFile(a.store, supply, pin)).toEqual({
        path: rollupSupplyPath, sha256: pin.sha256, sha512: pin.sha512, size: pin.size, archiveMode: pin.archiveMode,
    });
    expect(() => assertRollupSupplyFile(a.store, supply, { ...pin, archiveMode: 0o600 })).toThrow();
    expect(() => assertRollupSupplyFile(a.store, supply, { ...pin, sha256: dependencyHash('different bytes') })).toThrow();
    f.setTime(supply.expiresAt);
    expect(() => assertRollupSupplyFile(a.store, supply, pin)).toThrowError(expect.objectContaining({ code: 'expired' }));
});

it('holds a replaced authenticated archive or inconsistent bound CAS byte stream', async () => {
    const supply = await prepareProposalDependencies(a.store, a.target, a.acceptance, a.execute);
    const archive = resolve(packageEvidenceDirectory(a.bundle, f.pkg.key), 'package.tgz');
    writeFixture(archive, 'different archive bytes');
    expect(() => assertRollupSupplyFile(a.store, supply, pin)).toThrowError(expect.objectContaining({ code: 'provenance' }));
    writeFixture(archive, f.payload);
    const cas = resolve(a.bundle, 'store', 'v11', 'files', pin.sha512.slice(0, 2), pin.sha512.slice(2));
    writeFixture(cas, 'different payload bytes');
    expect(() => assertRollupSupplyFile(a.store, supply, pin)).toThrowError(expect.objectContaining({ code: 'integrity' }));
});
