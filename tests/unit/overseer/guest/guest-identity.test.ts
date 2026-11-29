import { expect, test } from 'vitest';
import { GuestIdentityError, guestIdentity, guestProviderIdentity } from '../../../../server/overseer/guest/guest-identity';
import { compareGuestProvider } from '../../../../server/overseer/guest/guest-receipt';
import { claudeInput, codexInput, guestInput, hex } from './guest-world';

/** The field a constructor's refusal names. */
function refusal(build: (input: unknown) => unknown, input: unknown): string {
    try { build(input); }
    catch (error) {
        expect(error).toBeInstanceOf(GuestIdentityError);
        return (error as GuestIdentityError).field;
    }
    throw new Error('expected a refusal');
}
const guestWith = (change: (input: Record<string, any>) => void) => { const input = guestInput(); change(input); return input; };
const codexWith = (change: (input: Record<string, any>) => void) => { const input = codexInput(); change(input); return input; };
const claudeWith = (change: (input: Record<string, any>) => void) => { const input = claudeInput(); change(input); return input; };

test('a valid identity is canonical, frozen at every level and detached from its input', () => {
    const input = guestInput();
    const identity = guestIdentity(input);
    expect(identity).toEqual({
        host: { os: { build: '24D70', arch: 'arm64' } },
        launcher: { path: '/Users/runner/overseer/guest/launcher', sha256: hex('1') },
        kernel: { sha256: hex('2'), commandLine: 'console=hvc1 ro quiet' },
        initrd: { sha256: hex('3') },
        root: { sha256: hex('4'), readOnly: true },
        resources: { cpus: 2, memoryMiB: 2048 },
        devices: [{ role: 'packet', kind: 'block', readOnly: true }, { role: 'scratch', kind: 'block', readOnly: false }, { role: 'verdict', kind: 'serial', hostInput: false }],
    });
    for (const part of [identity, identity.host, identity.host.os, identity.launcher, identity.kernel, identity.initrd, identity.root, identity.resources, identity.devices, ...identity.devices])
        expect(Object.isFrozen(part)).toBe(true);
    input.launcher.sha256 = hex('9');
    input.devices.pop();
    expect(identity.launcher.sha256).toBe(hex('1'));
    expect(identity.devices).toHaveLength(3);
    expect(() => { (identity.launcher as { sha256: string }).sha256 = hex('9'); }).toThrow(TypeError);
    expect(identity.launcher.sha256).toBe(hex('1'));
});

test('both root modes and both initrd forms are identities of their own', () => {
    expect(guestIdentity(guestWith(input => { input.root.readOnly = false; })).root).toEqual({ sha256: hex('4'), readOnly: false });
    expect(guestIdentity(guestWith(input => { input.initrd = null; })).initrd).toBeNull();
    expect(refusal(guestIdentity, guestWith(input => { input.root.readOnly = 'true'; }))).toBe('root.readOnly');
    expect(refusal(guestIdentity, guestWith(input => { delete input.root.readOnly; }))).toBe('root.readOnly');
    expect(refusal(guestIdentity, guestWith(input => { delete input.initrd; }))).toBe('initrd');
    expect(refusal(guestIdentity, guestWith(input => { input.initrd = undefined; }))).toBe('initrd');
    expect(refusal(guestIdentity, guestWith(input => { input.initrd = { sha256: 'x' }; }))).toBe('initrd.sha256');
    expect(refusal(guestIdentity, guestWith(input => { input.initrd = { sha256: hex('3'), path: '/boot/initrd' }; }))).toBe('initrd.path');
});

