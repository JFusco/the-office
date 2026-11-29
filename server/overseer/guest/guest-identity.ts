import { dirname, isAbsolute, posix, resolve } from 'node:path';
import { canonicalDevices, GuestIdentityError, readArray, readRecord, ROOT, type GuestDevice } from './guest-devices';

export { GuestIdentityError } from './guest-devices';

/**
 * What a guest receipt is bound to (#782): the host and launcher, the booted kernel and its exact
 * command line, the initrd, the root image and its mode, the resources and the closed device
 * inventory. Each reader's provider identity adds its measured executable and the invocation its
 * reviewed builder produced, with Codex's selected `bwrap`.
 *
 * Policy is bound through these fields, not through a separate document (delegated engineering
 * decision, #782 FIND-002). The outer policy is this effective VM configuration. The guest-internal
 * policy is the content of the pinned root image and initrd. Each reader's restrictions are its
 * provider identity and invocation. A later slice that lets any policy arrive from elsewhere must bind
 * those bytes here first, under a new receipt shape that older evidence cannot match.
 *
 * These constructors only validate what they are given and return frozen, detached copies. Resolving
 * files and measuring their bytes belongs to the trusted producer that builds a receipt.
 */

export interface GuestIdentity {
    readonly host: { readonly os: { readonly build: string; readonly arch: 'arm64' } };
    readonly launcher: { readonly path: string; readonly sha256: string };
    readonly kernel: { readonly sha256: string; readonly commandLine: string };
    readonly initrd: { readonly sha256: string } | null;
    readonly root: { readonly sha256: string; readonly readOnly: boolean };
    readonly resources: { readonly cpus: number; readonly memoryMiB: number };
    readonly devices: readonly GuestDevice[];
}

interface ProviderFacts {
    readonly path: string;
    readonly version: string;
    readonly platform: 'linux-arm64';
    readonly sha256: string;
    readonly argv: readonly string[];
    readonly tools: readonly string[];
}
export type ClaudeGuestProvider = ProviderFacts & { readonly provider: 'claude'; readonly bwrap?: never };
export type CodexGuestProvider = ProviderFacts & { readonly provider: 'codex'; readonly bwrap: { readonly path: string; readonly sha256: string } };
export type GuestProviderIdentity = ClaudeGuestProvider | CodexGuestProvider;

const DIGEST = /^[0-9a-f]{64}$/;
const BUILD = /^[0-9A-Za-z.]{1,32}$/;
const VERSION = /^[0-9A-Za-z.+-]{1,64}$/;
/** Printable ASCII; arm64's `COMMAND_LINE_SIZE` is 2048 bytes including the terminator. */
const COMMAND_LINE = /^[\x20-\x7e]{1,2047}$/;
const CPUS = { min: 1, max: 64 }, MEMORY_MIB = { min: 256, max: 65536 };

function fault(field: string, reason: string): never {
    throw new GuestIdentityError(field, reason);
}

function digest(value: unknown, field: string): string {
    return typeof value === 'string' && DIGEST.test(value) ? value : fault(field, 'must be 64 lower-case hex characters');
}
function matching(value: unknown, pattern: RegExp, field: string, what: string): string {
    return typeof value === 'string' && pattern.test(value) ? value : fault(field, `must be ${what}`);
}
function literal<T extends string>(value: unknown, expected: T, field: string): T {
    return value === expected ? expected : fault(field, `must be ${expected}`);
}
function bounded(value: unknown, range: { min: number; max: number }, field: string): number {
    return Number.isSafeInteger(value) && (value as number) >= range.min && (value as number) <= range.max
        ? value as number : fault(field, `must be an integer from ${range.min} to ${range.max}`);
}
/** An absolute, normalized host path that names a file: never a filesystem root, never with a NUL. */
function hostFile(value: unknown, field: string): string {
    return typeof value === 'string' && !value.includes('\0') && isAbsolute(value) && resolve(value) === value && dirname(value) !== value
        ? value : fault(field, 'must be an absolute, normalized host file path');
}
function guestFile(value: unknown, field: string): string {
    return typeof value === 'string' && !value.includes('\0') && posix.isAbsolute(value) && posix.normalize(value) === value && !value.endsWith('/')
        ? value : fault(field, 'must be an absolute, normalized guest file path');
}
function strings(value: unknown, field: string): readonly string[] {
    return Object.freeze(readArray(value, field, (element, at) =>
        typeof element === 'string' && !element.includes('\0') ? element : fault(at, 'must be a string with no NUL')));
}

