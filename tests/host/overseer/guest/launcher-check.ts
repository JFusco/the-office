// Host checks for the signed guest launcher (#794), run by hand on the designated Mac as an approved
// host step, on the shared check slot:
//
//   node --import tsx tests/host/overseer/guest/launcher-check.ts <published guest launcher> [--measure]
//
// Every input is synthetic. The packets, scratch disks and descriptions come from the production
// producers. No kernel here can boot an OS: `check` creates no VM at all, and `--measure` makes
// synthetic start attempts only. It prints one JSON report on stdout and exits 1 if any case fails.
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { linkSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readerPacketEntries } from '../../../../server/overseer/guest/packet-contents';
import { writePacketImage, type PacketReceipt } from '../../../../server/overseer/guest/packet-file';
import { PACKET_LIMITS, packetImage, type PacketEntry } from '../../../../server/overseer/guest/packet-image';
import { launchDescription, serializeLaunchDescription, type LaunchDescription } from '../../../../server/overseer/guest/launch-description';
import { runGuestLauncher, type LaunchOutcome } from '../../../../server/overseer/guest/launcher-run';
import { createScratchDisk, SCRATCH_DISK_BYTES } from '../../../../server/overseer/guest/scratch-disk';
import { createServiceObserver } from '../../../../server/overseer/guest/vm-service';
import { createRunDirectories, type RunDirectories } from '../../../../server/overseer/run-directories';
import { validateRunnerRoot, type ValidatedRunnerPaths } from '../../../../server/overseer/runner-root';
import { opinionPrompt } from '../../../../server/overseer/stages/triage';
import { frozen } from '../../../unit/overseer/triage-world';

const launcher = process.argv[2];
const measure = process.argv.includes('--measure');
if (!launcher) { console.error('usage: launcher-check.ts <published guest launcher> [--measure]'); process.exit(64); }
const launcherPath = realpathSync(resolve(launcher));
const sha = (bytes: Uint8Array | string) => createHash('sha256').update(bytes).digest('hex');

const base = realpathSync(mkdtempSync(join(tmpdir(), 'guest-launcher-check-')));
const paths: ValidatedRunnerPaths = validateRunnerRoot(join(base, 'runner'), {});
const boot = join(base, 'boot');
mkdirSync(boot, { mode: 0o700 });
const kernel = join(boot, 'vmlinuz'), initrd = join(boot, 'initrd.img'), root = join(boot, 'root.img');
writeFileSync(kernel, randomBytes(65_536));
writeFileSync(initrd, randomBytes(32_768));
writeFileSync(root, Buffer.alloc(1_048_576)); // sector-aligned raw root

const report: Record<string, unknown>[] = [];
let failures = 0;
const record = (name: string, ok: boolean, detail: Record<string, unknown>) => { if (!ok) failures++; report.push({ case: name, ok, ...detail }); };

function diagnostics(stderr: string): Record<string, unknown>[] {
    return stderr.split('\n').flatMap(line => {
        try {
            const entry = JSON.parse(line);
            return typeof entry?.event === 'string' ? [entry] : [];
        } catch { return []; }
    });
}

function measurement(outcome: LaunchOutcome) {
    const entries = diagnostics(outcome.stderr.tail);
    const handoffConsumed = outcome.spawned && entries.some(entry => entry.event === 'start');
    const lastState = entries.filter(entry => typeof entry.state === 'string').at(-1)?.state ?? null;
    const running = entries.some(entry => entry.state === 'running');
    const serviceResolution = outcome.service?.result === 'clean' ? 'clean' : 'unresolved';
    const runningStateTeardown = running && outcome.service?.result === 'clean' && outcome.service.transient.length > 0
        ? 'measured' : 'unmeasured';
    return { startObserved: handoffConsumed, handoffConsumed, lastState, serviceResolution, runningStateTeardown };
}