test('each guest field is validated at its boundaries and a refusal names that field', () => {
    const cases: [string, (input: Record<string, any>) => void][] = [
        ['host.os.build', input => { input.host.os.build = ''; }],
        ['host.os.build', input => { input.host.os.build = 'a'.repeat(33); }],
        ['host.os.build', input => { input.host.os.build = '24D70 '; }],
        ['host.os.arch', input => { input.host.os.arch = 'x86_64'; }],
        ['launcher.path', input => { input.launcher.path = 'guest/launcher'; }],
        ['launcher.path', input => { input.launcher.path = 7; }],
        ['launcher.path', input => { input.launcher.path = '/'; }],
        ['launcher.path', input => { input.launcher.path = '/Users/runner/overseer/guest/laun\0cher'; }],
        ['launcher.path', input => { input.launcher.path = '/Users/runner/../launcher'; }],
        ['launcher.path', input => { input.launcher.path = '/Users/runner//launcher'; }],
        ['launcher.path', input => { input.launcher.path = '/Users/runner/launcher/'; }],
        ['launcher.sha256', input => { input.launcher.sha256 = 'A'.repeat(64); }],
        ['launcher.sha256', input => { input.launcher.sha256 = hex('1').slice(1); }],
        ['launcher.sha256', input => { input.launcher.sha256 = `${hex('1')}0`; }],
        ['kernel.sha256', input => { input.kernel.sha256 = 7; }],
        ['kernel.commandLine', input => { input.kernel.commandLine = ''; }],
        ['kernel.commandLine', input => { input.kernel.commandLine = 'a'.repeat(2048); }],
        ['kernel.commandLine', input => { input.kernel.commandLine = 'console=hvc1\nquiet'; }],
        ['kernel.commandLine', input => { input.kernel.commandLine = 'console=hvc1 é'; }],
        ['root.sha256', input => { input.root.sha256 = null; }],
        ['resources.cpus', input => { input.resources.cpus = 0; }],
        ['resources.cpus', input => { input.resources.cpus = 65; }],
        ['resources.cpus', input => { input.resources.cpus = 1.5; }],
        ['resources.cpus', input => { input.resources.cpus = '2'; }],
        ['resources.memoryMiB', input => { input.resources.memoryMiB = 255; }],
        ['resources.memoryMiB', input => { input.resources.memoryMiB = 65537; }],
        ['resources.memoryMiB', input => { input.resources.memoryMiB = Number.MAX_SAFE_INTEGER + 1; }],
        ['devices', input => { input.devices.shift(); }],
        ['devices[0].role', input => { input.devices[0] = { role: 'network', kind: 'block', readOnly: true }; }],
    ];
    for (const [field, change] of cases) expect(refusal(guestIdentity, guestWith(change)), field).toBe(field);
    // The edges themselves are accepted.
    for (const change of [
        (input: Record<string, any>) => { input.host.os.build = 'a'.repeat(32); },
        (input: Record<string, any>) => { input.kernel.commandLine = 'a'.repeat(2047); },
        (input: Record<string, any>) => { input.resources.cpus = 1; input.resources.memoryMiB = 256; },
        (input: Record<string, any>) => { input.resources.cpus = 64; input.resources.memoryMiB = 65536; },
    ]) expect(() => guestIdentity(guestWith(change))).not.toThrow();
});

test('shape faults, unexpected keys and the depth-first order of required fields', () => {
    for (const value of [null, undefined, 'identity', 7, [], new (class Identity {})()]) expect(refusal(guestIdentity, value), String(value)).toBe('(root)');
    expect(refusal(guestIdentity, guestWith(input => { input.network = 'nat'; }))).toBe('network');
    expect(refusal(guestIdentity, guestWith(input => { input.launcher.args = []; }))).toBe('launcher.args');
    expect(refusal(guestIdentity, guestWith(input => { input.host.os.kernel = '24.3.0'; }))).toBe('host.os.kernel');
    // An unexpected key is reported before any field, and earlier fields before later ones.
    expect(refusal(guestIdentity, guestWith(input => { input.share = '/Users'; input.host.os.build = ''; }))).toBe('share');
    expect(refusal(guestIdentity, guestWith(input => { input.host.os.build = ''; delete input.launcher; }))).toBe('host.os.build');
    expect(refusal(guestIdentity, guestWith(input => { delete input.launcher; input.resources.cpus = 0; }))).toBe('launcher');
    expect(refusal(guestIdentity, guestWith(input => { input.resources.cpus = 0; input.devices = []; }))).toBe('resources.cpus');
});

