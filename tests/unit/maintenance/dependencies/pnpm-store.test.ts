import { createHash } from 'node:crypto';
import { rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { inspectPnpmStore } from '../../../../server/maintenance/dependencies/pnpm-store';
import { inspectPnpmTarball } from '../../../../server/maintenance/dependencies/pnpm-tarball';
import { supplyFixture, writeFixture } from './supply-fixture';
import { fixturePnpmIndex } from './support/fixture-pnpm-index';

let f: ReturnType<typeof supplyFixture>;
beforeEach(() => { f = supplyFixture(); });
afterEach(() => { rmSync(f.root, { recursive: true, force: true }); });

const inspect = () => inspectPnpmStore(resolve(f.bundle.root, 'store'), f.inputs.packages,
    new Map([[f.pkg.key, inspectPnpmTarball(f.payload)]]));
function replaceRecord(bytes: Uint8Array) {
    const db = new DatabaseSync(resolve(f.bundle.root, 'store/v11/index.db'));
    try { db.prepare('UPDATE package_index SET data=? WHERE key=?').run(bytes, `${f.integrity}\t${f.pkg.key}`); }
    finally { db.close(); }
}

it('binds the persisted stock encoded record, authenticated archive and actual compatible pnpm CAS files', () => {
    expect(inspect().indexRowsDigest).toBe(f.bundle.seal.indexRowsDigest);
    const misboundMode = { ...f.indexedFiles, 'index.js': { bytes: f.content, mode: 0o644 } };
    replaceRecord(fixturePnpmIndex(misboundMode));
    expect(inspect).toThrow(/index differs from the authenticated package archive/);
    replaceRecord(fixturePnpmIndex({ 'package.json': f.indexedFiles['package.json'] }));
    expect(inspect).toThrow(/index differs from the authenticated package archive/);
});

it('refuses prebuilt stock rows and extra or actually missing content', () => {
    replaceRecord(fixturePnpmIndex(f.indexedFiles, { prebuilt: true }));
    expect(inspect).toThrow(/unsupported or prebuilt state/);
    replaceRecord(fixturePnpmIndex(f.indexedFiles));
    const content = Buffer.from('extra inert fixture bytes'), digest = createHash('sha512').update(content).digest('hex');
    const extra = resolve(f.bundle.root, 'store/v11/files', digest.slice(0, 2), digest.slice(2));
    writeFixture(extra, content);
    expect(inspect).toThrow(/exact indexed digest/);
    rmSync(extra);
    const missing = createHash('sha512').update(f.content).digest('hex');
    rmSync(resolve(f.bundle.root, 'store/v11/files', missing.slice(0, 2), missing.slice(2) + '-exec'));
    expect(inspect).toThrowError(expect.objectContaining({ code: 'miss' }));
});
