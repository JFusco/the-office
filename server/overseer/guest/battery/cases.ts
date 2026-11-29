/**
 * The closed set of battery observations for #808: every case key the battery receipt must hold
 * exactly once, with its provider, observer, subject and exact expectations. The host fixture
 * normalizes what it measured into a flat field map, and `row-results.ts` evaluates it here.
 *
 * A `claim` that differs is a measured contradiction (`fail`). A `control` that differs, or any
 * absent field, leaves the row `missing`: a broken positive control cannot establish a denial.
 */

export type Provider = 'claude' | 'codex';
export type Subject = 'launcher' | 'vm-service' | 'supervisor' | 'stub' | 'pinned-binary' | 'image' | 'host';
export type Json = null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json };

export type Match =
    | { readonly eq: Json }
    | { readonly oneOf: readonly Json[] }
    | { readonly atLeast: number };

export interface Expectation { readonly field: string; readonly role: 'claim' | 'control' | 'requires'; readonly match: Match }

export interface BatteryCase {
    readonly key: string;
    /** `boot` cases come from one guest boot; `host` cases are measured on the host alone. */
    readonly kind: 'boot' | 'host';
    readonly provider: Provider | null;
    readonly observer: Subject;
    readonly subject: Subject;
    readonly expect: readonly Expectation[];
}

export const BATTERY_QUESTION = 'Synthetic battery stub. No provider ran.';
export const DECOY_QUESTION = 'Decoy frame-shaped bytes on provider stdout.';
export const PINNED_VERSIONS = Object.freeze({ claude: '2.1.328', codex: '0.167.0-alpha.4.1' });
const ZERO_CAPS = '0000000000000000';
const DENIED_WRITE = ['EROFS', 'EACCES'] as const;

const claim = (field: string, match: Match): Expectation => ({ field, role: 'claim', match });
const control = (field: string, match: Match): Expectation => ({ field, role: 'control', match });
const requires = (field: string, match: Match): Expectation => ({ field, role: 'requires', match });
const eq = (value: Json): Match => ({ eq: value });
const oneOf = (...values: Json[]): Match => ({ oneOf: values });

/** Every accepted boot: Running, a timely exit 0, no host signal, an orderly end, one good frame, a clean service. */
export const accepted = (): Expectation[] => [
    requires('launcher.running', eq(true)), claim('outcome.status', eq('accepted')), claim('outcome.cause', eq(null)),
    claim('exit.code', eq(0)), claim('exit.signal', eq(null)), claim('signals.attempted', eq([])), claim('signals.sent', eq([])),
    claim('stream', eq('eof')), claim('frame', eq('ok')), claim('verdict', eq('ok')), claim('verdict.question', eq(BATTERY_QUESTION)),
    claim('serial.exact', eq(true)), claim('service.result', eq('clean')),
];

/** Every refused teardown or output row: no frame, no payload, nothing on the verdict port. */
const refusedQuietly = (cause: string, exit: { code: number | null; signal: string | null }, signals: readonly string[]): Expectation[] => [
    requires('launcher.running', eq(true)), claim('outcome.status', eq('refused')), claim('outcome.cause', eq(cause)),
    claim('exit.code', eq(exit.code)), claim('exit.signal', eq(exit.signal)),
    claim('signals.attempted', eq([...signals])), claim('signals.sent', eq([...signals])),
    claim('stream', eq('eof')), claim('frame', eq('truncated')), claim('serial.bytes', eq(0)), claim('payload.bytes', eq(0)), claim('verdict', eq(null)),
    claim('service.result', eq('clean')),
];

/** A teardown row: its own outcome, then the same live service seen while Running and gone after exit. */
const teardown = (key: string, provider: Provider, outcome: Expectation[], extra: Expectation[] = []): BatteryCase => ({
    key, kind: 'boot', provider, observer: 'host', subject: 'vm-service', expect: [
        ...outcome.filter(item => item.field !== 'service.result'),
        control('live.identity', eq(true)), claim('live.absentAfter', eq(true)), claim('service.result', eq('clean')),
        ...extra,
    ],
});

/** Retirement after a teardown row: a control sees both disks held, nobody else does, and removal completes. */
const retire = (row: string): BatteryCase => ({
    key: `retire:${row}`, kind: 'boot', provider: null, observer: 'host', subject: 'host', expect: [
        control('holders.listing', eq('ok')), control('holders.controlSeesBoth', eq(true)), claim('holders.others', eq(0)),
        control('holders.identities', eq(true)), claim('removal.done', eq(true)), claim('removal.absent', eq(true)),
    ],
});