function identity(withInitrd = true, commandLine = 'console=ttynull ro') {
    return {
        host: { os: { build: '24D70', arch: 'arm64' } },
        launcher: { path: launcherPath, sha256: sha(readFileSync(launcherPath)) },
        kernel: { sha256: sha(readFileSync(kernel)), commandLine },
        initrd: withInitrd ? { sha256: sha(readFileSync(initrd)) } : null,
        root: { sha256: sha(readFileSync(root)), readOnly: true },
        resources: { cpus: 1, memoryMiB: 512 },
        devices: [{ role: 'packet', kind: 'block', readOnly: true }, { role: 'scratch', kind: 'block', readOnly: false }, { role: 'verdict', kind: 'serial', hostInput: false }],
    };
}

const empty = (): PacketEntry[] => [{ name: 'evidence.json', bytes: new Uint8Array() }, { name: 'provider-schema.json', bytes: new Uint8Array() }, { name: 'prompt.txt', bytes: new Uint8Array() }];
const largest = (): PacketEntry[] => [
    { name: 'evidence.json', bytes: new Uint8Array(PACKET_LIMITS.entryMaxBytes) },
    { name: 'provider-schema.json', bytes: new Uint8Array(PACKET_LIMITS.entryMaxBytes - 3072) },
    { name: 'prompt.txt', bytes: new Uint8Array(512) },
];
const representative = (): PacketEntry[] => { const input = frozen(); return readerPacketEntries(input, opinionPrompt(input)); };

interface Allocation { run: RunDirectories; packet: PacketReceipt; description: LaunchDescription }
function allocate(entries: PacketEntry[] = empty(), withInitrd = true): Allocation {
    const run = createRunDirectories(paths, randomUUID());
    const packet = writePacketImage(paths, run, packetImage(entries));
    const scratch = createScratchDisk(paths, run);
    const description = launchDescription({ identity: identity(withInitrd), run, kernelPath: kernel, initrdPath: withInitrd ? initrd : null, rootPath: root, packet, scratch, deadlineSeconds: 30 });
    return { run, packet, description };
}

function check(run: RunDirectories, stdin: Buffer) {
    const result = spawnSync(launcherPath, ['check'], { cwd: run.root, env: {}, input: stdin, maxBuffer: 4 * 1024 * 1024 });
    const lines = result.stderr.toString('utf8').split('\n').filter(Boolean);
    let last: Record<string, unknown> | null = null;
    try { last = lines.length ? JSON.parse(lines[lines.length - 1]) : null; } catch { last = { unparsed: lines[lines.length - 1] }; }
    return { status: result.status, signal: result.signal, stdout: result.stdout.toString('utf8'), stderr: last };
}

function expectedInventory(d: LaunchDescription) {
    const disk = (identifier: string, path: string, readOnly: boolean) => ({
        attachment: 'VZDiskImageStorageDeviceAttachment', cachingMode: 'automatic', class: 'VZVirtioBlockDeviceConfiguration', identifier, path, readOnly, synchronizationMode: 'full',
    });
    return {
        boot: { class: 'VZLinuxBootLoader', commandLine: d.kernel.commandLine, initrd: d.initrd?.path ?? null, kernel: d.kernel.path },
        devices: {
            audioDevices: [], consoleDevices: [], directorySharingDevices: [], entropyDevices: [], graphicsDevices: [], keyboards: [], memoryBalloonDevices: [],
            networkDevices: [], pointingDevices: [], socketDevices: [], usbControllers: [],
            serialPorts: [{ attachment: 'VZFileHandleSerialPortAttachment', class: 'VZVirtioConsoleDeviceSerialPortConfiguration', reading: null, writingDescriptor: 1 }],
            storageDevices: [disk('root', d.root.path, true), disk('packet', d.packet.path, true), disk('scratch', d.scratch.path, false)],
        },
        platform: { class: 'VZGenericPlatformConfiguration', nestedVirtualization: false },
        resources: { cpus: d.resources.cpus, memoryBytes: d.resources.memoryMiB * 1_048_576 },
    };
}

// Passing checks: the full observed inventory, compared independently.
for (const [name, entries, withInitrd] of [
    ['a representative reader packet', representative(), true],
    ['the 2,560-byte minimum packet', empty(), true],
    ['an exact 67,108,864-byte packet', largest(), true],
    ['no initrd', empty(), false],
] as const) {
    const { run, packet, description } = allocate(entries as PacketEntry[], withInitrd);
    const result = check(run, serializeLaunchDescription(description));
    let inventory: unknown = null;
    try { inventory = JSON.parse(result.stdout); } catch { /* reported below */ }
    const expected = expectedInventory(description);
    const same = isDeepStrictEqual(inventory, expected);
    record(name, result.status === 0 && same, { packetBytes: packet.size, exit: result.status, inventoryMatches: same, stderr: result.stderr, ...(same ? {} : { inventory, expected }) });
}

