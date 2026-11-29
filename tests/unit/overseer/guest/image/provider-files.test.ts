import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { BWRAP_PATH, PINNED_DIRECTORIES, PINNED_PATHS, PROVIDER_PATHS, pinnedPlacements, placeProviders, type ProviderBinaries } from '../../../../../server/overseer/guest/image/provider-files';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const binaries: ProviderBinaries = {
    claude: { bytes: Buffer.from('claude-pinned'), source: { kind: 'input', role: 'claude-binary' } },
    codex: { bytes: Buffer.from('codex-pinned'), source: { kind: 'executable', member: 'codex-aarch64-unknown-linux-musl' } },
    bwrap: { bytes: Buffer.from('bwrap'), source: { kind: 'executable', member: 'bwrap-aarch64-unknown-linux-musl' } },
};
const stubs = { claude: Buffer.from('claude-stub'), codex: Buffer.from('codex-stub') };
const paths = (placement: ReturnType<typeof placeProviders>) => placement.files.map(item => item.path).sort();

test('production installs the pinned binaries at the provider paths and adds no folder', () => {
    const placement = placeProviders({ kind: 'production' }, binaries);
    expect(paths(placement)).toEqual([BWRAP_PATH, PROVIDER_PATHS.claude, PROVIDER_PATHS.codex].sort());
    expect(placement.files.find(item => item.path === PROVIDER_PATHS.claude)).toMatchObject({ bytes: binaries.claude.bytes, source: binaries.claude.source, mode: 0o755 });
    expect(placement.directories).toEqual([]);
});

test('evidence installs only the stubs, as content-addressed blobs', () => {
    const placement = placeProviders({ kind: 'evidence', ...stubs }, binaries);
    expect(paths(placement)).toEqual([BWRAP_PATH, PROVIDER_PATHS.claude, PROVIDER_PATHS.codex].sort());
    expect(placement.files.find(item => item.path === PROVIDER_PATHS.codex)).toMatchObject({ bytes: stubs.codex, source: { kind: 'blob', sha256: sha(stubs.codex) } });
    expect(placement.directories).toEqual([]);
});

test('battery installs the stubs and, beside them, the pinned binaries in their own folders', () => {
    const placement = placeProviders({ kind: 'battery', ...stubs }, binaries);
    expect(paths(placement)).toEqual([BWRAP_PATH, PINNED_PATHS.claude, PINNED_PATHS.codex, PROVIDER_PATHS.claude, PROVIDER_PATHS.codex].sort());
    expect(placement.directories).toEqual([...PINNED_DIRECTORIES]);
    expect(placement.files.find(item => item.path === PROVIDER_PATHS.claude)?.source).toEqual({ kind: 'blob', sha256: sha(stubs.claude) });
    expect(pinnedPlacements(placement)).toEqual([
        { path: PINNED_PATHS.claude, mode: 0o755, length: 13, sha256: sha(binaries.claude.bytes), source: binaries.claude.source },
        { path: BWRAP_PATH, mode: 0o755, length: 5, sha256: sha(binaries.bwrap.bytes), source: binaries.bwrap.source },
        { path: PINNED_PATHS.codex, mode: 0o755, length: 12, sha256: sha(binaries.codex.bytes), source: binaries.codex.source },
    ]);
});
