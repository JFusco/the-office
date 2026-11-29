import { isDeepStrictEqual } from 'node:util';
import { GuestIdentityError, guestIdentity, guestProviderIdentity, type ClaudeGuestProvider, type CodexGuestProvider, type GuestIdentity, type GuestProviderIdentity } from './guest-identity';

/**
 * What a guest receipt is bound to, and the comparison a later eligibility check uses (#782). The
 * qualification a receipt carries belongs to the battery slice, so it stays generic here. A reader of
 * decoded receipts must check `backend` and the profile/provider pair before comparing identities.
 */

export interface GuestOuterReceipt<Q> {
    readonly backend: 'linux-vm';
    readonly identity: GuestIdentity;
    readonly qualification: Q;
}

interface InnerFacts<Q> {
    readonly backend: 'linux-vm';
    readonly identity: GuestIdentity;
    readonly qualification: Q;
}
/** Each reader profile pairs only with its own provider's identity. */
export type GuestInnerReceipt<Q> =
    | InnerFacts<Q> & { readonly profile: 'claude-reader'; readonly provider: ClaudeGuestProvider }
    | InnerFacts<Q> & { readonly profile: 'codex-reader'; readonly provider: CodexGuestProvider };

export type IdentityMatch = { readonly matches: true } | { readonly matches: false; readonly field: string };

const MATCH: IdentityMatch = Object.freeze({ matches: true });
const mismatch = (field: string): IdentityMatch => Object.freeze({ matches: false, field });

type Validated<T> = { ok: true; value: T } | { ok: false; field: string };
function validated<T>(build: (input: unknown) => T, value: unknown): Validated<T> {
    try { return { ok: true, value: build(value) }; }
    catch (error) { return { ok: false, field: GuestIdentityError.fieldOf(error) }; }
}

/** The guest facts in comparison order; `devices` is one canonical field. */
const GUEST_ORDER: readonly (readonly [string, (identity: GuestIdentity) => unknown])[] = [
    ['host.os.build', identity => identity.host.os.build],
    ['host.os.arch', identity => identity.host.os.arch],
    ['launcher.path', identity => identity.launcher.path],
    ['launcher.sha256', identity => identity.launcher.sha256],
    ['kernel.sha256', identity => identity.kernel.sha256],
    ['kernel.commandLine', identity => identity.kernel.commandLine],
    ['initrd', identity => identity.initrd !== null],
    ['initrd.sha256', identity => identity.initrd?.sha256 ?? null],
    ['root.sha256', identity => identity.root.sha256],
    ['root.readOnly', identity => identity.root.readOnly],
    ['resources.cpus', identity => identity.resources.cpus],
    ['resources.memoryMiB', identity => identity.resources.memoryMiB],
    ['devices', identity => identity.devices],
];

/** The provider facts in comparison order; `argv` and `tools` are each one ordered field. */
const PROVIDER_ORDER: readonly (readonly [string, (identity: GuestProviderIdentity) => unknown])[] = [
    ['provider', identity => identity.provider],
    ['path', identity => identity.path],
    ['version', identity => identity.version],
    ['platform', identity => identity.platform],
    ['sha256', identity => identity.sha256],
    ['argv', identity => identity.argv],
    ['tools', identity => identity.tools],
    ['bwrap.path', identity => identity.provider === 'codex' ? identity.bwrap.path : null],
    ['bwrap.sha256', identity => identity.provider === 'codex' ? identity.bwrap.sha256 : null],
];

function compare<T>(build: (input: unknown) => T, order: readonly (readonly [string, (identity: T) => unknown])[], recorded: unknown, current: unknown): IdentityMatch {
    const before = validated(build, recorded);
    if (!before.ok) return mismatch(before.field);
    const now = validated(build, current);
    if (!now.ok) return mismatch(now.field);
    for (const [field, pick] of order) if (!isDeepStrictEqual(pick(before.value), pick(now.value))) return mismatch(field);
    return MATCH;
}

/**
 * Whether a recorded guest identity is the current one. Both sides are revalidated strictly, recorded
 * first, and a validation fault on either side is the mismatch. Otherwise the first differing field,
 * in comparison order. Never throws.
 */
export function compareGuestIdentity(recorded: unknown, current: GuestIdentity): IdentityMatch {
    return compare(guestIdentity, GUEST_ORDER, recorded, current);
}

/** The same for a reader's provider identity. */
export function compareGuestProvider(recorded: unknown, current: GuestProviderIdentity): IdentityMatch {
    return compare(guestProviderIdentity, PROVIDER_ORDER, recorded, current);
}
