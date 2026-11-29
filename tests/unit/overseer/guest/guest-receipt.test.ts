import { expect, test, vi } from 'vitest';
import * as identities from '../../../../server/overseer/guest/guest-identity';
import { guestIdentity, guestProviderIdentity, type ClaudeGuestProvider, type CodexGuestProvider, type GuestIdentity, type GuestProviderIdentity } from '../../../../server/overseer/guest/guest-identity';
import { compareGuestIdentity, compareGuestProvider, type GuestInnerReceipt, type GuestOuterReceipt } from '../../../../server/overseer/guest/guest-receipt';
import { claudeInput, codexInput, guestInput, hex } from './guest-world';

const guestWith = (change: (input: Record<string, any>) => void) => { const input = guestInput(); change(input); return input; };
const codexWith = (change: (input: Record<string, any>) => void) => { const input = codexInput(); change(input); return input; };
const claudeWith = (change: (input: Record<string, any>) => void) => { const input = claudeInput(); change(input); return input; };
const current = () => guestIdentity(guestInput());

function claudeProvider(): ClaudeGuestProvider {
    const provider = guestProviderIdentity(claudeInput());
    if (provider.provider !== 'claude') throw new Error('expected the Claude variant');
    return provider;
}
function codexProvider(): CodexGuestProvider {
    const provider = guestProviderIdentity(codexInput());
    if (provider.provider !== 'codex') throw new Error('expected the Codex variant');
    return provider;
}

/** Every leaf of a fully populated fixture, with each array one field. */
function leaves(value: Record<string, any>, prefix = ''): string[] {
    return Object.entries(value).flatMap(([key, child]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return child !== null && typeof child === 'object' && !Array.isArray(child) ? leaves(child, path) : [path];
    });
}

/** One variable binding changed at a time, each with the field it must be reported at. */
const GUEST_DRIFT: [string, (input: Record<string, any>) => void][] = [
    ['host.os.build', input => { input.host.os.build = '24D81'; }],
    ['host.os.arch', input => { input.host.os.arch = 'x86_64'; }],
    ['launcher.path', input => { input.launcher.path = '/Users/runner/overseer/guest/launcher-2'; }],
    ['launcher.sha256', input => { input.launcher.sha256 = hex('9'); }],
    ['kernel.sha256', input => { input.kernel.sha256 = hex('9'); }],
    ['kernel.commandLine', input => { input.kernel.commandLine = 'console=hvc0 ro quiet'; }],
    ['initrd', input => { input.initrd = null; }],
    ['initrd.sha256', input => { input.initrd.sha256 = hex('9'); }],
    ['root.sha256', input => { input.root.sha256 = hex('9'); }],
    ['root.readOnly', input => { input.root.readOnly = false; }],
    ['resources.cpus', input => { input.resources.cpus = 4; }],
    ['resources.memoryMiB', input => { input.resources.memoryMiB = 4096; }],
    ['devices', input => { input.devices = input.devices.filter((device: { role: string }) => device.role !== 'scratch'); }],
];

const PROVIDER_DRIFT: [string, (input: Record<string, any>) => void][] = [
    ['path', input => { input.path = '/opt/readers/codex/codex-2'; }],
    ['version', input => { input.version = '0.167.0-alpha.4.2'; }],
    ['platform', input => { input.platform = 'linux-x64'; }],
    ['sha256', input => { input.sha256 = hex('9'); }],
    ['argv', input => { [input.argv[2], input.argv[3]] = [input.argv[3], input.argv[2]]; }],
    ['tools', input => { input.tools = [...input.tools, 'apply_patch']; }],
    // The same helper bytes at another path, and other bytes at the same path, are each a drift.
    ['bwrap.path', input => { input.bwrap.path = '/opt/codex/codex-resources/bwrap'; }],
    ['bwrap.sha256', input => { input.bwrap.sha256 = hex('9'); }],
];

test('independently built equal identities match, whatever the device order', () => {
    expect(compareGuestIdentity(guestInput(), current())).toEqual({ matches: true });
    expect(compareGuestIdentity(guestWith(input => { input.devices.reverse(); }), current())).toEqual({ matches: true });
    expect(compareGuestIdentity(guestIdentity(guestInput()), guestIdentity(guestWith(input => { input.devices.reverse(); })))).toEqual({ matches: true });
    expect(compareGuestProvider(codexInput(), codexProvider())).toEqual({ matches: true });
    expect(compareGuestProvider(claudeInput(), claudeProvider())).toEqual({ matches: true });
    const bare = guestWith(input => { input.initrd = null; input.root.readOnly = false; });
    expect(compareGuestIdentity(bare, guestIdentity(bare))).toEqual({ matches: true });
});

