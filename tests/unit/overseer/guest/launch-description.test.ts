import { expect, test } from 'vitest';
import { GuestIdentityError } from '../../../../server/overseer/guest/guest-identity';
import {
    commandLineParameters, consoleFault, LAUNCH_DESCRIPTION_MAX_BYTES, launchDescription, LaunchDescriptionError, PACKET_SIZE, serializeLaunchDescription,
    type LaunchDescriptionInput,
} from '../../../../server/overseer/guest/launch-description';
import { packetImagePath } from '../../../../server/overseer/guest/packet-file';
import { PACKET_LIMITS } from '../../../../server/overseer/guest/packet-image';
import { SCRATCH_DISK_BYTES, scratchDiskPath } from '../../../../server/overseer/guest/scratch-disk';
import type { RunDirectories } from '../../../../server/overseer/run-directories';
import { guestInput, hex } from './guest-world';

const ID = '0b6a9f3e-4c1d-4e2a-9b7f-1a2b3c4d5e6f';
const ROOT = `/Users/runner/overseer/runs/${ID}`;
const RUN: RunDirectories = { id: ID, root: ROOT, home: `${ROOT}/home`, tmp: `${ROOT}/tmp`, provider: `${ROOT}/provider`, officeData: `${ROOT}/office-data` };

const identity = (changes: (input: Record<string, any>) => void = () => {}) => {
    const input = guestInput();
    input.kernel.commandLine = 'console=ttynull ro quiet';
    changes(input);
    return input;
};
const input = (changes: Partial<LaunchDescriptionInput> = {}): LaunchDescriptionInput => ({
    identity: identity(),
    run: RUN,
    kernelPath: '/Users/runner/overseer/guest/vmlinuz',
    initrdPath: '/Users/runner/overseer/guest/initrd.img',
    rootPath: '/Users/runner/overseer/guest/root.img',
    packet: { path: packetImagePath(RUN), sha256: hex('7'), size: 4096 },
    scratch: { path: scratchDiskPath(RUN), size: SCRATCH_DISK_BYTES, dev: 1, ino: 2 },
    deadlineSeconds: 600,
    ...changes,
});
const refusal = (run: () => unknown, field: string, reason?: string | RegExp) => {
    let error: unknown;
    try { run(); } catch (caught) { error = caught; }
    expect(error, field).toBeInstanceOf(LaunchDescriptionError);
    expect((error as LaunchDescriptionError).field).toBe(field);
    if (reason) expect((error as LaunchDescriptionError).reason).toMatch(reason);
};

test('the description is built from the identity and receipts alone, deeply frozen, in a fixed wire order', () => {
    const description = launchDescription(input());
    expect(description).toEqual({
        version: 1,
        run: ID,
        kernel: { path: '/Users/runner/overseer/guest/vmlinuz', sha256: hex('2'), commandLine: 'console=ttynull ro quiet' },
        initrd: { path: '/Users/runner/overseer/guest/initrd.img', sha256: hex('3') },
        root: { path: '/Users/runner/overseer/guest/root.img', sha256: hex('4'), readOnly: true },
        packet: { path: `${ROOT}/packet.img`, sha256: hex('7'), size: 4096 },
        scratch: { path: `${ROOT}/scratch.img`, size: SCRATCH_DISK_BYTES },
        resources: { cpus: 2, memoryMiB: 2048 },
        deadlineSeconds: 600,
    });
    for (const part of [description, description.kernel, description.initrd, description.root, description.packet, description.scratch, description.resources])
        expect(Object.isFrozen(part)).toBe(true);
    // The scratch receipt's device and inode stay on the host.
    expect(Object.keys(description.scratch)).toEqual(['path', 'size']);

    const bytes = serializeLaunchDescription(description);
    expect(Object.keys(JSON.parse(bytes.toString('utf8')))).toEqual(['version', 'run', 'kernel', 'initrd', 'root', 'packet', 'scratch', 'resources', 'deadlineSeconds']);
    expect(JSON.parse(bytes.toString('utf8'))).toEqual(description);
    expect(bytes.equals(serializeLaunchDescription(launchDescription(input())))).toBe(true);
});

test('an identity without an initrd, booted without one, sends null', () => {
    const description = launchDescription(input({ identity: identity(id => { id.initrd = null; }), initrdPath: null }));
    expect(description.initrd).toBeNull();
    expect(JSON.parse(serializeLaunchDescription(description).toString()).initrd).toBeNull();
});

test('the identity is revalidated, and only a read-only root is accepted', () => {
    expect(() => launchDescription(input({ identity: identity(id => { id.devices.pop(); }) }))).toThrow(GuestIdentityError);
    expect(() => launchDescription(input({ identity: identity(id => { id.extra = 1; }) }))).toThrow(GuestIdentityError);
    refusal(() => launchDescription(input({ identity: identity(id => { id.root.readOnly = false; }) })), 'root.readOnly', /clone provenance/);
});

test('initrd presence must match the identity both ways', () => {
    refusal(() => launchDescription(input({ initrdPath: null })), 'initrd.path', /required/);
    refusal(() => launchDescription(input({ identity: identity(id => { id.initrd = null; }) })), 'initrd.path', /must be null/);
});

test('boot paths must be absolute and normalized', () => {
    for (const [field, change] of [
        ['kernel.path', { kernelPath: 'vmlinuz' }], ['kernel.path', { kernelPath: '/a/../vmlinuz' }], ['kernel.path', { kernelPath: '/' }],
        ['root.path', { rootPath: '/a/b/' }], ['root.path', { rootPath: '/a\0b' }], ['initrd.path', { initrdPath: 'initrd' }],
    ] as const) refusal(() => launchDescription(input(change as Partial<LaunchDescriptionInput>)), field, /absolute, normalized/);
});

