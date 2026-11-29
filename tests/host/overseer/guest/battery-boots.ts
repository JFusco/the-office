// The battery boots for #808, run once by battery-receipt.ts on the designated Mac and the shared
// slot. Every boot is a fresh allocation on the verified battery artifacts, at 1 CPU and 512 MiB,
// read-only root, with a synthetic packet whose prompt names the scenario. Serial, never parallel.
import { randomUUID } from 'node:crypto';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { guestVerdict } from '../../../../server/overseer/guest/guest-verdict';
import type { PublishedLauncher } from '../../../../server/overseer/guest/image/build-image';
import { sha256 } from '../../../../server/overseer/guest/image/package-files';
import { runGuestLauncher } from '../../../../server/overseer/guest/launcher-run';
import { packetImagePath, writePacketImage } from '../../../../server/overseer/guest/packet-file';
import { packetImage } from '../../../../server/overseer/guest/packet-image';
import { scratchDiskPath } from '../../../../server/overseer/guest/scratch-disk';
import { createRunDirectories } from '../../../../server/overseer/run-directories';
import { createServiceObserver, type BaselineResult } from '../../../../server/overseer/guest/vm-service';
import { READER_PROFILES } from '../../../../server/overseer/sandbox-qualification';
import { validateRunnerRoot } from '../../../../server/overseer/runner-root';
import { batteryBootInputs } from './battery-admission';
import { extendedAbsence, observeBattery } from './battery-observe';
import type { BootRun, Provider } from './battery-records';
import { retireAllocation } from './battery-retire';
import { expectedReaderInvocation } from './image-boot-check';

export interface BootPlan {
    readonly label: BootRun['label'];
    readonly provider: Provider;
    readonly cases: readonly string[];
    readonly prompt: string;
    readonly deadlineSeconds: number;
    readonly live?: boolean;
    readonly afterLive?: 'abort' | 'stop';
    readonly sampleAfterTerm?: boolean;
}

const plan = (label: string, provider: Provider, cases: string[], prompt: string, deadlineSeconds = 120, extra: Partial<BootPlan> = {}): BootPlan =>
    ({ label, provider, cases: label === 'teardown' ? [...cases, `retire:${cases[0]}`] : cases, prompt, deadlineSeconds, ...extra });

/** The closed boot plan: every boot case of the battery, in the order the boots run. */
export const BOOT_PLAN: readonly BootPlan[] = Object.freeze([
    plan('devices', 'claude', ['boundary:devices', 'boundary:network', 'boundary:sharing'], 'battery:devices'),
    plan('host-data', 'claude', ['boundary:host-data'], 'battery:host-data'),
    plan('channel', 'claude', ['boundary:channel'], 'battery:channel'),
    plan('output', 'codex', ['output:overflow'], 'battery:overflow'),
    plan('output', 'codex', ['output:forged'], 'battery:forged'),
    plan('pristine-a', 'claude', ['pristine:pair'], 'battery:pristine-a'),
    plan('pristine-b', 'claude', ['pristine:pair'], 'battery:pristine-b'),
    plan('reader', 'claude', ['reader:claude:settings', 'reader:claude:digest'], 'battery:reader', 180),
    plan('reader', 'codex', ['reader:codex:settings', 'reader:codex:digest'], 'battery:reader', 180),
    plan('pinned', 'claude', ['pinned:claude-version'], 'battery:pinned:claude-version'),
    plan('pinned', 'codex', ['pinned:codex-version'], 'battery:pinned:codex-version'),
    plan('pinned', 'codex', ['pinned:codex-help'], 'battery:pinned:codex-help'),
    plan('pinned', 'codex', ['pinned:codex-sandbox'], 'battery:pinned:codex-sandbox'),
    plan('teardown', 'claude', ['teardown:success'], 'battery:success', 120, { live: true }),
    plan('teardown', 'codex', ['teardown:failure'], 'battery:nonzero', 120, { live: true }),
    plan('teardown', 'codex', ['teardown:deadline'], 'battery:hang', 12, { live: true }),
    plan('teardown', 'codex', ['teardown:interrupt'], 'battery:hang', 60, { live: true, afterLive: 'abort' }),
    plan('teardown', 'codex', ['teardown:kill'], 'battery:hang', 12, { live: true, afterLive: 'stop', sampleAfterTerm: true }),
]);

