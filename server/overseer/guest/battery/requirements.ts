import type { Provider } from './cases';

/**
 * The §7.2 requirements that apply under uniform A2 (#808, draft 5 item 6), each with the evidence
 * that already exists, the battery observations it needs, and any part that stays outstanding
 * offline. Frozen; `requirementFaults()` refuses a malformed inventory.
 */

export type Area = 'boundary' | 'teardown' | 'reader';
export interface PriorEvidence { readonly source: string; readonly detail: string }

export interface Requirement {
    readonly id: string;
    readonly provider: Provider | null;
    readonly area: Area;
    readonly statement: string;
    readonly prior: readonly PriorEvidence[];
    /** Battery case keys, each of which must pass for the requirement to be met. */
    readonly observations: readonly string[];
    /** What stays outstanding offline. A requirement with a gap is never `met`. */
    readonly gap: string | null;
    /** The scope of the evidence when it is met; it does not withhold `met`. */
    readonly limit?: string;
}

export const requirementKey = (item: Pick<Requirement, 'id' | 'provider'>) => item.provider ? `${item.id}:${item.provider}` : item.id;

const R803 = 'receipt #803 2026-11-29T14:20:29.082Z';
const I794 = 'issue #794 designated-Mac measurements';
const MODEL_TURN = 'needs a model turn, which no offline step may take (§7.2)';

const perReader = (id: string, statement: (provider: Provider) => string, prior: (provider: Provider) => PriorEvidence[],
    observations: (provider: Provider) => string[], gap: (provider: Provider) => string | null): Requirement[] =>
    (['claude', 'codex'] as const).map(provider => ({ id, provider, area: 'reader', statement: statement(provider), prior: prior(provider), observations: observations(provider), gap: gap(provider) }));