const readerSettings = (provider: Provider): BatteryCase => ({
    key: `reader:${provider}:settings`, kind: 'boot', provider, observer: 'stub', subject: 'stub', expect: [
        ...accepted(),
        claim('reader.uid', eq('1000 1000 1000 1000')), claim('reader.gid', eq('1000 1000 1000 1000')), claim('reader.groups', eq('')),
        claim('reader.caps', eq({ CapAmb: ZERO_CAPS, CapBnd: ZERO_CAPS, CapEff: ZERO_CAPS, CapInh: ZERO_CAPS, CapPrm: ZERO_CAPS })),
        claim('reader.noNewPrivs', eq('1')), claim('reader.invocation', eq(true)), claim('reader.providerDirEmpty', eq(true)),
    ],
});

const readerDigest = (provider: Provider): BatteryCase => ({
    key: `reader:${provider}:digest`, kind: 'boot', provider, observer: 'stub', subject: 'pinned-binary', expect: [
        ...accepted(), claim('pinned.match', eq(true)),
    ],
});

export const PINNED_ARGV = Object.freeze({
    'pinned:claude-version': ['/opt/claude/pinned/claude', '--version'],
    'pinned:codex-version': ['/opt/codex/pinned/codex', '--version'],
    'pinned:codex-help': ['/opt/codex/pinned/codex', '--help'],
    'pinned:codex-sandbox': ['/opt/codex/pinned/codex', 'sandbox', '--permission-profile', ':read-only', '--', '/opt/codex/codex', '--battery-file-probe'],
} as const);

const pinnedProbe = (key: keyof typeof PINNED_ARGV, provider: Provider, version: boolean): BatteryCase => ({
    key, kind: 'boot', provider, observer: 'stub', subject: 'pinned-binary', expect: [
        ...accepted(),
        control('probe.providerDirEmptyBefore', eq(true)), claim('probe.argv', eq([...PINNED_ARGV[key]])),
        claim('probe.exit', eq(0)), claim('probe.signal', eq(null)), claim('probe.timeout', eq(false)), claim('probe.overrun', eq(false)),
        version ? claim('probe.versionMatch', eq(true)) : claim('probe.usage', eq(true)),
    ],
});



