import { dirname, isAbsolute, resolve } from 'node:path';
import { RUN_ID, type RunDirectories } from '../run-directories';
import { guestIdentity } from './guest-identity';
import { packetImagePath, type PacketReceipt } from './packet-file';
import { PACKET_LIMITS } from './packet-image';
import { SCRATCH_DISK_BYTES, scratchDiskPath, type ScratchReceipt } from './scratch-disk';

/**
 * The one document the guest launcher reads on stdin (#794), version 1. It is built only from a
 * validated 7g identity, this run's allocation, the 7h packet receipt and the scratch receipt. The guest
 * launcher enforces the same limits again on its own side.
 *
 * Only a read-only root is accepted. A writable root needs a per-run clone whose provenance a later
 * slice establishes. The verdict port is the guest's only serial port, so the kernel command line may
 * name no console or early console on it. Console silence itself needs boot evidence.
 */

export const LAUNCH_DESCRIPTION_VERSION = 1;
export const LAUNCH_DESCRIPTION_MAX_BYTES = 65_536;
export const DEADLINE_SECONDS = Object.freeze({ min: 1, max: 3600 });
export const PACKET_SIZE = Object.freeze({ min: 2560, max: PACKET_LIMITS.imageMaxBytes, multiple: 512 });

export interface LaunchDescription {
    readonly version: 1;
    readonly run: string;
    readonly kernel: { readonly path: string; readonly sha256: string; readonly commandLine: string };
    readonly initrd: { readonly path: string; readonly sha256: string } | null;
    readonly root: { readonly path: string; readonly sha256: string; readonly readOnly: true };
    readonly packet: { readonly path: string; readonly sha256: string; readonly size: number };
    readonly scratch: { readonly path: string; readonly size: number };
    readonly resources: { readonly cpus: number; readonly memoryMiB: number };
    readonly deadlineSeconds: number;
}

export interface LaunchDescriptionInput {
    readonly identity: unknown;
    readonly run: RunDirectories;
    readonly kernelPath: string;
    readonly initrdPath: string | null;
    readonly rootPath: string;
    readonly packet: PacketReceipt;
    readonly scratch: ScratchReceipt;
    readonly deadlineSeconds: number;
}

export class LaunchDescriptionError extends Error {
    constructor(readonly field: string, readonly reason: string) {
        super(`${field} ${reason}`);
        this.name = 'LaunchDescriptionError';
    }
}

const fault = (field: string, reason: string): never => { throw new LaunchDescriptionError(field, reason); };
const DIGEST = /^[0-9a-f]{64}$/;

function hostFile(value: unknown, field: string): string {
    return typeof value === 'string' && !value.includes('\0') && isAbsolute(value) && resolve(value) === value && dirname(value) !== value
        ? value : fault(field, 'must be an absolute, normalized host file path');
}

/**
 * The kernel command line's parameters as the kernel splits them: on spaces outside double quotes,
 * with the quotes themselves removed.
 */
export function commandLineParameters(commandLine: string): string[] {
    const parameters: string[] = [];
    let current = '', inQuote = false, started = false;
    for (const char of commandLine) {
        if (char === '"') { inQuote = !inQuote; started = true; continue; }
        if (char === ' ' && !inQuote) {
            if (started) parameters.push(current);
            current = ''; started = false;
            continue;
        }
        current += char; started = true;
    }
    if (started) parameters.push(current);
    return parameters;
}

const SERIAL_CONSOLE = /^(hvc|ttyS|ttyAMA)/;

/** Why a command line could route a console to the verdict port, or null. */
export function consoleFault(commandLine: string): string | null {
    for (const parameter of commandLineParameters(commandLine)) {
        const equals = parameter.indexOf('=');
        const key = equals < 0 ? parameter : parameter.slice(0, equals);
        const value = equals < 0 ? null : parameter.slice(equals + 1);
        if (key === 'earlycon') return 'names an early console';
        if (key === 'console' && value !== null && SERIAL_CONSOLE.test(value.split(',')[0]))
            return `names the serial console ${value.split(',')[0]}, which would be the verdict port`;
    }
    return null;
}