test('one changed guest binding is reported at exactly its field, from either side', () => {
    for (const [field, change] of GUEST_DRIFT) {
        expect(compareGuestIdentity(guestWith(change), current()), field).toEqual({ matches: false, field });
        // Swapped sides: a validation fault on the current side is still the drift.
        expect(compareGuestIdentity(guestInput(), guestWith(change) as unknown as GuestIdentity), `${field} swapped`).toEqual({ matches: false, field });
    }
});

test('the drift table covers every field of a fully populated identity', () => {
    const covered = new Set(GUEST_DRIFT.map(([field]) => field));
    // `initrd` itself is the presence check; its digest is a leaf of the populated fixture.
    expect([...covered].sort()).toEqual([...leaves(guestInput()), 'initrd'].sort());
    const providerCovered = new Set([...PROVIDER_DRIFT.map(([field]) => field), 'provider']);
    expect([...providerCovered].sort()).toEqual(leaves(codexInput()).sort());
});

test('one changed provider binding is reported at exactly its field', () => {
    for (const [field, change] of PROVIDER_DRIFT) {
        expect(compareGuestProvider(codexWith(change), codexProvider()), field).toEqual({ matches: false, field });
        expect(compareGuestProvider(codexInput(), codexWith(change) as unknown as GuestProviderIdentity), `${field} swapped`).toEqual({ matches: false, field });
    }
    // The discriminant: two valid variants differ first at the provider.
    expect(compareGuestProvider(claudeInput(), codexProvider())).toEqual({ matches: false, field: 'provider' });
    // Dropping one repeated `-c` and reordering the tools are each a drift of that one field.
    expect(compareGuestProvider(codexWith(input => { input.argv.splice(input.argv.indexOf('-c'), 1); }), codexProvider())).toEqual({ matches: false, field: 'argv' });
    expect(compareGuestProvider(claudeWith(input => { input.tools.reverse(); }), claudeProvider())).toEqual({ matches: false, field: 'tools' });
    expect(compareGuestProvider(claudeWith(input => { input.argv.push('--dangerously-skip-permissions'); }), claudeProvider())).toEqual({ matches: false, field: 'argv' });
});

test('comparing Claude provider facts skips both Codex helper lookups', () => {
    const provider = claudeProvider();
    const helperRead = vi.fn(() => undefined);
    const prototype = Object.defineProperty({}, 'bwrap', { get: helperRead });
    const facts = Object.assign(Object.create(prototype), provider);
    const build = vi.spyOn(identities, 'guestProviderIdentity').mockReturnValue(facts);
    try {
        expect(compareGuestProvider(provider, provider)).toEqual({ matches: true });
        expect(build).toHaveBeenCalledTimes(2);
        expect(helperRead).not.toHaveBeenCalled();
    } finally {
        build.mockRestore();
    }
});

test('extra keys on the current side, at the top and nested, are mismatches on both comparators', () => {
    const extra = (base: Record<string, any>, change: (input: Record<string, any>) => void) => { change(base); return base as never; };
    expect(compareGuestIdentity(guestInput(), extra(guestInput(), input => { input.share = '/Users'; }))).toEqual({ matches: false, field: 'share' });
    expect(compareGuestIdentity(guestInput(), extra(guestInput(), input => { input.kernel.args = 'x'; }))).toEqual({ matches: false, field: 'kernel.args' });
    expect(compareGuestProvider(codexInput(), extra(codexInput(), input => { input.env = {}; }))).toEqual({ matches: false, field: 'env' });
    expect(compareGuestProvider(codexInput(), extra(codexInput(), input => { input.bwrap.args = []; }))).toEqual({ matches: false, field: 'bwrap.args' });
});

test('malformed recorded values are mismatches, never exceptions', () => {
    for (const value of [null, undefined, 'identity', 7, [], new Map()]) {
        expect(compareGuestIdentity(value, current())).toEqual({ matches: false, field: '(root)' });
        expect(compareGuestProvider(value, codexProvider())).toEqual({ matches: false, field: '(root)' });
    }
    expect(compareGuestIdentity(guestWith(input => { delete input.root; }), current())).toEqual({ matches: false, field: 'root' });
    expect(compareGuestProvider(codexWith(input => { delete input.bwrap; }), codexProvider())).toEqual({ matches: false, field: 'bwrap' });
});