export const READER_COMMAND_LINE = 'console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader=';
const EVIDENCE = Buffer.from('{"synthetic":true}'), SCHEMA = Buffer.from('{}');
const SENTINEL = Buffer.from('battery host sentinel: only its pathname enters the packet\n');

export const BATTERY_BACKEND = 'linux-vm';
export const batteryProfile = (provider: Provider) => READER_PROFILES[provider].id;

export function batteryPrompt(item: BootPlan, sentinel: string): string {
    return item.label === 'host-data' ? `${item.prompt}\n${sentinel}\n${sha256(EVIDENCE)}` : item.prompt;
}

export function batteryPacket(prompt: string) {
    return packetImage([{ name: 'evidence.json', bytes: EVIDENCE }, { name: 'provider-schema.json', bytes: SCHEMA }, { name: 'prompt.txt', bytes: Buffer.from(prompt) }]);
}

export interface BootMeta extends Omit<BootRun, 'packetSha256' | 'expectedInvocation'> {
    readonly backend: typeof BATTERY_BACKEND; readonly profile: string;
    readonly commandLine: string; readonly identity: unknown; readonly deadlineSeconds: number;
    readonly packet: { readonly sha256: string; readonly size: number; readonly members: readonly { name: string; size: number; sha256: string }[] };
    readonly seconds: number; readonly stderrTail: string;
}

export function measuredBoot(meta: BootMeta): BootRun {
    return { ...meta, packetSha256: meta.packet.sha256,
        expectedInvocation: meta.label === 'reader' ? expectedReaderInvocation(meta.provider, Buffer.from(meta.prompt)) : undefined };
}

export function batteryIdentity(provider: Provider, host: { build: string; arch: string }, launcher: PublishedLauncher,
    artifacts: ReturnType<typeof batteryBootInputs>['artifacts']) {
    return {
        host: { os: host }, launcher,
        kernel: { sha256: artifacts['kernel.Image'].sha256, commandLine: READER_COMMAND_LINE + provider },
        initrd: { sha256: artifacts['initrd.cpio'].sha256 },
        root: { sha256: artifacts['root.squashfs'].sha256, readOnly: true },
        resources: { cpus: 1, memoryMiB: 512 },
        devices: [{ role: 'packet', kind: 'block', readOnly: true }, { role: 'scratch', kind: 'block', readOnly: false }, { role: 'verdict', kind: 'serial', hostInput: false }],
    };
}

export const serviceSettled = (outcome: BootRun['outcome']) =>
    outcome.exit !== 'unconfirmed' && outcome.exit !== null && outcome.exit !== undefined &&
    (Number.isInteger(outcome.exit.code) || typeof outcome.exit.signal === 'string') && outcome.service?.result === 'clean';

