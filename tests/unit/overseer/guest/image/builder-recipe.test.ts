import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import type { AdmittedInput } from '../../../../../server/overseer/guest/image/admit-inputs';
import { builderDataPack, CLAUDE_PRIMARY_FINGERPRINT, SQUASHFS_OPTIONS } from '../../../../../server/overseer/guest/image/builder-recipe';
import { ALPINE_PACKAGES, CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_INPUTS, SIGSTORE_INPUTS, type ImageInput } from '../../../../../server/overseer/guest/image/image-inputs';
import type { ReaderLayout } from '../../../../../server/overseer/guest/image/reader-layout';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const folders: string[] = [];
afterEach(() => { for (const folder of folders.splice(0)) rmSync(folder, { recursive: true, force: true }); });

const KEY = '-----BEGIN PGP PUBLIC KEY BLOCK-----\n\nmQENBA==\n-----END PGP PUBLIC KEY BLOCK-----\n';
const bundle = (seconds: number, logId = 'c0d23d6ad406973f9559f3ba2d1ca01f84147d8ffc5b8445c224f98b9591801d') =>
    JSON.stringify({ base64Signature: 'sig', cert: 'cert', rekorBundle: { SignedEntryTimestamp: 'set', Payload: { body: 'b', integratedTime: seconds, logIndex: 1, logID: logId } } });

/** Synthetic bytes for every recorded role, admitted from a temporary folder under the real roles. */
function admitted(overrides: Record<string, string> = {}): Map<string, AdmittedInput> {
    const dir = mkdtempSync(join(tmpdir(), 'builder-recipe-'));
    folders.push(dir);
    const roles = ['alpine-key', ...ALPINE_PACKAGES.map(item => item.role), ...CLAUDE_INPUTS.map(item => item.role), ...CODEX_INPUTS.map(item => item.role), ...SIGSTORE_INPUTS.map(item => item.role)];
    const map = new Map<string, AdmittedInput>();
    for (const role of roles) {
        const text = overrides[role] ?? (role === 'claude-key' ? KEY : role === 'codex-bundle' ? bundle(1_794_265_111) : role === 'bwrap-bundle' ? bundle(1_794_265_115) : `synthetic ${role}`);
        const bytes = Buffer.from(text);
        const original = [...ALPINE_PACKAGES, ...CLAUDE_INPUTS, ...CODEX_INPUTS, ...SIGSTORE_INPUTS].find(item => item.role === role);
        const input: ImageInput = { ...(original ?? { role, url: `https://dl-cdn.alpinelinux.org/${role}`, revision: 'r', arch: 'aarch64', verification: 'two-channel-agreement', trust: 't' }), role, length: bytes.length, sha256: sha(bytes) } as ImageInput;
        writeFileSync(join(dir, input.sha256), bytes);
        map.set(role, { input, path: join(dir, input.sha256) });
    }
    return map;
}

const layout: ReaderLayout = {
    initrd: [{ type: 'directory', path: 'bin', mode: 0o755 }], tree: [{ type: 'directory', path: 'usr', mode: 0o755 }],
    blobs: new Map([[sha(Buffer.from('init')), Buffer.from('init')]]), expectedInitrd: { bytes: new Uint8Array(), sha256: '0'.repeat(64), entries: 0 },
};

function members(bytes: Uint8Array): Map<string, Buffer> {
    const data = Buffer.from(bytes), found = new Map<string, Buffer>();
    let cursor = 0;
    for (;;) {
        const fields = Array.from({ length: 13 }, (_, index) => Number.parseInt(data.subarray(cursor + 6 + 8 * index, cursor + 14 + 8 * index).toString('ascii'), 16));
        const name = data.subarray(cursor + 110, cursor + 110 + fields[11] - 1).toString('utf8');
        let body = cursor + 110 + fields[11];
        body += (4 - (body % 4)) % 4;
        if (name === 'TRAILER!!!') return found;
        found.set(name, data.subarray(body, body + fields[6]));
        cursor = body + fields[6] + ((4 - ((body + fields[6]) % 4)) % 4);
    }
}