// Refusals from the launcher's own decoding and measurement, past the TypeScript builder.
const edited = (allocation: Allocation, change: (json: any) => void) => {
    const json = JSON.parse(serializeLaunchDescription(allocation.description).toString('utf8'));
    change(json);
    return Buffer.from(JSON.stringify(json));
};
const refusals: [string, number, string, (a: Allocation) => Buffer][] = [
    ['an extra key', 65, 'x', a => edited(a, json => { json.x = 1; })],
    ['a bad type', 65, 'resources.cpus', a => edited(a, json => { json.resources.cpus = '1'; })],
    ['oversized stdin', 65, 'stdin', a => Buffer.concat([serializeLaunchDescription(a.description), Buffer.alloc(65_536, 0x20)])],
    ['a writable root', 65, 'root.readOnly', a => edited(a, json => { json.root.readOnly = false; })],
    ['a wrong declared scratch capacity', 65, 'scratch.size', a => edited(a, json => { json.scratch.size = SCRATCH_DISK_BYTES - 512; })],
    ['a missing path', 65, 'kernel.path', a => edited(a, json => { json.kernel.path = join(boot, 'missing'); })],
    ['a changed kernel digest', 66, 'kernel.sha256', a => edited(a, json => { json.kernel.sha256 = 'f'.repeat(64); })],
    ['a changed packet length', 66, 'packet.size', a => edited(a, json => { json.packet.size = a.packet.size + 512; })],
];
for (const [name, code, field, stdin] of refusals) {
    const allocation = allocate();
    const result = check(allocation.run, stdin(allocation));
    record(name, result.status === code && result.stdout === '' && result.stderr?.field === field, { exit: result.status, stderr: result.stderr });
}

// Aliases, independently of the TypeScript path guard: the exact diagnostic, before any role check.
const aliasCases: [string, (a: Allocation) => [string, string], string][] = [
    ['root.path equal to scratch.path', a => ['root', a.description.scratch.path], 'root.path aliases scratch.path'],
    ['root.path equal to packet.path', a => ['root', a.description.packet.path], 'root.path aliases packet.path'],
    ['kernel.path naming the packet', a => ['kernel', a.description.packet.path], 'kernel.path aliases packet.path'],
    ['kernel.path naming the scratch disk', a => ['kernel', a.description.scratch.path], 'kernel.path aliases scratch.path'],
    ['initrd.path naming the packet', a => ['initrd', a.description.packet.path], 'initrd.path aliases packet.path'],
    ['initrd.path naming the scratch disk', a => ['initrd', a.description.scratch.path], 'initrd.path aliases scratch.path'],
    ['a root hard-linked to scratch.img from outside the run', a => {
        const linked = join(boot, `root-link-${a.run.id}.img`);
        linkSync(a.description.scratch.path, linked);
        return ['root', linked];
    }, 'root.path aliases scratch.path'],
];
for (const [name, alias, diagnostic] of aliasCases) {
    const allocation = allocate();
    const [role, path] = alias(allocation);
    const result = check(allocation.run, edited(allocation, json => { json[role].path = path; }));
    const said = `${result.stderr?.field} ${result.stderr?.reason}`;
    record(name, result.status === 65 && result.stdout === '' && said === diagnostic, { exit: result.status, said });
}

const interruption = new AbortController();
let interruptedBy: NodeJS.Signals | null = null;
const onSignal = (signal: NodeJS.Signals) => {
    interruptedBy ??= signal;
    interruption.abort();
};
const signals = ['SIGINT', 'SIGTERM', 'SIGHUP'] as const;

