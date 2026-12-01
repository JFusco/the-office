import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { Store } from '../../../../server/store/store';
import { readDependencyRequest } from '../../../../server/maintenance/dependencies/acquisition-journal';
import { DependencySupplyWait, dependencyHash } from '../../../../server/maintenance/dependencies/dependency-policy';
import type { BoundedRegistryTransport } from '../../../../server/maintenance/dependencies/dependency-supply';
import { acquireRequestedDependencies, assertEditorSupplyAvailable, prepareProposalDependencies } from '../../../../server/maintenance/dependencies/proposal-supply';
import { authorityFixture, supplyFixture, writeFixture } from './supply-fixture';

let f: ReturnType<typeof supplyFixture>, a: ReturnType<typeof authorityFixture>;
let office: Store | undefined;
beforeEach(() => { f = supplyFixture(); a = authorityFixture(f); });
afterEach(() => { office?.close(); office = undefined; rmSync(f.root, { recursive: true, force: true }); });
const reopen = () => {
    office?.close();
    return office = new Store(resolve(f.root, 'office.sqlite'), a.store.project, a.store.dataRoot, a.store.clock);
};

async function request(store: Store, target = a.target, code = 'miss') {
    try { await prepareProposalDependencies(store, target, a.acceptance, a.execute); }
    catch (error) {
        if (!(error instanceof DependencySupplyWait) || !error.requestId || error.code !== code) throw error;
        return error.requestId;
    }
    throw new Error('A synthetic supply request was expected');
}
function approve(id: string, generation: string) {
    const body = JSON.stringify({ version: 1, requestId: id, nonce: dependencyHash(generation), supplyAuthority: f.policy.supplyAuthority,
        issuedAt: f.authority.now().toISOString(), expiresAt: f.policy.expiresAt });
    writeFixture(resolve(f.authorityRoot, 'acquisition-approvals', `${id}.json`), body);
    return dependencyHash(body);
}
function capture() {
    return vi.fn<BoundedRegistryTransport['get']>()
        .mockResolvedValueOnce({ receipt: f.proofs.packageMetadata, bytes: f.metadata })
        .mockResolvedValueOnce({ receipt: f.proofs.tarball, bytes: f.payload });
}

it('persists the exact cold request and verified captures across a Store restart without performing duplicate acquisition', async () => {
    const first = reopen(), id = await request(first);
    const second = reopen();
    expect(await request(second)).toBe(id);
    const saved = readDependencyRequest(f.authorityRoot, id);
    expect(saved.binding).toMatchObject({ base: a.target.base, head: a.target.head, tree: a.target.tree, inputsDigest: f.inputs.digest });
    expect(Buffer.from(saved.files['pnpm-lock.yaml']).toString()).toEqual(f.files['pnpm-lock.yaml']);
    const get = capture();
    await expect(acquireRequestedDependencies(second, a.acceptance, id, dependencyHash('no grant'), { get }, async () => f.trust)).rejects.toThrow();
    expect(get).not.toHaveBeenCalled();
    const grant = approve(id, 'first explicitly approved attempt');
    const result = await acquireRequestedDependencies(second, a.acceptance, id, grant, { get }, async () => f.trust);
    const recovered = await acquireRequestedDependencies(reopen(), a.acceptance, id, grant, { get }, async () => f.trust);
    expect(recovered.acquisitionId).toBe(result.acquisitionId);
    expect(recovered.packages[0].evidence).toEqual(result.packages[0].evidence);
    expect(Buffer.from(recovered.packages[0].payload)).toEqual(f.payload);
    expect(get).toHaveBeenCalledTimes(2);
});

it('holds an unknown dispatch across restart and fresh approval, including an equivalent input at another target', async () => {
    const first = reopen(), id = await request(first), grant = approve(id, 'original');
    const get = vi.fn<BoundedRegistryTransport['get']>().mockRejectedValue(new Error('synthetic transport did not report an outcome'));
    await expect(acquireRequestedDependencies(first, a.acceptance, id, grant, { get }, async () => f.trust)).rejects.toThrow();
    const second = reopen();
    await expect(acquireRequestedDependencies(second, a.acceptance, id, grant, { get }, async () => f.trust)).rejects.toMatchObject({ code: 'acquisition' });
    const replacement = approve(id, 'explicit new grant does not erase an unknown dispatch');
    await expect(acquireRequestedDependencies(second, a.acceptance, id, replacement, { get }, async () => f.trust)).rejects.toMatchObject({ code: 'acquisition' });
    const other = await request(second, { ...a.target, head: 'c'.repeat(40) });
    expect(other).not.toBe(id);
    await expect(acquireRequestedDependencies(second, a.acceptance, other, approve(other, 'another exact target'), { get }, async () => f.trust))
        .rejects.toMatchObject({ code: 'acquisition' });
    expect(get).toHaveBeenCalledTimes(1);
});

it('durably requests replacement of expired supply and observes withdrawal between metadata and package fetch', async () => {
    const first = reopen();
    a.selectBundle();
    f.setTime('2030-01-03T10:02:00.000Z');
    const id = await request(first, a.target, 'expired');
    expect(readDependencyRequest(f.authorityRoot, id).cause).toBe('expired');
    const grant = approve(id, 'expire and withdraw before further request');
    const get = vi.fn<BoundedRegistryTransport['get']>().mockImplementation(async () => {
        rmSync(resolve(f.authorityRoot, 'acquisition-approvals', `${id}.json`));
        return { receipt: f.proofs.packageMetadata, bytes: f.metadata };
    });
    await expect(acquireRequestedDependencies(first, a.acceptance, id, grant, { get }, async () => f.trust)).rejects.toThrow();
    expect(get).toHaveBeenCalledTimes(1);
    const second = reopen();
    const retry = approve(id, 'replacement grant');
    await expect(acquireRequestedDependencies(second, a.acceptance, id, retry, { get }, async () => f.trust)).rejects.toMatchObject({ code: 'acquisition' });
    expect(get).toHaveBeenCalledTimes(1);
});


it('reads the exact original pre-editor request and selected signed base bundle after reopening, without materialization', async () => {
    const id = await request(reopen());
    const store = reopen();
    expect(() => assertEditorSupplyAvailable(store, a.acceptance, a.head, id)).toThrow();
    a.selectBundle();
    expect(() => assertEditorSupplyAvailable(store, a.acceptance, a.head, id)).not.toThrow();
    expect(() => assertEditorSupplyAvailable(store, a.acceptance, 'd'.repeat(40), id)).toThrow(/admitted base/);
    expect(() => assertEditorSupplyAvailable(store, dependencyHash('replacement-policy'), a.head, id)).toThrow();
    f.setTime('2030-01-03T10:02:00.000Z');
    expect(() => assertEditorSupplyAvailable(store, a.acceptance, a.head, id)).toThrow();
});