test('the first fault or drift is reported in a fixed order', () => {
    // Two valid drifts: the earlier field in comparison order.
    expect(compareGuestIdentity(guestWith(input => { input.resources.cpus = 4; input.launcher.sha256 = hex('9'); }), current())).toEqual({ matches: false, field: 'launcher.sha256' });
    // A validation fault takes precedence over an earlier valid drift.
    expect(compareGuestIdentity(guestWith(input => { input.launcher.sha256 = hex('9'); input.resources.cpus = 0; }), current())).toEqual({ matches: false, field: 'resources.cpus' });
    // A fault on the recorded side is reported before one on the current side.
    expect(compareGuestIdentity(guestWith(input => { input.root.sha256 = 'x'; }), guestWith(input => { input.kernel.sha256 = 'x'; }) as never)).toEqual({ matches: false, field: 'root.sha256' });
    // Several unexpected keys: the lexically first, whatever the insertion order.
    expect(compareGuestIdentity(guestWith(input => { input.zeta = 1; input.mid = 2; input.alpha = 3; }), current())).toEqual({ matches: false, field: 'alpha' });
});

test('an accessor is refused without being invoked, and an uninspectable value is a root mismatch', () => {
    let invoked = false;
    const getter = guestInput();
    getter.launcher = { path: getter.launcher.path, get sha256() { invoked = true; throw new Error('read'); } };
    expect(compareGuestIdentity(getter, current())).toEqual({ matches: false, field: 'launcher.sha256' });
    expect(invoked).toBe(false);
    const trap = () => { throw new Error('uninspectable'); };
    const proxy = new Proxy({}, { ownKeys: trap, getOwnPropertyDescriptor: trap, getPrototypeOf: trap });
    expect(compareGuestIdentity(proxy, current())).toEqual({ matches: false, field: '(root)' });
    expect(compareGuestProvider(proxy, codexProvider())).toEqual({ matches: false, field: '(root)' });
    const nested = guestInput();
    nested.kernel = new Proxy({ ...nested.kernel }, { ownKeys: trap });
    expect(compareGuestIdentity(nested, current())).toEqual({ matches: false, field: '(root)' });
});

test('an opaque exception during validation gives a root mismatch on either side', () => {
    const exception = Proxy.revocable({}, {});
    exception.revoke();
    let faults = 0;
    const unreadable = new Proxy({}, { getPrototypeOf() { faults++; throw exception.proxy; } });
    const mismatch = { matches: false, field: '(root)' };

    expect(compareGuestIdentity(unreadable, current())).toEqual(mismatch);
    expect(compareGuestIdentity(current(), unreadable as GuestIdentity)).toEqual(mismatch);
    expect(compareGuestProvider(unreadable, codexProvider())).toEqual(mismatch);
    expect(compareGuestProvider(codexProvider(), unreadable as GuestProviderIdentity)).toEqual(mismatch);
    expect(faults).toBe(4);
});

test('receipts pair each reader profile only with its own provider', () => {
    const identity = current();
    const outer: GuestOuterReceipt<string> = { backend: 'linux-vm', identity, qualification: 'battery' };
    const claude: GuestInnerReceipt<string> = { backend: 'linux-vm', identity, qualification: 'battery', profile: 'claude-reader', provider: claudeProvider() };
    const codex: GuestInnerReceipt<string> = { backend: 'linux-vm', identity, qualification: 'battery', profile: 'codex-reader', provider: codexProvider() };
    // @ts-expect-error a Claude reader cannot carry the Codex provider
    const crossed: GuestInnerReceipt<string> = { backend: 'linux-vm', identity, qualification: 'battery', profile: 'claude-reader', provider: codexProvider() };
    const { bwrap: _helper, ...withoutHelper } = codexProvider();
    // @ts-expect-error the Codex provider needs its bwrap
    const helperless: CodexGuestProvider = withoutHelper;
    // @ts-expect-error the Claude provider never carries a bwrap
    const carrying: ClaudeGuestProvider = { ...claudeProvider(), bwrap: codexProvider().bwrap };
    // @ts-expect-error a guest receipt is only for the linux-vm backend
    const seatbelt: GuestOuterReceipt<string> = { backend: 'srt-seatbelt', identity, qualification: 'battery' };
    expect([outer, claude, codex, crossed, helperless, carrying, seatbelt].map(receipt => typeof receipt)).toEqual(Array(7).fill('object'));
    expect(compareGuestProvider(claude.provider, codex.provider)).toEqual({ matches: false, field: 'provider' });
});