// Synthetic start attempts: the VM service observation and teardown where the child lives long enough.
async function measureAttempts() {
    for (const [name, deadlineSeconds, interrupt] of [['natural completion or start failure', 30, null], ['deadline', 2, null], ['TERM', 30, 'SIGTERM'], ['forced KILL', 30, 'SIGKILL']] as const) {
        if (interruption.signal.aborted) break;
        const run = createRunDirectories(paths, randomUUID());
        const packet = writePacketImage(paths, run, packetImage(empty()));
        const scriptedTerm = new AbortController();
        const fixtureSignals: { signal: 'SIGKILL'; pid: number; at: string; sent: boolean }[] = [];
        let timer: ReturnType<typeof setTimeout> | undefined;
        const clearSignalTimer = () => clearTimeout(timer);
        const forceKill = (child: ChildProcess) => {
            const pid = child.pid;
            if (interruption.signal.aborted || pid === undefined || child.exitCode !== null || child.signalCode !== null) return;
            const at = new Date().toISOString();
            let sent = false;
            try { sent = child.kill('SIGKILL'); } catch { /* recorded as a failed send */ }
            fixtureSignals.push({ signal: 'SIGKILL', pid, at, sent });
        };
        const startedAt = Date.now();
        const outcome = await runGuestLauncher({
            paths, run, identity: identity(), boot: { kernel, initrd, root }, packet, deadlineSeconds,
            signal: AbortSignal.any([interruption.signal, scriptedTerm.signal]),
            observer: createServiceObserver(),
            spawn: (command, args, options) => {
                const child = spawn(command, [...args], options);
                if (interrupt === 'SIGTERM') timer = setTimeout(() => scriptedTerm.abort(), 500);
                if (interrupt === 'SIGKILL') timer = setTimeout(() => forceKill(child), 500);
                child.once('exit', clearSignalTimer);
                return child;
            },
        }).finally(clearSignalTimer);
        const observed = measurement(outcome);
        const code = typeof outcome.exit === 'object' ? outcome.exit?.code : null;
        const measured = (() => {
            switch (name) {
                case 'natural completion or start failure': return code === 0 || code === 73;
                case 'deadline': return code === 71 || outcome.cause === 'deadline' && outcome.signals.sent.length > 0;
                case 'TERM': return outcome.signals.sent.includes('SIGTERM');
                case 'forced KILL': return fixtureSignals.some(({ sent }) => sent) &&
                    typeof outcome.exit === 'object' && outcome.exit?.signal === 'SIGKILL';
            }
        })();
        const ok = !interruption.signal.aborted && observed.startObserved && observed.serviceResolution === 'clean' &&
            outcome.exit !== 'unconfirmed' && measured;
        record(`measure: ${name}`, ok, { ...observed, elapsedMs: Date.now() - startedAt, fixtureSignals, outcome: { ...outcome, payload: undefined } });
        if (interruption.signal.aborted) break;
        // A consumed hand-off refuses replay before any VM is created.
        if (name === 'natural completion or start failure' && observed.handoffConsumed && outcome.exit !== 'unconfirmed') {
            const description = launchDescription({
                identity: identity(), run, kernelPath: kernel, initrdPath: initrd, rootPath: root, packet,
                scratch: { path: join(run.root, 'scratch.img'), size: SCRATCH_DISK_BYTES, dev: 0, ino: 0 }, deadlineSeconds: 30,
            });
            const replay = spawnSync(launcherPath, ['run'], { cwd: run.root, env: {}, input: serializeLaunchDescription(description) });
            const said = diagnostics(replay.stderr.toString('utf8')).at(-1) ?? null;
            record('a consumed hand-off refuses replay', replay.status === 65 && replay.stdout.length === 0 &&
                said?.event === 'refused' && said.field === 'handoff', { exit: replay.status, said });
        }
    }
}

try {
    if (measure) {
        for (const signal of signals) process.on(signal, onSignal);
        await measureAttempts();
    }
    console.log(JSON.stringify({ launcher: launcherPath, launcherSha256: sha(readFileSync(launcherPath)), interruptedBy, failures, report }, null, 2));
    process.exitCode = failures === 0 && interruptedBy === null ? 0 : 1;
} finally {
    try { rmSync(base, { recursive: true, force: true }); }
    finally { for (const signal of signals) process.off(signal, onSignal); }
}