test('the data pack holds the recipe, every input by digest and every blob, aligned to sectors', () => {
    const map = admitted();
    const tests = [{ name: 'test_reader_init.py', bytes: Buffer.from('# test') }];
    const pack = builderDataPack({ admitted: map, alpine: { key: { name: 'k', pem: '', sha512: '' }, packages: new Map() }, layout, tests, hostTime: 1_795_947_000 });
    expect(pack.archive.bytes.length % 512).toBe(0);
    expect(pack.recipeSha256).toBe(sha(pack.recipe));
    const found = members(pack.archive.bytes);
    expect(found.get('recipe.json')!.equals(pack.recipe)).toBe(true);
    for (const [role, item] of map) expect(found.get(`inputs/${item.input.sha256}`)?.length, role).toBe(item.input.length);
    expect(found.has(`blobs/${sha(Buffer.from('init'))}`) && found.has(`blobs/${sha(Buffer.from('# test'))}`)).toBe(true);

    const recipe = JSON.parse(pack.recipe.toString('utf8'));
    expect(recipe).toMatchObject({ version: 1, hostTime: 1_795_947_000, squashfs: { options: [...SQUASHFS_OPTIONS] }, tree: layout.tree, initrd: { entries: layout.initrd } });
    expect(recipe.kernel).toEqual({ source: { kind: 'package', package: 'linux-virt', member: 'boot/vmlinuz-virt' } });
    expect(recipe.packages).toHaveLength(ALPINE_PACKAGES.length);
    expect(recipe.claude).toMatchObject({ primaryFingerprint: CLAUDE_PRIMARY_FINGERPRINT, platform: 'linux-arm64-musl', version: '2.1.328', keyring: { length: 4 } });
    const keyring = Buffer.from('mQENBA==', 'base64');
    expect(found.get(`inputs/${sha(keyring)}`)!.equals(keyring)).toBe(true);
    expect(recipe.sigstore.bootstrap.sha256).toBe(map.get('sigstore-root-13')!.input.sha256);
    expect(recipe.sigstore.mirror.map((item: { path: string }) => item.path)).toContain('13.root.json');
    expect(recipe.sigstore.mirror.find((item: { path: string }) => item.path.startsWith('targets/'))).toBeTruthy();
    expect(recipe.sigstore).toMatchObject({ integratedTimes: [1_794_265_111, 1_794_265_115], rekorLogId: Buffer.from('c0d23d6ad406973f9559f3ba2d1ca01f84147d8ffc5b8445c224f98b9591801d', 'hex').toString('base64') });
    expect(recipe.sigstore.bundles.map((item: { member: string }) => item.member)).toEqual([CODEX_EXECUTABLES.codex.member, CODEX_EXECUTABLES.bwrap.member]);
    expect(recipe.sigstore.bundles[0].executable).toEqual({ sha256: CODEX_EXECUTABLES.codex.sha256, length: CODEX_EXECUTABLES.codex.length });
    expect(recipe.tests).toEqual([{ name: 'test_reader_init.py', sha256: sha(Buffer.from('# test')), length: 6 }]);
});

test('bundles without a Rekor entry, or naming different logs, are refused before any boot', () => {
    const base = { alpine: { key: { name: 'k', pem: '', sha512: '' }, packages: new Map() }, layout, tests: [], hostTime: 1 };
    expect(() => builderDataPack({ ...base, admitted: admitted({ 'codex-bundle': '{}' }) })).toThrow(/no Rekor integration time/);
    expect(() => builderDataPack({ ...base, admitted: admitted({ 'bwrap-bundle': bundle(1, 'ab'.repeat(32)) }) })).toThrow(/different Rekor logs/);
    const missing = admitted();
    missing.delete('claude-binary');
    expect(() => builderDataPack({ ...base, admitted: missing })).toThrow(/input claude-binary was not admitted/);
});