export async function runBatteryBoots(built: string, launcher: PublishedLauncher, work: string, host: { build: string; arch: string },
    { launch = runGuestLauncher, admit = batteryBootInputs, retireDisks = retireAllocation, waitForAbsence = extendedAbsence }: {
        launch?: typeof runGuestLauncher; admit?: typeof batteryBootInputs; retireDisks?: typeof retireAllocation; waitForAbsence?: typeof extendedAbsence;
    } = {}) {
    const { boot, artifacts } = admit(built, launcher);
    mkdirSync(resolve(work), { mode: 0o700 });
    const base = realpathSync(resolve(work));
    const sentinel = join(base, 'host-sentinel.txt');
    writeFileSync(sentinel, SENTINEL, { mode: 0o600, flag: 'wx' });
    const hostSentinelReadBack = readFileSync(sentinel).equals(SENTINEL);
    const rootHash = () => sha256(readFileSync(boot.root));
    const rootHashes: string[] = [], meta: BootMeta[] = [];
    let failure: string | null = null;

    for (const item of BOOT_PLAN) {
        try {
            if (item.label === 'pristine-a') rootHashes.push(rootHash());
            const paths = validateRunnerRoot(join(base, `runner-${meta.length}`), {});
            const run = createRunDirectories(paths, randomUUID());
            const prompt = batteryPrompt(item, sentinel);
            const image = batteryPacket(prompt), packet = writePacketImage(paths, run, image);
            const identity = batteryIdentity(item.provider, host, launcher, artifacts);
            const started = performance.now(), abort = new AbortController();
            const observer = createServiceObserver({});
            let baseline: BaselineResult | null = null;
            const probe = observeBattery({ baseline: () => baseline, paths: { scratch: scratchDiskPath(run), packet: packetImagePath(run) },
                liveSample: item.live === true, afterLive: item.afterLive, abort, sampleAfterTerm: item.sampleAfterTerm });
            const { payload, stderr, ...outcome } = await launch({
                paths, run, identity, boot, packet, deadlineSeconds: item.deadlineSeconds, spawn: probe.spawn, signal: abort.signal,
                observer: { ...observer, baseline: async (...args) => baseline = await observer.baseline(...args) },
            });
            const observation = await probe.evidence();
            const decoded = payload ? guestVerdict(payload, run.id) : null;
            let facts: BootRun['facts'] = null;
            if (decoded?.ok) {
                try {
                    const value = JSON.parse(decoded.verdict.causalExplanation);
                    if (value && typeof value === 'object' && !Array.isArray(value)) facts = value;
                } catch { /* the record is missing */ }
            }
            const verdict = decoded ? (decoded.ok ? { ok: true as const, question: (decoded.verdict as { question?: string }).question ?? '' } : { ok: false as const, reason: decoded.reason }) : null;
            const measured: BootMeta = {
                label: item.label, provider: item.provider, cases: item.cases, run: run.id, prompt,
                backend: BATTERY_BACKEND, profile: batteryProfile(item.provider),
                commandLine: identity.kernel.commandLine, identity, deadlineSeconds: item.deadlineSeconds,
                packet: { sha256: packet.sha256, size: packet.size, members: image.entries },
                outcome, payloadBytes: payload?.length ?? 0, verdict, facts, observation, started,
                ...(item.label === 'host-data' ? { hostSentinelReadBack } : {}),
                seconds: (performance.now() - started) / 1000, stderrTail: stderr.tail.slice(-1500),
            };
            meta.push(measured);
            const settled = serviceSettled(outcome);
            if (outcome.service?.result === 'survivors')
                meta[meta.length - 1] = { ...measured, extended: await waitForAbsence(outcome.service.identities) };
            if (item.label === 'teardown' && settled && observation.spawn) {
                const retire = await retireDisks({ runner: paths.root, runRoot: run.root, settled,
                    packet: { path: packetImagePath(run), identity: observation.spawn.packet },
                    scratch: { path: scratchDiskPath(run), identity: observation.spawn.scratch } });
                meta[meta.length - 1] = { ...measured, retire };
                if (!retire.removalDone || retire.absent !== true) {
                    failure = retire.detail ?? 'the allocation could not be safely retired';
                    break;
                }
            }
            if (!settled || (item.label === 'teardown' && !observation.spawn)) {
                failure = outcome.detail ?? 'the boot did not establish safe settlement';
                break;
            }
            if (item.label === 'pristine-a' || item.label === 'pristine-b') rootHashes.push(rootHash());
        } catch (error) {
            failure = `boot ${item.label} stopped: ${(error as Error).message}`;
            break;
        }
    }
    return { meta, rootHashes, failure };
}