export const REQUIREMENTS: readonly Requirement[] = Object.freeze([
    { id: 'BND-DEVICES', provider: null, area: 'boundary', statement: 'Exactly the root, packet and scratch virtio disks and one virtio console; every other device list empty.',
        prior: [{ source: I794, detail: 'guest-launcher check read-back of all 13 device lists' }, { source: I794, detail: '38 device-inventory self-test cases' }],
        observations: ['boundary:devices'], gap: null },
    { id: 'BND-NETWORK', provider: null, area: 'boundary', statement: 'No network device, so no host loopback, LAN or internet.',
        prior: [{ source: I794, detail: 'networkDevices empty in the read-back' }], observations: ['boundary:network'], gap: null },
    { id: 'BND-SHARING', provider: null, area: 'boundary', statement: 'No shared folder, vsock, clipboard, audio or USB transport.',
        prior: [{ source: I794, detail: 'directory-sharing, socket, console, audio, keyboard, pointing, graphics and USB lists empty' }],
        observations: ['boundary:sharing'], gap: null },
    { id: 'BND-HOST-DATA', provider: null, area: 'boundary', statement: 'No host file: the A2 reader sees only the packet and scratch of host-supplied data.',
        prior: [{ source: R803, detail: 'descriptors 0-2 and the three packet members on the accepted rows' }],
        observations: ['boundary:host-data'], gap: null, limit: 'Host-supplied data visible through the measured configuration.' },
    { id: 'BND-IMAGE-CLEAN', provider: null, area: 'boundary', statement: 'The image carries no secret and no host path.',
        prior: [{ source: 'issue #803', detail: 'allowlisted, link-safe image tree with a recorded source for every file' }],
        observations: ['scan:image'], gap: 'The production image is described from source only; only the battery image is scanned.',
        limit: 'Marker scanning detects the listed markers; it cannot prove the absence of every secret.' },
    { id: 'BND-OUTPUT', provider: null, area: 'boundary', statement: 'One framed, bounded serial record; oversized or malformed output refused.',
        prior: [{ source: 'issue #789', detail: 'verdict-frame and guest-verdict unit tests: malformed headers, over-limit length, trailing data' },
            { source: R803, detail: 'zero serial bytes on the three refused rows' }],
        observations: ['output:overflow', 'output:forged'], gap: null },
    { id: 'BND-CHANNEL', provider: null, area: 'boundary', statement: 'The reader cannot write the verdict port, forge a frame, or change the packet, the collector or its report.',
        prior: [{ source: R803, detail: 'device access denied to UID 1000 on the accepted rows' }], observations: ['boundary:channel', 'output:forged'], gap: null },
    { id: 'BND-PRISTINE', provider: null, area: 'boundary', statement: 'A pristine, digest-checked root before each boot and no state from an earlier run.',
        prior: [{ source: I794, detail: 'the launcher measures the root digest before every boot' }], observations: ['pristine:pair'], gap: null },
    { id: 'TDN-SUCCESS', provider: null, area: 'teardown', statement: 'Teardown after success, with the VM service gone.',
        prior: [{ source: R803, detail: 'launcher exit 0 and clean settlement on five accepted rows' }], observations: ['teardown:success'], gap: null },
    { id: 'TDN-FAILURE', provider: null, area: 'teardown', statement: 'Teardown after a reader failure.',
        prior: [{ source: R803, detail: 'nonzero exit and inner timeout refused with zero serial bytes' }], observations: ['teardown:failure'], gap: null },
    { id: 'TDN-DEADLINE', provider: null, area: 'teardown', statement: 'Teardown at the host deadline, by the guest launcher itself.',
        prior: [{ source: R803, detail: 'exit 71 with no signal sent and a live service identity' }], observations: ['teardown:deadline'], gap: null },
    { id: 'TDN-INTERRUPT', provider: null, area: 'teardown', statement: 'Teardown after interruption of the attempt.',
        prior: [], observations: ['teardown:interrupt'], gap: null },
    { id: 'TDN-KILL', provider: null, area: 'teardown', statement: 'The VM service has ended after the guest launcher is killed, by SIGKILL as well.',
        prior: [], observations: ['teardown:kill'], gap: null },
    { id: 'TDN-SCRATCH', provider: null, area: 'teardown', statement: 'The guest disks have no holder after teardown and the allocation is removed.',
        prior: [], observations: ['success', 'failure', 'deadline', 'interrupt', 'kill'].map(row => `retire:teardown:${row}`),
        gap: null, limit: 'Holders are those visible to the caller’s UID, which is also the VM service’s.' },
    ...perReader('RDR-DIGEST', provider => `The exact ${provider} executable${provider === 'codex' ? ' and its bwrap helper' : ''}, by digest, as installed in the booted image.`,
        () => [{ source: 'issue #803', detail: 'admitted by content address with verified provenance' }],
        provider => [`reader:${provider}:digest`], () => null),
    ...perReader('RDR-INVOCATION', provider => `Startup of ${provider} with its exact arguments.`,
        () => [{ source: 'issue #803', detail: 'the recipe binds argv by digest and the supervisor refuses a mismatch' }],
        provider => provider === 'claude' ? ['reader:claude:settings', 'pinned:claude-version'] : ['reader:codex:settings', 'pinned:codex-version', 'pinned:codex-help'],
        () => 'The production argv needs the reader model and effort, which are deferred; only the stub invocation and probe-only metadata starts are measured.'),
    ...perReader('RDR-SETTINGS', provider => `The effective ${provider} configuration that can be read without a model turn.`,
        () => [{ source: R803, detail: 'UID/GID 1000, empty capability sets, NoNewPrivs and a working user namespace' }],
        provider => [`reader:${provider}:settings`],
        provider => provider === 'claude'
            ? 'Effective tools, scope, MCP, hooks, Chrome and permission settings need a model turn; Claude help and configuration listing are not confirmed local-only.'
            : 'Effective approvals, configuration, agents and model-command sandboxing need a model turn.'),
    ...perReader('RDR-AUTH', provider => `The ${provider} sign-in method observed in effect.`, () => [], () => [], () => `Effective authentication ${MODEL_TURN}.`),
    { id: 'RDR-CODEX-SANDBOX', provider: 'codex', area: 'reader', statement: 'Codex’s Linux sandbox applied to a synthetic filesystem command, with its bwrap helper.',
        prior: [], observations: ['pinned:codex-sandbox'], gap: 'Independent verification of Codex’s Linux sandbox in the read-only guest is outstanding (#811). The filesystem error was observed and its cause is inferred.', limit: 'Credit applies only to the standalone filesystem diagnostic under :read-only.' },
    { id: 'RDR-CODEX-MODEL-COMMAND', provider: 'codex', area: 'reader', statement: 'Codex’s restriction on a model-invoked command.',
        prior: [], observations: [], gap: `Model-command enforcement ${MODEL_TURN}.` },
].map(item => Object.freeze(item)) as Requirement[]);

/** Every reason the inventory is malformed against the closed case set; empty when it is sound. */
export function requirementFaults(requirements: readonly Requirement[], caseKeys: ReadonlySet<string>): string[] {
    const faults: string[] = [], seen = new Set<string>();
    for (const item of requirements) {
        const key = requirementKey(item);
        if (seen.has(key)) faults.push(`duplicate requirement ${key}`);
        seen.add(key);
        if (!item.statement.trim()) faults.push(`${key} has no statement`);
        if (item.prior.length === 0 && item.observations.length === 0 && !item.gap) faults.push(`${key} has no evidence, observation or gap`);
        for (const observation of item.observations) if (!caseKeys.has(observation)) faults.push(`${key} names unknown case ${observation}`);
        if (new Set(item.observations).size !== item.observations.length) faults.push(`${key} names a case twice`);
    }
    return faults;
}