export function launchDescription(input: LaunchDescriptionInput): LaunchDescription {
    const identity = guestIdentity(input.identity);
    const run = input.run;
    if (typeof run?.id !== 'string' || !RUN_ID.test(run.id)) fault('run', 'must be an allocated run');

    const roles = identity.devices.map(device => device.role).join(',');
    if (roles !== 'packet,scratch,verdict') fault('devices', 'must be exactly the packet, scratch and verdict devices');
    if (identity.root.readOnly !== true) fault('root.readOnly', 'must be true: a writable root needs clone provenance (a later slice)');
    const consoleReason = consoleFault(identity.kernel.commandLine);
    if (consoleReason) fault('kernel.commandLine', consoleReason);

    const kernelPath = hostFile(input.kernelPath, 'kernel.path');
    const rootPath = hostFile(input.rootPath, 'root.path');
    let initrdPath: string | null = null;
    if (identity.initrd === null) {
        if (input.initrdPath !== null) fault('initrd.path', 'must be null: the identity boots no initrd');
    } else {
        if (input.initrdPath === null) fault('initrd.path', 'is required: the identity boots an initrd');
        initrdPath = hostFile(input.initrdPath, 'initrd.path');
    }

    const packetPath = packetImagePath(run), scratchPath = scratchDiskPath(run);
    const packet = input.packet, scratch = input.scratch;
    if (packet?.path !== packetPath) fault('packet.path', `must be this run's ${packetPath}`);
    if (typeof packet.sha256 !== 'string' || !DIGEST.test(packet.sha256)) fault('packet.sha256', 'must be a lowercase SHA-256');
    const size = packet.size;
    if (!Number.isSafeInteger(size) || size < PACKET_SIZE.min || size > PACKET_SIZE.max || size % PACKET_SIZE.multiple !== 0)
        fault('packet.size', `must be a multiple of ${PACKET_SIZE.multiple} from ${PACKET_SIZE.min} to ${PACKET_SIZE.max}`);
    if (scratch?.path !== scratchPath) fault('scratch.path', `must be this run's ${scratchPath}`);
    if (scratch.size !== SCRATCH_DISK_BYTES) fault('scratch.size', `must be ${SCRATCH_DISK_BYTES}`);

    // A boot file that is an allocation file would let the guest's writes or the packet stand in for it.
    const allocations = [['packet', packetPath], ['scratch', scratchPath]] as const;
    const boots = [['root.path', rootPath], ['kernel.path', kernelPath], ...(initrdPath === null ? [] : [['initrd.path', initrdPath] as const])] as const;
    for (const [field, path] of boots)
        for (const [role, allocation] of allocations)
            if (path === allocation) fault(field, `aliases ${role}.path`);

    const deadline = input.deadlineSeconds;
    if (!Number.isSafeInteger(deadline) || deadline < DEADLINE_SECONDS.min || deadline > DEADLINE_SECONDS.max)
        fault('deadlineSeconds', `must be an integer from ${DEADLINE_SECONDS.min} to ${DEADLINE_SECONDS.max}`);

    return Object.freeze({
        version: LAUNCH_DESCRIPTION_VERSION,
        run: run.id,
        kernel: Object.freeze({ path: kernelPath, sha256: identity.kernel.sha256, commandLine: identity.kernel.commandLine }),
        initrd: initrdPath === null ? null : Object.freeze({ path: initrdPath, sha256: identity.initrd!.sha256 }),
        root: Object.freeze({ path: rootPath, sha256: identity.root.sha256, readOnly: true as const }),
        packet: Object.freeze({ path: packetPath, sha256: packet.sha256, size }),
        scratch: Object.freeze({ path: scratchPath, size: scratch.size }),
        resources: Object.freeze({ cpus: identity.resources.cpus, memoryMiB: identity.resources.memoryMiB }),
        deadlineSeconds: deadline,
    });
}

/** The description as the exact stdin bytes, in a fixed member order, within the wire bound. */
export function serializeLaunchDescription(description: LaunchDescription): Buffer {
    const d = description;
    const ordered = {
        version: d.version, run: d.run,
        kernel: { path: d.kernel.path, sha256: d.kernel.sha256, commandLine: d.kernel.commandLine },
        initrd: d.initrd === null ? null : { path: d.initrd.path, sha256: d.initrd.sha256 },
        root: { path: d.root.path, sha256: d.root.sha256, readOnly: d.root.readOnly },
        packet: { path: d.packet.path, sha256: d.packet.sha256, size: d.packet.size },
        scratch: { path: d.scratch.path, size: d.scratch.size },
        resources: { cpus: d.resources.cpus, memoryMiB: d.resources.memoryMiB },
        deadlineSeconds: d.deadlineSeconds,
    };
    const bytes = Buffer.from(JSON.stringify(ordered), 'utf8');
    if (bytes.length > LAUNCH_DESCRIPTION_MAX_BYTES) fault('description', `is ${bytes.length} bytes, over the ${LAUNCH_DESCRIPTION_MAX_BYTES}-byte wire bound`);
    return bytes;
}