test('every record refuses a key it does not know, and a record without a prototype is read like any other', () => {
    const records: [string, (input: Record<string, any>) => Record<string, any>][] = [
        ['host', input => input.host], ['host.os', input => input.host.os], ['launcher', input => input.launcher], ['kernel', input => input.kernel],
        ['initrd', input => input.initrd], ['root', input => input.root], ['resources', input => input.resources],
    ];
    for (const [path, pick] of records) expect(refusal(guestIdentity, guestWith(input => { pick(input).extra = 1; })), path).toBe(`${path}.extra`);
    expect(refusal(guestProviderIdentity, claudeWith(input => { input.extra = 1; }))).toBe('extra');
    const bare = guestWith(input => { input.launcher = Object.assign(Object.create(null), input.launcher); });
    expect(guestIdentity(bare).launcher).toEqual({ path: '/Users/runner/overseer/guest/launcher', sha256: hex('1') });
    expect(refusal(guestIdentity, guestWith(input => { input.launcher = Object.assign(new (class Launcher {})(), input.launcher); }))).toBe('launcher');
});

test('provider identities take both variants, and only Codex carries its bwrap', () => {
    const claude = guestProviderIdentity(claudeInput()), codex = guestProviderIdentity(codexInput());
    expect(claude).toEqual(claudeInput());
    expect(codex).toEqual(codexInput());
    expect('bwrap' in claude).toBe(false);
    expect(refusal(guestProviderIdentity, codexWith(input => { delete input.bwrap; }))).toBe('bwrap');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap = null; }))).toBe('bwrap');
    expect(refusal(guestProviderIdentity, claudeWith(input => { input.bwrap = { path: '/usr/bin/bwrap', sha256: hex('7') }; }))).toBe('bwrap');
    expect(refusal(guestProviderIdentity, claudeWith(input => { input.bwrap = undefined; }))).toBe('bwrap');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap.path = 'bwrap'; }))).toBe('bwrap.path');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap.path = '/usr/bin/'; }))).toBe('bwrap.path');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap.path = '/usr/./bin/bwrap'; }))).toBe('bwrap.path');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap.sha256 = hex('G'); }))).toBe('bwrap.sha256');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.bwrap.version = '0.11.0'; }))).toBe('bwrap.version');
});

test('each provider field is validated and a refusal names that field', () => {
    const cases: [string, (input: Record<string, any>) => void][] = [
        ['provider', input => { input.provider = 'gemini'; }],
        ['provider', input => { delete input.provider; }],
        ['path', input => { input.path = 'codex'; }],
        ['path', input => { input.path = 7; }],
        ['path', input => { input.path = '/'; }],
        ['path', input => { input.path = '/opt/readers/codex/../codex'; }],
        ['path', input => { input.path = '/opt/readers/\0codex'; }],
        ['version', input => { input.version = ''; }],
        ['version', input => { input.version = '0.167 alpha'; }],
        ['version', input => { input.version = '1'.repeat(65); }],
        ['platform', input => { input.platform = 'linux-x64'; }],
        ['platform', input => { input.platform = 'darwin-arm64'; }],
        ['sha256', input => { input.sha256 = ''; }],
        ['argv', input => { input.argv = 'exec'; }],
        ['argv[3]', input => { input.argv[3] = 'gpt\0fixture'; }],
        ['argv[0]', input => { input.argv[0] = 7; }],
        ['tools', input => { input.tools = { 0: 'shell', length: 1 }; }],
        ['tools[0]', input => { input.tools[0] = null; }],
        ['unexpected', input => { input.unexpected = true; }],
    ];
    for (const [field, change] of cases) expect(refusal(guestProviderIdentity, codexWith(change)), field).toBe(field);
    expect(() => guestProviderIdentity(codexWith(input => { input.version = '1'.repeat(64); }))).not.toThrow();
    for (const value of [null, [], 'codex']) expect(refusal(guestProviderIdentity, value)).toBe('(root)');
});