test('every boot path is refused where it equals an allocation path, naming the field and the role', () => {
    const allocations = { packet: packetImagePath(RUN), scratch: scratchDiskPath(RUN) };
    for (const [field, key] of [['root.path', 'rootPath'], ['kernel.path', 'kernelPath'], ['initrd.path', 'initrdPath']] as const)
        for (const [role, path] of Object.entries(allocations))
            refusal(() => launchDescription(input({ [key]: path })), field, `aliases ${role}.path`);
});

test('the receipts are bound to this run, and the packet to the 7h size rules', () => {
    refusal(() => launchDescription(input({ packet: { path: '/elsewhere/packet.img', sha256: hex('7'), size: 4096 } })), 'packet.path');
    refusal(() => launchDescription(input({ packet: { path: packetImagePath(RUN), sha256: 'A'.repeat(64), size: 4096 } })), 'packet.sha256');
    for (const size of [0, 2048, 2559, 2561, 4097, PACKET_LIMITS.imageMaxBytes + 512, 1.5, '4096' as never])
        refusal(() => launchDescription(input({ packet: { path: packetImagePath(RUN), sha256: hex('7'), size } })), 'packet.size');
    for (const size of [PACKET_SIZE.min, PACKET_LIMITS.imageMaxBytes])
        expect(launchDescription(input({ packet: { path: packetImagePath(RUN), sha256: hex('7'), size } })).packet.size).toBe(size);
    refusal(() => launchDescription(input({ scratch: { path: '/elsewhere/scratch.img', size: SCRATCH_DISK_BYTES, dev: 1, ino: 2 } })), 'scratch.path');
    refusal(() => launchDescription(input({ scratch: { path: scratchDiskPath(RUN), size: SCRATCH_DISK_BYTES - 1, dev: 1, ino: 2 } })), 'scratch.size');
    refusal(() => launchDescription(input({ run: { ...RUN, id: 'not-a-run' } })), 'run');
});

test('the deadline is an integer number of seconds from 1 to 3600', () => {
    for (const deadlineSeconds of [0, -1, 3601, 1.5, Number.NaN]) refusal(() => launchDescription(input({ deadlineSeconds })), 'deadlineSeconds');
    for (const deadlineSeconds of [1, 3600]) expect(launchDescription(input({ deadlineSeconds })).deadlineSeconds).toBe(deadlineSeconds);
});

test('the kernel command line is split as the kernel splits it', () => {
    expect(commandLineParameters('a b  c')).toEqual(['a', 'b', 'c']);
    expect(commandLineParameters('x="one two" y')).toEqual(['x=one two', 'y']);
    expect(commandLineParameters('"console=hvc0 quiet" ro')).toEqual(['console=hvc0 quiet', 'ro']);
    expect(commandLineParameters('')).toEqual([]);
});

test('no console or early console may be routed to the verdict port; ttynull and others are permitted', () => {
    for (const line of [
        'console=hvc0', 'ro console=hvc1 quiet', 'console=ttyS0,115200n8', 'console=ttyAMA0', 'console="hvc0"', '"console=hvc0"',
        'console=ttynull console=hvc0', 'earlycon', 'earlycon=pl011,0x9000000', 'quiet "earlycon"',
    ]) {
        expect(consoleFault(line), line).not.toBeNull();
        refusal(() => launchDescription(input({ identity: identity(id => { id.kernel.commandLine = line; }) })), 'kernel.commandLine');
    }
    // The 7g fixture's own command line names hvc1, so it is refused here.
    refusal(() => launchDescription(input({ identity: guestInput() })), 'kernel.commandLine', /hvc1/);
    for (const line of ['console=ttynull', 'console=tty0 ro', 'quiet ro', 'init=/sbin/init console=ttynull', 'consoleblank=0', 'xconsole=hvc0']) {
        expect(consoleFault(line), line).toBeNull();
        expect(launchDescription(input({ identity: identity(id => { id.kernel.commandLine = line; }) })).kernel.commandLine).toBe(line);
    }
});

test('the accepted command line is preserved byte for byte', () => {
    const line = 'root=/dev/vda ro  init=/init "a=b c" quiet console=ttynull';
    const description = launchDescription(input({ identity: identity(id => { id.kernel.commandLine = line; }) }));
    expect(JSON.parse(serializeLaunchDescription(description).toString('utf8')).kernel.commandLine).toBe(line);
});

test('a description over the wire bound is refused before it can be sent', () => {
    const long = `/Users/runner/${'p'.repeat(LAUNCH_DESCRIPTION_MAX_BYTES)}`;
    const description = launchDescription(input({ rootPath: long }));
    refusal(() => serializeLaunchDescription(description), 'description', /wire bound/);
});

test('a description of exactly the wire bound is sent; one byte more is refused', () => {
    const base = serializeLaunchDescription(launchDescription(input({ rootPath: '/r' }))).length;
    const atBound = `/${'r'.repeat(LAUNCH_DESCRIPTION_MAX_BYTES - base + 1)}`;
    expect(serializeLaunchDescription(launchDescription(input({ rootPath: atBound }))).length).toBe(LAUNCH_DESCRIPTION_MAX_BYTES);
    refusal(() => serializeLaunchDescription(launchDescription(input({ rootPath: `${atBound}r` }))), 'description', /wire bound/);
});
