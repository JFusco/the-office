import { admitInputs, readAdmitted } from './admit-inputs';
import { archiveExecutable } from './codex-archive';
import { CODEX_EXECUTABLES } from './image-inputs';
import { sha256 } from './package-files';
import type { PlacedFile } from './reader-layout';

/**
 * Where each image variant puts the provider executables (#803, #808):
 * - `production`: the admitted Claude binary and the verified Codex member at the provider paths;
 * - `evidence`: the reviewed stubs at the provider paths;
 * - `battery`: the reviewed battery stubs at the provider paths, and the same admitted Claude
 *   binary and verified Codex member beside them under `pinned/`, for in-guest digests and the
 *   confirmed local-only probes.
 * Every variant installs the verified bwrap helper at `opt/codex/codex-resources/bwrap`.
 */

export type ImageVariant =
    | { readonly kind: 'production' }
    | { readonly kind: 'evidence' | 'battery'; readonly claude: Uint8Array; readonly codex: Uint8Array };

export const PROVIDER_PATHS = Object.freeze({ claude: 'opt/claude/claude', codex: 'opt/codex/codex' });
export const PINNED_PATHS = Object.freeze({ claude: 'opt/claude/pinned/claude', codex: 'opt/codex/pinned/codex' });
export const BWRAP_PATH = 'opt/codex/codex-resources/bwrap';
export const PINNED_DIRECTORIES = Object.freeze(['opt/claude/pinned', 'opt/codex/pinned']);

export interface ProviderPlacement {
    readonly files: readonly PlacedFile[];
    /** Directories only this variant adds, each at mode 0755. */
    readonly directories: readonly string[];
}

type Admitted = ReturnType<typeof admitInputs>;
interface Binary { readonly bytes: Uint8Array; readonly source: PlacedFile['source'] }
export interface ProviderBinaries { readonly claude: Binary; readonly codex: Binary; readonly bwrap: Binary }

/** The admitted Claude binary and the verified Codex and bwrap archive members. */
export function admittedBinaries(admitted: Admitted): ProviderBinaries {
    const member = (name: 'codex' | 'bwrap') => {
        const archive = admitted.get(CODEX_EXECUTABLES[name].archive)!;
        const executable = archiveExecutable(readAdmitted(archive.path, archive.input), CODEX_EXECUTABLES[name].member);
        if (executable.sha256 !== CODEX_EXECUTABLES[name].sha256) throw new Error(`the ${name === 'codex' ? 'Codex' : 'bwrap'} executable is not the recorded one`);
        return { bytes: executable.bytes, source: { kind: 'executable', member: executable.member } as const };
    };
    const claude = admitted.get('claude-binary')!;
    return { claude: { bytes: readAdmitted(claude.path, claude.input), source: { kind: 'input', role: 'claude-binary' } }, codex: member('codex'), bwrap: member('bwrap') };
}

/** Place the binaries for a variant. Pure: the caller supplies verified bytes and their sources. */
export function placeProviders(variant: ImageVariant, binaries: ProviderBinaries): ProviderPlacement {
    const files: PlacedFile[] = [{ path: BWRAP_PATH, mode: 0o755, ...binaries.bwrap }];
    if (variant.kind === 'production') {
        files.push({ path: PROVIDER_PATHS.claude, mode: 0o755, ...binaries.claude }, { path: PROVIDER_PATHS.codex, mode: 0o755, ...binaries.codex });
        return { files, directories: [] };
    }
    files.push(
        { path: PROVIDER_PATHS.claude, mode: 0o755, bytes: variant.claude, source: { kind: 'blob', sha256: sha256(variant.claude) } },
        { path: PROVIDER_PATHS.codex, mode: 0o755, bytes: variant.codex, source: { kind: 'blob', sha256: sha256(variant.codex) } },
    );
    if (variant.kind === 'evidence') return { files, directories: [] };
    files.push({ path: PINNED_PATHS.claude, mode: 0o755, ...binaries.claude }, { path: PINNED_PATHS.codex, mode: 0o755, ...binaries.codex });
    return { files, directories: [...PINNED_DIRECTORIES] };
}

export const providerFiles = (variant: ImageVariant, admitted: Admitted) => placeProviders(variant, admittedBinaries(admitted));

/** The battery variant's pinned placements, as the build report records them. */
export function pinnedPlacements(placement: ProviderPlacement) {
    return placement.files.filter(item => item.path === PINNED_PATHS.claude || item.path === PINNED_PATHS.codex || item.path === BWRAP_PATH)
        .map(item => ({ path: item.path, mode: item.mode, length: item.bytes.byteLength, sha256: sha256(item.bytes), source: item.source }))
        .sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
}
