import { readAdmitted, type AdmittedInput } from './admit-inputs';
import { pythonTestCases } from './build-receipt';
import type { AlpineSet } from './alpine-set';
import { cpioNewc, type CpioArchive, type CpioEntry } from './cpio-newc';
import { ALPINE_KEY, ALPINE_PACKAGES, CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_SIGNER, SIGSTORE_INPUTS } from './image-inputs';
import { dearmorPublicKey } from './openpgp-armor';
import { sha256 } from './package-files';
import type { ReaderLayout } from './reader-layout';

/**
 * The builder guest's data pack (#803): a sector-aligned newc archive on its read-only root disk.
 * It holds `recipe.json`, every admitted input as `inputs/<sha256>`, and the repository files and
 * derived bytes as `blobs/<sha256>`. The recipe names each object by digest and length, so the
 * builder checks every byte it uses.
 */

export const SQUASHFS_OPTIONS = Object.freeze(['-noappend', '-no-xattrs', '-all-root', '-repro-time', '0', '-processors', '1', '-comp', 'zstd', '-b', '131072', '-no-progress']);
export const CLAUDE_PRIMARY_FINGERPRINT = '31DDDE24DDFAB679F42D7BD2BAA929FF1A7ECACE';

export interface RecipeInput {
    readonly admitted: ReadonlyMap<string, AdmittedInput>;
    readonly alpine: AlpineSet;
    readonly layout: ReaderLayout;
    /** The guest-side Python tests and the modules they import. */
    readonly tests: readonly { readonly name: string; readonly bytes: Uint8Array }[];
    /** The host clock, in whole seconds, measured when the recipe is made. */
    readonly hostTime: number;
}

export interface BuilderDataPack { readonly recipe: Buffer; readonly recipeSha256: string; readonly archive: CpioArchive }

const object = (input: { sha256: string; length: number }) => ({ sha256: input.sha256, length: input.length });

/** A legacy cosign bundle's Rekor integration time and log ID, as the recipe needs them. */
function rekorEntry(bundle: Buffer): { integratedTime: number; logId: string } {
    const payload = JSON.parse(bundle.toString('utf8'))?.rekorBundle?.Payload;
    if (!Number.isSafeInteger(payload?.integratedTime) || typeof payload?.logID !== 'string' || !/^[0-9a-f]{64}$/.test(payload.logID))
        throw new Error('a Codex bundle has no Rekor integration time and log ID');
    return { integratedTime: payload.integratedTime, logId: Buffer.from(payload.logID, 'hex').toString('base64') };
}

export function builderDataPack(input: RecipeInput): BuilderDataPack {
    const { admitted, layout } = input;
    const take = (role: string) => {
        const item = admitted.get(role);
        if (!item) throw new Error(`input ${role} was not admitted`);
        return { item: item.input, bytes: readAdmitted(item.path, item.input) };
    };
    const inputs = new Map<string, Uint8Array>();
    const blobs = new Map<string, Uint8Array>(layout.blobs);
    const keep = (role: string) => { const { item, bytes } = take(role); inputs.set(item.sha256, bytes); return item; };

    const key = keep('alpine-key');
    for (const item of ALPINE_PACKAGES) keep(item.role);
    const claude = Object.fromEntries(CLAUDE_INPUTS.map(item => [item.role, keep(item.role)]));
    const keyring = dearmorPublicKey(take('claude-key').bytes.toString('ascii'));
    inputs.set(sha256(keyring), keyring);

    const sigstore = SIGSTORE_INPUTS.map(item => keep(item.role));
    const bundles = Object.values(CODEX_EXECUTABLES).map(executable => {
        const archive = keep(executable.archive), bundle = keep(executable.bundle);
        return { member: executable.member, archive: object(archive), bundle: object(bundle), executable: object(executable), rekor: rekorEntry(Buffer.from(inputs.get(bundle.sha256)!)) };
    });
    const logIds = new Set(bundles.map(bundle => bundle.rekor.logId));
    if (logIds.size !== 1) throw new Error('the Codex bundles name different Rekor logs');

    for (const test of input.tests) blobs.set(sha256(test.bytes), test.bytes);
    const recipe = {
        version: 1,
        hostTime: input.hostTime,
        alpineKey: { name: ALPINE_KEY.name, ...object(key) },
        packages: ALPINE_PACKAGES.map(item => ({ name: item.name, version: item.version, ...object(item) })),
        claude: {
            keyring: { sha256: sha256(keyring), length: keyring.length }, manifest: object(claude['claude-manifest']), signature: object(claude['claude-manifest-signature']),
            primaryFingerprint: CLAUDE_PRIMARY_FINGERPRINT, platform: 'linux-arm64-musl', version: '2.1.328', binary: object(claude['claude-binary']),
        },
        sigstore: {
            bootstrap: object(sigstore[0]),
            mirror: sigstore.map(item => ({ path: new URL(item.url).pathname.slice(1), ...object(item) })),
            trustedRoot: object(sigstore.find(item => item.role === 'sigstore-trusted-root')!),
            integratedTimes: bundles.map(bundle => bundle.rekor.integratedTime), rekorLogId: [...logIds][0],
            identity: CODEX_SIGNER.identity, issuer: CODEX_SIGNER.issuer,
            bundles: bundles.map(({ rekor: _rekor, ...bundle }) => bundle),
        },
        pythonCases: pythonTestCases(input.tests),
        tests: input.tests.map(test => ({ name: test.name, sha256: sha256(test.bytes), length: test.bytes.byteLength })),
        kernel: { source: { kind: 'package', package: 'linux-virt', member: 'boot/vmlinuz-virt' } },
        initrd: { entries: layout.initrd },
        tree: layout.tree,
        squashfs: { options: SQUASHFS_OPTIONS },
    };
    const recipeBytes = Buffer.from(`${JSON.stringify(recipe)}\n`, 'utf8');
    const entries: CpioEntry[] = [
        { type: 'directory', path: 'inputs', mode: 0o755 }, { type: 'directory', path: 'blobs', mode: 0o755 },
        { type: 'file', path: 'recipe.json', mode: 0o644, bytes: recipeBytes },
        ...[...inputs].map(([digest, bytes]): CpioEntry => ({ type: 'file', path: `inputs/${digest}`, mode: 0o644, bytes })),
        ...[...blobs].map(([digest, bytes]): CpioEntry => ({ type: 'file', path: `blobs/${digest}`, mode: 0o644, bytes })),
    ];
    return Object.freeze({ recipe: recipeBytes, recipeSha256: sha256(recipeBytes), archive: cpioNewc(entries, { alignTo: 512 }) });
}