/**
 * A strictly validated, frozen guest identity. The first schema fault throws a `GuestIdentityError`
 * naming its field. An input that cannot even be inspected (a revoked proxy, a throwing trap) may throw
 * something else; the comparators in `guest-receipt.ts` are the boundary that maps any such exception to
 * a `(root)` mismatch.
 */
export function guestIdentity(input: unknown): GuestIdentity {
    const top = readRecord(input, ROOT);
    top.only(['host', 'launcher', 'kernel', 'initrd', 'root', 'resources', 'devices']);

    const host = readRecord(top.field('host'), 'host');
    host.only(['os']);
    const os = readRecord(host.field('os'), 'host.os');
    os.only(['build', 'arch']);
    const build = matching(os.field('build'), BUILD, 'host.os.build', '1 to 32 characters from [0-9A-Za-z.]');
    const arch = literal(os.field('arch'), 'arm64', 'host.os.arch');

    const launcher = readRecord(top.field('launcher'), 'launcher');
    launcher.only(['path', 'sha256']);
    const launcherPath = hostFile(launcher.field('path'), 'launcher.path');
    const launcherSha = digest(launcher.field('sha256'), 'launcher.sha256');

    const kernel = readRecord(top.field('kernel'), 'kernel');
    kernel.only(['sha256', 'commandLine']);
    const kernelSha = digest(kernel.field('sha256'), 'kernel.sha256');
    const commandLine = matching(kernel.field('commandLine'), COMMAND_LINE, 'kernel.commandLine', '1 to 2047 printable ASCII characters');

    const initrdValue = top.field('initrd');
    let initrd: GuestIdentity['initrd'] = null;
    if (initrdValue !== null) {
        const record = readRecord(initrdValue, 'initrd');
        record.only(['sha256']);
        initrd = Object.freeze({ sha256: digest(record.field('sha256'), 'initrd.sha256') });
    }

    const root = readRecord(top.field('root'), 'root');
    root.only(['sha256', 'readOnly']);
    const rootSha = digest(root.field('sha256'), 'root.sha256');
    const readOnly = root.field('readOnly');
    if (typeof readOnly !== 'boolean') fault('root.readOnly', 'must be true or false');

    const resources = readRecord(top.field('resources'), 'resources');
    resources.only(['cpus', 'memoryMiB']);
    const cpus = bounded(resources.field('cpus'), CPUS, 'resources.cpus');
    const memoryMiB = bounded(resources.field('memoryMiB'), MEMORY_MIB, 'resources.memoryMiB');

    const devices = canonicalDevices(top.field('devices'), 'devices');

    return Object.freeze({
        host: Object.freeze({ os: Object.freeze({ build, arch }) }),
        launcher: Object.freeze({ path: launcherPath, sha256: launcherSha }),
        kernel: Object.freeze({ sha256: kernelSha, commandLine }),
        initrd,
        root: Object.freeze({ sha256: rootSha, readOnly: readOnly as boolean }),
        resources: Object.freeze({ cpus, memoryMiB }),
        devices,
    });
}

const PROVIDER_FIELDS = ['provider', 'path', 'version', 'platform', 'sha256', 'argv', 'tools'] as const;

/** A strictly validated, frozen provider identity: `bwrap` is required for Codex and refused for Claude. */
export function guestProviderIdentity(input: unknown): GuestProviderIdentity {
    const top = readRecord(input, ROOT);
    const provider = top.field('provider');
    if (provider !== 'claude' && provider !== 'codex') fault('provider', 'must be claude or codex');
    top.only(provider === 'codex' ? [...PROVIDER_FIELDS, 'bwrap'] : PROVIDER_FIELDS);
    const facts: ProviderFacts = {
        path: guestFile(top.field('path'), 'path'),
        version: matching(top.field('version'), VERSION, 'version', '1 to 64 characters from [0-9A-Za-z.+-]'),
        platform: literal(top.field('platform'), 'linux-arm64', 'platform'),
        sha256: digest(top.field('sha256'), 'sha256'),
        argv: strings(top.field('argv'), 'argv'),
        tools: strings(top.field('tools'), 'tools'),
    };
    if (provider === 'claude') return Object.freeze({ provider, ...facts });
    const bwrap = readRecord(top.field('bwrap'), 'bwrap');
    bwrap.only(['path', 'sha256']);
    return Object.freeze({
        provider: 'codex', ...facts,
        bwrap: Object.freeze({ path: guestFile(bwrap.field('path'), 'bwrap.path'), sha256: digest(bwrap.field('sha256'), 'bwrap.sha256') }),
    });
}
