// The host-only image-clean scan of the battery image (#808). It lays the image out again from the
// same admitted inputs, bound sources, recipes and stubs the build used, requires that layout's
// initramfs to equal the published `initrd.cpio` byte for byte, then resolves every inventoried
// file's bytes from its recorded source and scans them with `scanImage()`. `root.squashfs` itself
// cannot be unpacked on this host, so the tree is the reviewed inventory the builder checked file
// by file; the published kernel and initramfs are scanned as published.
import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { homedir, hostname, userInfo } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { CREDENTIAL_STORES, GENERIC_HOST_PATHS, scanImage, type ScanItem } from '../../../../server/overseer/guest/battery/image-scan';
import { redactEvidence } from '../../../../server/incidents/redact-evidence';
import { admitInputs, readAdmitted } from '../../../../server/overseer/guest/image/admit-inputs';
import { alpineSet } from '../../../../server/overseer/guest/image/alpine-set';
import { IMAGE_INPUTS } from '../../../../server/overseer/guest/image/image-inputs';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';
import { admittedBinaries, placeProviders } from '../../../../server/overseer/guest/image/provider-files';
import { readerLayout, type InventoryEntry } from '../../../../server/overseer/guest/image/reader-layout';
import { repositoryFiles } from '../../../../server/overseer/guest/image/repository-files';
import { batteryRecipes, batteryTreeDigest, reviewedBatteryTree } from './battery-admission';
import { batteryStub } from './battery-probe';
import { READER_COMMAND_LINE } from './battery-boots';
import type { PublishedBoot } from './published-boot';

/** This host's own paths and names. Short names are left out, since they would match ordinary text. */
export function hostMarkers(repository: string, extra: readonly string[]): string[] {
    const common = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { cwd: repository, encoding: 'utf8' }).trim();
    const names = [hostname(), userInfo().username].filter(name => name.length >= 6);
    return [...new Set([realpathSync(repository), dirname(common), homedir(), ...extra.map(path => realpathSync(path)), ...names])];
}

export function scanBatteryImage(input: { inputs: string; repository: string; published: PublishedBoot; work: string }) {
    const admitted = admitInputs(input.inputs, IMAGE_INPUTS);
    const alpine = alpineSet(admitted);
    const repository = repositoryFiles(input.repository);
    const binaries = admittedBinaries(admitted);
    const placement = placeProviders({ kind: 'battery', claude: batteryStub('claude'), codex: batteryStub('codex') }, binaries);
    const layout = readerLayout(alpine.packages, {
        init: repository.readerEarlyInit, readerInit: repository.readerInit, readerResult: repository.readerResult,
        recipes: batteryRecipes(), providers: placement.files, providerDirectories: placement.directories,
    });
    const publishedTree = reviewedBatteryTree(input.published.report);
    const treeSha256 = batteryTreeDigest(layout.tree);
    if (!publishedTree || batteryTreeDigest(publishedTree) !== treeSha256)
        throw new Error('the scanned root inventory is not the battery build recipe tree');
    const initrd = readFileSync(input.published.boot.initrd);
    if (sha256(initrd) !== input.published.artifacts['initrd.cpio'].sha256 || layout.expectedInitrd.sha256 !== input.published.artifacts['initrd.cpio'].sha256)
        throw new Error('the scanned layout is not the published initramfs');
    const memberOf = (binary: { readonly source: unknown }) => (binary.source as { member: string }).member;
    const executables = new Map<string, Uint8Array>([[memberOf(binaries.codex), binaries.codex.bytes], [memberOf(binaries.bwrap), binaries.bwrap.bytes]]);
    const bytesOf = (entry: Extract<InventoryEntry, { type: 'file' }>): Uint8Array | undefined => {
        const source = entry.source;
        if (source.kind === 'blob') return layout.blobs.get(source.sha256);
        if (source.kind === 'package' || source.kind === 'module') {
            const data = alpine.packages.get(source.package)?.entries.find(item => item.path === source.member)?.data;
            return data && source.kind === 'module' ? gunzipSync(data, { maxOutputLength: 16_777_216 }) : data;
        }
        if (source.kind === 'input') { const item = admitted.get(source.role); return item ? readAdmitted(item.path, item.input) : undefined; }
        return executables.get(source.member);
    };
    const items: ScanItem[] = [];
    for (const [where, entries] of [['initrd', layout.initrd], ['root', layout.tree]] as const) for (const entry of entries) {
        const path = `${where}:${entry.path}`;
        if (entry.type === 'directory') items.push({ type: 'directory', path });
        else if (entry.type === 'symlink') items.push({ type: 'symlink', path, target: entry.target });
        else {
            const bytes = bytesOf(entry);
            const verified = bytes && bytes.byteLength === entry.length && sha256(bytes) === entry.sha256 ? bytes : undefined;
            items.push({ type: 'file', path, origin: entry.source.kind === 'blob' ? 'owned' : 'vendor', sha256: entry.sha256, bytes: verified as Uint8Array });
        }
    }
    items.push({ type: 'file', path: 'published:kernel.Image', origin: 'vendor', sha256: input.published.artifacts['kernel.Image'].sha256, bytes: readFileSync(input.published.boot.kernel) });
    items.push({ type: 'file', path: 'published:initrd.cpio', origin: 'vendor', sha256: input.published.artifacts['initrd.cpio'].sha256, bytes: initrd });
    for (const provider of ['claude', 'codex']) items.push({ type: 'text', path: `command line:${provider}`, text: READER_COMMAND_LINE + provider });
    const markers = { hostSpecific: hostMarkers(input.repository, [input.inputs, input.work]), generic: GENERIC_HOST_PATHS, stores: CREDENTIAL_STORES };
    return { report: scanImage(items, markers, redactEvidence), treeEntries: layout.tree.length, initrdEntries: layout.initrd.length,
        treeSha256, recipeSha256: input.published.report.recipeSha256, artifacts: input.published.artifacts };
}