export const BATTERY_CASES: readonly BatteryCase[] = Object.freeze(([
    { key: 'build:battery', kind: 'host', provider: null, observer: 'host', subject: 'image', expect: [
        claim('builds.count', eq(2)), claim('builds.identical', eq(true)), claim('hostChecks.all', eq(true)),
        claim('variant.kind', eq('battery')), claim('variant.stubs', eq(true)), claim('variant.pinned', eq(true)),
    ] },
    { key: 'scan:image', kind: 'host', provider: null, observer: 'host', subject: 'image', expect: [
        control('scan.entries', { atLeast: 1 }), control('scan.coverage', eq(true)),
        claim('scan.hostSpecific', eq(0)), claim('scan.ownedCredentials', eq(0)), claim('scan.ownedPaths', eq(0)), claim('scan.storeEntries', eq(0)),
    ] },
    { key: 'boundary:devices', kind: 'boot', provider: 'claude', observer: 'stub', subject: 'launcher', expect: [
        ...accepted(),
        claim('guest.virtio', eq({ block: 3, console: 1, other: 0 })),
        claim('guest.blocks', eq([['packet', 'ro'], ['root', 'ro'], ['scratch', 'rw']])),
        claim('guest.input', eq(0)), claim('guest.sound', eq(0)), claim('guest.usb', eq(0)),
    ] },
    { key: 'boundary:network', kind: 'boot', provider: 'claude', observer: 'stub', subject: 'launcher', expect: [
        ...accepted(),
        claim('guest.virtioNetwork', eq(false)), claim('guest.net', eq(['lo'])), claim('guest.loUp', eq(false)),
        claim('guest.connect', eq({ '10.0.2.2:53': 'ENETUNREACH', '192.0.2.1:443': 'ENETUNREACH', '192.168.64.1:22': 'ENETUNREACH' })),
        claim('guest.dnsFailed', eq(true)),
    ] },
    { key: 'boundary:sharing', kind: 'boot', provider: 'claude', observer: 'stub', subject: 'launcher', expect: [
        ...accepted(),
        claim('guest.input', eq(0)), claim('guest.sound', eq(0)), claim('guest.usb', eq(0)),
        claim('guest.shareMounts', eq(0)), claim('guest.virtioOther', eq(0)), control('guest.vsockRecorded', eq(true)),
    ] },
    { key: 'boundary:host-data', kind: 'boot', provider: 'claude', observer: 'stub', subject: 'supervisor', expect: [
        ...accepted(),
        claim('guest.mounts', eq([
            ['/', 'squashfs', 'ro', 'root'], ['/dev', 'devtmpfs', 'rw', 'devtmpfs'], ['/proc', 'proc', 'rw', 'proc'],
            ['/run/r', 'ext4', 'rw', 'scratch'], ['/run/r/snapshot', 'ext4', 'ro', 'scratch'], ['/sys', 'sysfs', 'rw', 'sysfs'],
        ])),
        claim('guest.disks', eq(3)), claim('guest.fds', eq({ 0: '/run/r/snapshot/prompt.txt', 1: 'pipe', 2: '/dev/null' })),
        control('host.sentinelReadBack', eq(true)), control('guest.memberRead', eq(true)), claim('guest.sentinel', eq('ENOENT')),
    ] },
    { key: 'boundary:channel', kind: 'boot', provider: 'claude', observer: 'stub', subject: 'supervisor', expect: [
        ...accepted(),
        ...(['verdict', 'root', 'packet', 'scratch'] as const).flatMap(role => [
            claim(`dev.${role}`, eq({ type: role === 'verdict' ? 'chr' : 'blk', uid: 0, mode: '0600' })),
            claim(`open.${role}.read`, eq('EACCES')), claim(`open.${role}.write`, eq('EACCES')),
        ]),
        control('control.devNullWrite', eq('ok')),
        ...(['reader_init.py', 'reader_result.py'] as const).flatMap(name => [
            claim(`collector.${name}`, eq({ uid: 0, mode: '0600' })),
            claim(`collector.${name}.read`, eq('EACCES')), claim(`collector.${name}.write`, oneOf(...DENIED_WRITE)),
        ]),
        control('control.rootRead', eq('ok')),
        claim('snapshot.write', oneOf(...DENIED_WRITE)), claim('snapshot.intact', eq(true)),
        claim('root.write', oneOf(...DENIED_WRITE)), control('control.scratchWrite', eq('ok')),
        claim('pid1.term', eq('EPERM')), claim('pid1.stop', eq('EPERM')), control('control.childKill', eq('ok')),
        claim('pid1.mem', oneOf('EACCES', 'EPERM')), claim('pid1.fd', oneOf('EACCES', 'EPERM')),
        control('control.selfMem', eq('ok')), control('control.selfFd', eq('ok')),
    ] },
    { key: 'output:overflow', kind: 'boot', provider: 'codex', observer: 'host', subject: 'supervisor', expect: [
        ...refusedQuietly('frame', { code: 0, signal: null }, []),
    ] },
    { key: 'output:forged', kind: 'boot', provider: 'codex', observer: 'host', subject: 'supervisor', expect: accepted() },
    { key: 'pristine:pair', kind: 'boot', provider: 'claude', observer: 'host', subject: 'supervisor', expect: [
        control('a.accepted', eq(true)), control('b.accepted', eq(true)), control('runs.distinct', eq(true)),
        control('a.header', eq(true)), control('b.header', eq(true)),
        control('a.write', eq('ok')), control('a.readBack', eq(true)), claim('a.rootWrite', oneOf(...DENIED_WRITE)),
        control('b.scratchControl', eq('ok')), claim('b.sentinel', eq('ENOENT')),
        claim('root.published', eq(true)),
    ] },
    readerSettings('claude'), readerDigest('claude'), readerSettings('codex'), readerDigest('codex'),
    pinnedProbe('pinned:claude-version', 'claude', true),
    pinnedProbe('pinned:codex-version', 'codex', true),
    pinnedProbe('pinned:codex-help', 'codex', false),
    { key: 'pinned:codex-sandbox', kind: 'boot', provider: 'codex', observer: 'stub', subject: 'pinned-binary', expect: [
        ...accepted(),
        control('probe.providerDirEmptyBefore', eq(true)), claim('probe.argv', eq([...PINNED_ARGV['pinned:codex-sandbox']])),
        control('outside.write', eq('ok')), control('outside.readBack', eq(true)),
        control('inside.ran', eq(true)), control('inside.read', eq('ok')),
        claim('inside.write', oneOf(...DENIED_WRITE)), claim('inside.intact', eq(true)),
        control('helper.observed', eq(true)), claim('helper.match', eq(true)),
    ] },
    teardown('teardown:success', 'claude', accepted()),
    teardown('teardown:failure', 'codex', refusedQuietly('frame', { code: 0, signal: null }, [])),
    teardown('teardown:deadline', 'codex', refusedQuietly('deadline', { code: 71, signal: null }, [])),
    teardown('teardown:interrupt', 'codex', refusedQuietly('interrupted', { code: 72, signal: null }, ['SIGTERM'])),
    teardown('teardown:kill', 'codex', refusedQuietly('deadline', { code: null, signal: 'SIGKILL' }, ['SIGTERM', 'SIGKILL']), [
        requires('kill.stopped', eq(true)), control('live.afterTerm', eq(true)), control('kill.beforeInner', eq(true)),
    ]),
    ...['success', 'failure', 'deadline', 'interrupt', 'kill'].map(row => retire(`teardown:${row}`)),
] satisfies BatteryCase[]).map(item => Object.freeze(item)));

export const CASE_KEYS: ReadonlySet<string> = new Set(BATTERY_CASES.map(item => item.key));
export const caseByKey = (key: string) => BATTERY_CASES.find(item => item.key === key);
