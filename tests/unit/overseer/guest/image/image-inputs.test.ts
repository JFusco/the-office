import { expect, test } from 'vitest';
import {
    ALPINE_INDEXES, ALPINE_KEY, ALPINE_PACKAGES, CLAUDE_INPUTS, CODEX_EXECUTABLES, CODEX_INPUTS, IMAGE_INPUTS, SIGSTORE_INPUTS, checkImageInputs, type ImageInput,
} from '../../../../../server/overseer/guest/image/image-inputs';

const CANDIDATES: Record<string, [string, string]> = {
    'linux-virt': ['main', '6.18.65-r0'], 'busybox-static': ['main', '1.37.0-r31'], musl: ['main', '1.2.6-r3'], 'apk-tools-static': ['main', '3.0.9-r0'],
    'squashfs-tools': ['main', '4.7.5-r0'], e2fsprogs: ['main', '1.47.4-r0'], gpgv: ['main', '2.4.9-r1'], setpriv: ['main', '2.42.3-r1'],
    python3: ['main', '3.14.10-r2'], cosign: ['community', '3.0.6-r3'],
};

test('the recorded inputs are well formed, unique and on approved HTTPS hosts', () => {
    expect(() => checkImageInputs(IMAGE_INPUTS)).not.toThrow();
    expect(IMAGE_INPUTS).toHaveLength(1 + 2 + 39 + 4 + 4 + 8);
    expect(Object.isFrozen(IMAGE_INPUTS) && Object.isFrozen(ALPINE_KEY.input)).toBe(true);
});

test('every reviewed candidate is present at its agreed version, with its signed closure', () => {
    for (const [name, [repo, version]] of Object.entries(CANDIDATES))
        expect(ALPINE_PACKAGES.find(item => item.name === name), name).toMatchObject({ repo, version, arch: 'aarch64' });
    expect(new Set(ALPINE_PACKAGES.map(item => item.name)).size).toBe(ALPINE_PACKAGES.length);
    expect(ALPINE_PACKAGES.filter(item => item.pkginfoArch === 'noarch').map(item => item.name)).toEqual(['ncurses-terminfo-base']);
    expect(ALPINE_PACKAGES.map(item => item.name)).not.toContain('mkinitfs');
    for (const item of ALPINE_PACKAGES) {
        expect(item.checksum, item.name).toMatch(/^Q1[A-Za-z0-9+/]{27}=$/);
        expect(item.datahash, item.name).toMatch(/^[0-9a-f]{64}$/);
        expect(item.url, item.name).toBe(`https://dl-cdn.alpinelinux.org/alpine/v3.24/${item.repo}/aarch64/${item.name}-${item.version}.apk`);
        expect(item.trust).toBe(`alpine-index-${item.repo}`);
    }
    expect(ALPINE_INDEXES.map(item => item.trust)).toEqual(['alpine-key', 'alpine-key']);
    expect(ALPINE_KEY.input.url).toContain(ALPINE_KEY.aportsCommit);
    expect(ALPINE_KEY.mirror).toContain(ALPINE_KEY.aportsCommit);
});

test('the provider pins are the reviewed ones', () => {
    const byRole = (list: readonly ImageInput[], role: string) => list.find(item => item.role === role)!;
    expect(byRole(CLAUDE_INPUTS, 'claude-binary')).toMatchObject({
        url: 'https://downloads.claude.ai/claude-code-releases/2.1.328/linux-arm64-musl/claude', arch: 'linux-arm64-musl',
        length: 356_938_696, sha256: 'b393a5a8d69ec68e78ef54ca908f282f89236a2364b529898b666755677b0dcf', verification: 'manifest-entry',
    });
    expect(byRole(CLAUDE_INPUTS, 'claude-key').trust).toContain('31DDDE24DDFAB679F42D7BD2BAA929FF1A7ECACE');
    expect(Object.fromEntries(CODEX_INPUTS.map(item => [item.role, item.sha256]))).toEqual({
        'codex-archive': '0c942fad08d16fbaa066127688155d5f53e9a56abb405e45d6c297434880fb0e',
        'codex-bundle': 'f329883fef3a9687fe04fd205f972c66096c04d7bd87d49578e9e496f81d52a6',
        'bwrap-archive': '32f534425d4ee89f3f344a094a1725aea9ebeb71df12da20e4635a3c7984d201',
        'bwrap-bundle': '0992dff4d7da2a8973630661c3fd97041082f9fd5e4ea6a5c49ff724740304b8',
    });
    // The bootstrap is cosign's embedded root 13; the excluded c9bda74a target never appears.
    expect(SIGSTORE_INPUTS[0]).toMatchObject({ role: 'sigstore-root-13', sha256: '39277f1fbd482f84d924b6cb77748f62ab0f031b3b5b9b29e681dae056c32250', verification: 'two-channel-agreement' });
    expect(SIGSTORE_INPUTS.map(item => item.url)).not.toContain('https://raw.githubusercontent.com/sigstore/root-signing/c9bda74ad2221f938f7d2e0295ca3aad2da710a8/targets/trusted_root.json');
    expect(SIGSTORE_INPUTS.find(item => item.role === 'sigstore-trusted-root')!.url).toContain(SIGSTORE_INPUTS.find(item => item.role === 'sigstore-trusted-root')!.sha256);
    expect(CODEX_EXECUTABLES.codex.length).toBe(282_071_560);
});

test('a repeated role or URL, another host, a query, or a malformed length or digest is refused', () => {
    const base = ALPINE_INDEXES[0];
    const check = (inputs: ImageInput[]) => () => checkImageInputs(inputs);
    expect(check([base, base])).toThrow(/is listed twice/);
    expect(check([base, { ...base, role: 'other' }])).toThrow(/repeats another input's URL/);
    for (const url of ['http://dl-cdn.alpinelinux.org/x', 'https://example.com/x', 'https://dl-cdn.alpinelinux.org/x?token=1', 'https://dl-cdn.alpinelinux.org/x#a', 'not a url'])
        expect(check([{ ...base, url }]), url).toThrow(/URL/);
    for (const length of [0, -1, 1.5, Number.NaN]) expect(check([{ ...base, length }])).toThrow(/positive length/);
    expect(check([{ ...base, sha256: 'A'.repeat(64) }])).toThrow(/SHA-256/);
    expect(check([{ ...base, revision: '' }])).toThrow(/revision/);
});
