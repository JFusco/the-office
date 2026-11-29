import { spawn as nodeSpawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { closeSync, constants, fstatSync, mkdirSync, mkdtempSync, openSync, readSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRunDirectories } from '../../run-directories';
import { validateRunnerRoot } from '../../runner-root';
import { runGuestLauncher, type LaunchOutcome } from '../launcher-run';
import { writePacketImage } from '../packet-file';
import { packetImage } from '../packet-image';
import { scratchDiskPath } from '../scratch-disk';
import { admitInputs, readAdmitted } from './admit-inputs';
import { alpineSet } from './alpine-set';
import { ARTIFACT_ORDER, assembleArtifacts, buildReceipt, partCount, pythonGatePassed, pythonTestCases, type ArtifactMeasurements, type BuildReceipt } from './build-receipt';
import { builderDataPack } from './builder-recipe';
import { builderInitrd } from './builder-layout';
import { archiveExecutable } from './codex-archive';
import { CODEX_EXECUTABLES, IMAGE_INPUTS } from './image-inputs';
import { kernelImage } from './kernel-image';
import { sha256 } from './package-files';
import { readerLayout, type PlacedFile } from './reader-layout';

/**
 * The offline host driver for the guest images (#803). It admits the recorded inputs, verifies the
 * Alpine set, lays out the builder's bootstrap and data pack, and boots the builder guest through the
 * signed launcher for every part of two independent builds. It then checks each receipt and part,
 * assembles the three artifacts per build, compares the builds byte for byte, compares the kernel and
 * initramfs with its own, and publishes into a fresh folder. It never fetches, and never runs a
 * provider.
 */

export const BUILDER_COMMAND_LINE = 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.build=';
export const BUILDER_RESOURCES = Object.freeze({ cpus: 1, memoryMiB: 4096 });
export const BUILDER_DEADLINE_SECONDS = 2400;

export interface BuildOptions {
    readonly inputs: string;
    readonly out: string;
    readonly launcher: PublishedLauncher;
    readonly hostBuild: string;
    /** The repository files the image embeds: init scripts, supervisors, collector and tests. */
    readonly repository: RepositoryFiles;
    /** `etc/overseer/<provider>.{json,argv}`. */
    readonly recipes: ReadonlyMap<string, Uint8Array>;
    /** `production` installs the admitted provider binaries; `evidence` installs the given stubs instead. */
    readonly variant: { readonly kind: 'production' } | { readonly kind: 'evidence'; readonly claude: Uint8Array; readonly codex: Uint8Array };
    readonly log?: (event: Record<string, unknown>) => void;
}

export interface RepositoryFiles {
    readonly readerInit: Uint8Array; readonly readerResult: Uint8Array; readonly readerEarlyInit: Uint8Array;
    readonly builderInit: Uint8Array; readonly builderEarlyInit: Uint8Array; readonly cpioNewc: Uint8Array; readonly kernelImage: Uint8Array;
    readonly tests: readonly { readonly name: string; readonly bytes: Uint8Array }[];
}

export interface PublishedLauncher { readonly path: string; readonly sha256: string }

export function publishedLauncher(path: string, sha256: string): PublishedLauncher {
    if (!/^[0-9a-f]{64}$/.test(sha256) || resolve(path) !== path || realpathSync(path) !== path)
        throw new Error('the signing receipt must supply a physical launcher path and SHA-256');
    return { path, sha256 };
}

export function sameLauncher(candidate: unknown, expected: PublishedLauncher): boolean {
    if (!candidate || typeof candidate !== 'object') return false;
    const { path, sha256 } = candidate as Partial<PublishedLauncher>;
    return path === expected.path && sha256 === expected.sha256;
}

type BuildVariant = { readonly kind: 'production' } | {
    readonly kind: 'evidence'; readonly stubs: { readonly claude: string; readonly codex: string };
};

export interface BuildReport {
    readonly launcher: PublishedLauncher;
    readonly variant: BuildVariant;
    readonly recipeSha256: string;
    readonly builder: { readonly kernel: string; readonly initrd: string; readonly dataPack: string };
    readonly builds: readonly { readonly receipts: readonly BuildReceipt[]; readonly artifacts: ArtifactMeasurements }[];
    readonly hostChecks: Record<typeof HOST_CHECK_NAMES[number], boolean>;
    readonly published: string;
}

function providerFiles(variant: BuildOptions['variant'], admitted: ReturnType<typeof admitInputs>): PlacedFile[] {
    const bwrapArchive = admitted.get(CODEX_EXECUTABLES.bwrap.archive)!;
    const bwrap = archiveExecutable(readAdmitted(bwrapArchive.path, bwrapArchive.input), CODEX_EXECUTABLES.bwrap.member);
    if (bwrap.sha256 !== CODEX_EXECUTABLES.bwrap.sha256) throw new Error('the bwrap executable is not the recorded one');
    const files: PlacedFile[] = [{ path: 'opt/codex/codex-resources/bwrap', mode: 0o755, bytes: bwrap.bytes, source: { kind: 'executable', member: bwrap.member } }];
    if (variant.kind === 'evidence') {
        files.push({ path: 'opt/claude/claude', mode: 0o755, bytes: variant.claude, source: { kind: 'blob', sha256: sha256(variant.claude) } });
        files.push({ path: 'opt/codex/codex', mode: 0o755, bytes: variant.codex, source: { kind: 'blob', sha256: sha256(variant.codex) } });
        return files;
    }
    const claude = admitted.get('claude-binary')!;
    files.push({ path: 'opt/claude/claude', mode: 0o755, bytes: readAdmitted(claude.path, claude.input), source: { kind: 'input', role: 'claude-binary' } });
    const codexArchive = admitted.get(CODEX_EXECUTABLES.codex.archive)!;
    const codex = archiveExecutable(readAdmitted(codexArchive.path, codexArchive.input), CODEX_EXECUTABLES.codex.member);
    if (codex.sha256 !== CODEX_EXECUTABLES.codex.sha256) throw new Error('the Codex executable is not the recorded one');
    files.push({ path: 'opt/codex/codex', mode: 0o755, bytes: codex.bytes, source: { kind: 'executable', member: codex.member } });
    return files;
}

export const BUILDER_FAILURE_MARKER = 'overseer-builder-failure 1\n';

/** The builder's own failure record, if it left one after the kept header; it is a diagnostic, never a result. */
export function builderFailure(fd: number): string {
    const bytes = Buffer.alloc(65_536);
    const read = readSync(fd, bytes, 0, bytes.length, 512);
    const text = bytes.subarray(0, read).toString('utf8');
    if (!text.startsWith(BUILDER_FAILURE_MARKER)) return '';
    return `\nthe builder reported:\n${text.slice(BUILDER_FAILURE_MARKER.length).replace(/\0+$/, '').trim()}`;
}

/** One builder boot, its receipt checked and its part read through the descriptor held from spawn. */
async function bootPart(options: BuildOptions, boot: { kernel: string; initrd: string; root: string },
    prepared: BuildReport['builder'], recipeSha256: string, part: number, runner: string) {
    const paths = validateRunnerRoot(runner, {});
    const run = createRunDirectories(paths, randomUUID());
    const packet = writePacketImage(paths, run, packetImage([
        { name: 'evidence.json', bytes: Buffer.from('{"synthetic":"builder"}') }, { name: 'provider-schema.json', bytes: Buffer.from('{}') }, { name: 'prompt.txt', bytes: Buffer.from('build') },
    ]));
    const identity = {
        host: { os: { build: options.hostBuild, arch: 'arm64' } },
        launcher: options.launcher,
        kernel: { sha256: prepared.kernel, commandLine: `${BUILDER_COMMAND_LINE}${part}` },
        initrd: { sha256: prepared.initrd },
        root: { sha256: prepared.dataPack, readOnly: true },
        resources: BUILDER_RESOURCES,
        devices: [{ role: 'packet', kind: 'block', readOnly: true }, { role: 'scratch', kind: 'block', readOnly: false }, { role: 'verdict', kind: 'serial', hostInput: false }],
    };
    let held: number | null = null;
    const started = Date.now();
    let outcome: LaunchOutcome;
    try {
        outcome = await runGuestLauncher({
            paths, run, identity, boot, packet, deadlineSeconds: BUILDER_DEADLINE_SECONDS,
            spawn: (command, args, spawnOptions) => {
                held = openSync(scratchDiskPath(run), constants.O_RDONLY | constants.O_NOFOLLOW);
                return nodeSpawn(command, args, spawnOptions);
            },
        });
        options.log?.({ event: 'boot', part, run: run.id, status: outcome.status, cause: outcome.cause, detail: outcome.detail, frame: outcome.frame, seconds: (Date.now() - started) / 1000 });
        if (outcome.status !== 'accepted' || !outcome.payload) throw new Error(`builder part ${part} was not accepted: ${outcome.cause}: ${outcome.detail}${held === null ? '' : builderFailure(held)}`);
        if (held === null) throw new Error('the scratch disk was not held from spawn');
        const receipt = buildReceipt(outcome.payload, run.id, recipeSha256, part);
        const stat = fstatSync(held);
        if (!stat.isFile() || stat.nlink !== 1) throw new Error('the held scratch disk is no longer the allocation');
        const bytes = Buffer.alloc(receipt.part.length);
        let filled = 0;
        while (filled < bytes.length) {
            const read = readSync(held, bytes, filled, bytes.length - filled, 512 + filled);
            if (read === 0) throw new Error('the scratch disk ended before the part');
            filled += read;
        }
        return { receipt, bytes };
    } finally {
        if (held !== null) closeSync(held);
    }
}

export const HOST_CHECK_NAMES = Object.freeze([
    'kernel.Image reproducible', 'initrd.cpio reproducible', 'root.squashfs reproducible',
    'kernel.Image equals the host unwrap', 'initrd.cpio equals the host writer', 'guest Python gate',
] as const);

export function hostComparisonsPassed(checks: unknown): boolean {
    if (!checks || typeof checks !== 'object') return false;
    const values = checks as Record<string, unknown>;
    return HOST_CHECK_NAMES.every(name => values[name] === true) && Object.values(values).every(value => value === true);
}

/** Compare the two assembled builds, then make the verified files visible together. */
export function publishBuildArtifacts(a: ReadonlyMap<string, Uint8Array>, b: ReadonlyMap<string, Uint8Array>,
    expected: { kernel: string; initrd: string; pythonPassed: boolean }, out: string, write = writeFileSync) {
    const same = (name: string) => Buffer.compare(a.get(name)!, b.get(name)!) === 0;
    const hostChecks = {
        'kernel.Image reproducible': same('kernel.Image'), 'initrd.cpio reproducible': same('initrd.cpio'), 'root.squashfs reproducible': same('root.squashfs'),
        'kernel.Image equals the host unwrap': sha256(a.get('kernel.Image')!) === expected.kernel,
        'initrd.cpio equals the host writer': sha256(a.get('initrd.cpio')!) === expected.initrd,
        'guest Python gate': expected.pythonPassed,
    };
    if (!Object.values(hostChecks).every(Boolean)) return { hostChecks, published: '' };
    const published = join(out, 'artifacts');
    const staging = mkdtempSync(join(out, '.artifacts-'));
    try {
        for (const name of ARTIFACT_ORDER) write(join(staging, name), a.get(name)!, { mode: 0o600, flag: 'wx' });
        renameSync(staging, published);
    } finally {
        rmSync(staging, { recursive: true, force: true });
    }
    return { hostChecks, published };
}

export async function buildGuestImage(options: BuildOptions): Promise<BuildReport> {
    const admitted = admitInputs(options.inputs, IMAGE_INPUTS);
    const alpine = alpineSet(admitted);
    const linux = alpine.packages.get('linux-virt')!;
    const zboot = linux.entries.find(entry => entry.path === 'boot/vmlinuz-virt');
    if (!zboot) throw new Error('the kernel package has no boot/vmlinuz-virt');
    const kernel = kernelImage(zboot.data);
    const layout = readerLayout(alpine.packages, {
        init: options.repository.readerEarlyInit, readerInit: options.repository.readerInit, readerResult: options.repository.readerResult,
        recipes: options.recipes, providers: providerFiles(options.variant, admitted),
    });
    const pack = builderDataPack({ admitted, alpine, layout, tests: options.repository.tests, hostTime: Math.floor(Date.now() / 1000) });
    const initrd = builderInitrd(alpine.packages, {
        init: options.repository.builderEarlyInit, supervisor: options.repository.builderInit, readerInit: options.repository.readerInit,
        readerResult: options.repository.readerResult, cpioNewc: options.repository.cpioNewc, kernelImage: options.repository.kernelImage,
    });

    mkdirSync(options.out, { mode: 0o700 });
    const out = realpathSync(options.out), bootDir = join(out, 'builder');
    mkdirSync(bootDir, { mode: 0o700 });
    const boot = { kernel: join(bootDir, 'kernel.Image'), initrd: join(bootDir, 'initrd.cpio'), root: join(bootDir, 'data-pack.img') };
    writeFileSync(boot.kernel, kernel.bytes, { mode: 0o600, flag: 'wx' });
    writeFileSync(boot.initrd, initrd.bytes, { mode: 0o600, flag: 'wx' });
    writeFileSync(boot.root, pack.archive.bytes, { mode: 0o600, flag: 'wx' });
    options.log?.({ event: 'prepared', recipeSha256: pack.recipeSha256, builderInitrd: initrd.sha256, dataPack: pack.archive.sha256, dataPackBytes: pack.archive.bytes.length });

    const prepared = { kernel: kernel.sha256, initrd: initrd.sha256, dataPack: pack.archive.sha256 };
    const builds = [];
    for (const label of ['a', 'b']) {
        const receipts: BuildReceipt[] = [], parts: Uint8Array[] = [];
        const first = await bootPart(options, boot, prepared, pack.recipeSha256, 0, join(out, `runner-${label}-0`));
        receipts.push(first.receipt); parts.push(first.bytes);
        for (let part = 1; part < partCount(first.receipt.part.total); part++) {
            const next = await bootPart(options, boot, prepared, pack.recipeSha256, part, join(out, `runner-${label}-${part}`));
            receipts.push(next.receipt); parts.push(next.bytes);
        }
        builds.push({ receipts, artifacts: assembleArtifacts(receipts, parts) });
    }
    const [a, b] = builds;
    const cases = pythonTestCases(options.repository.tests);
    const publication = publishBuildArtifacts(a.artifacts, b.artifacts, {
        kernel: prepared.kernel, initrd: layout.expectedInitrd.sha256,
        pythonPassed: builds.every(build => build.receipts.every(receipt => pythonGatePassed(receipt.detail.pythonTests, cases))),
    }, out);
    const variant: BuildVariant = options.variant.kind === 'evidence'
        ? { kind: 'evidence', stubs: { claude: sha256(options.variant.claude), codex: sha256(options.variant.codex) } }
        : { kind: 'production' };
    const report: BuildReport = {
        launcher: options.launcher, variant, recipeSha256: pack.recipeSha256, builder: prepared,
        builds: builds.map(build => ({ receipts: build.receipts, artifacts: Object.fromEntries([...build.artifacts].map(([name, bytes]) => [name, { length: bytes.length, sha256: sha256(bytes) }])) as ArtifactMeasurements })),
        ...publication,
    };
    writeFileSync(join(out, 'build-report.json'), JSON.stringify(report, null, 2), { mode: 0o600, flag: 'wx' });
    return report;
}