test('array elements are checked in index order, each value before the next element is looked at', () => {
    const later = (argv: unknown[]) => { Object.defineProperty(argv, 2, { get: () => 'x', enumerable: true }); return argv; };
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = later([7, 'exec', 'x']); }))).toBe('argv[0]');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = later(['exec', 'exec', 'x']); }))).toBe('argv[2]');
    // A hole hidden by an extra key is found only when its index is reached.
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = Object.assign([7, , 'x'], { note: 1 }); }))).toBe('argv[0]');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = Object.assign(['exec', , 'x'], { note: 1 }); }))).toBe('argv[1]');
    expect(refusal(guestProviderIdentity, codexWith(input => { input.tools = ['shell', '\0']; input.argv = [null]; }))).toBe('argv[0]');
});

/** An array proxy whose `length` reads after the first report one element fewer. */
function shrinking(target: string[]): string[] {
    let reads = 0;
    return new Proxy(target, { get: (array, key, receiver) => key === 'length' ? (reads++ === 0 ? array.length : array.length - 1) : Reflect.get(array, key, receiver) });
}

test('a trailing element is bound even when later length reads would cut the walk short', () => {
    const longer = [...codexInput().argv, '--extra'];
    const identity = guestProviderIdentity(codexWith(input => { input.argv = shrinking([...longer]); }));
    expect(identity.argv).toEqual(longer);
    const current = guestProviderIdentity(codexInput());
    expect(compareGuestProvider(codexWith(input => { input.argv = shrinking([...longer]); }), current)).toEqual({ matches: false, field: 'argv' });
    expect(compareGuestProvider(codexInput(), { ...current, argv: shrinking([...longer]) })).toEqual({ matches: false, field: 'argv' });
});

test('a length descriptor shorter than the ordinary length cannot hide a trailing hole', () => {
    const current = guestProviderIdentity(codexInput());
    const holey = () => {
        const argv = [...current.argv];
        argv.length = current.argv.length + 1;
        return new Proxy(argv, {
            getOwnPropertyDescriptor: (array, key) => key === 'length'
                ? { value: current.argv.length, writable: true, enumerable: false, configurable: false } : Reflect.getOwnPropertyDescriptor(array, key),
        });
    };
    expect(compareGuestProvider(codexWith(input => { input.argv = holey(); }), current)).toEqual({ matches: false, field: 'argv' });
    expect(compareGuestProvider(codexInput(), { ...current, argv: holey() })).toEqual({ matches: false, field: 'argv' });
});

test('an index the array does not list as its own key is refused when it is reached', () => {
    const hiding = (target: string[], hidden: string) => new Proxy(target, { ownKeys: array => [...Reflect.ownKeys(array).filter(key => key !== hidden), 'note'] });
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = hiding([...input.argv], '1'); }))).toBe('argv[1]');
    // An earlier element's fault still comes first.
    expect(refusal(guestProviderIdentity, codexWith(input => { input.argv = hiding([7 as unknown as string, ...input.argv.slice(1)], '1'); }))).toBe('argv[0]');
});

test('an invocation keeps every element, including repeats and empty strings, and cannot be changed after', () => {
    const input = codexWith(next => { next.argv = [...next.argv, '', '-c', '-c']; });
    const identity = guestProviderIdentity(input);
    expect(identity.argv).toEqual(input.argv);
    expect(identity.argv.filter(arg => arg === '-c')).toHaveLength(input.argv.filter((arg: string) => arg === '-c').length);
    input.argv.length = 0;
    expect(identity.argv.length).toBeGreaterThan(0);
    expect(() => (identity.argv as string[]).push('--dangerously-bypass-approvals-and-sandbox')).toThrow(TypeError);
    expect(Object.isFrozen(identity.tools)).toBe(true);
    expect(Object.isFrozen(identity.provider === 'codex' ? identity.bwrap : null)).toBe(true);
});
