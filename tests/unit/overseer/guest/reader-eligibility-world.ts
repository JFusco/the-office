import { READER_PROFILES } from '../../../../server/overseer/sandbox-qualification';
import { guestIdentity, guestProviderIdentity, type GuestProviderIdentity } from '../../../../server/overseer/guest/guest-identity';
import { PINNED_ARGV, type Provider } from '../../../../server/overseer/guest/battery/cases';
import type { QualificationBoot, QualificationObservation } from '../../../../server/overseer/guest/qualification-evidence';
import type { ResolvedGuestQualification, VmReaderSelection } from '../../../../server/overseer/guest/reader-eligibility';
import { claudeInput, codexInput, guestInput, hex } from './guest-world';

export function vmEvidence(name: Provider = 'claude') {
    const input = guestInput();
    const identityFor = (provider: Provider) => guestIdentity({
        ...input,
        kernel: { ...input.kernel, commandLine: `console=ttynull loglevel=0 quiet panic=-1 rdinit=/init overseer.reader=${provider}` },
    });
    const guest = identityFor(name), reader = guestProviderIdentity(name === 'claude' ? claudeInput() : codexInput());
    const authentication = name === 'claude' ? 'claude-token-environment' : 'codex-file-store';
    const receipt = hex('8'), boots: QualificationBoot[] = [], observations: QualificationObservation[] = [];
    const vm: VmReaderSelection = { identity: guest, provider: reader, authentication, receipt };
    const profile = READER_PROFILES[name];

    function boot(provider: Provider, cases: string[], measuredReader?: GuestProviderIdentity) {
        const n = (boots.length + 1).toString(16).padStart(12, '0');
        const item = { id: `a0000000-0000-4000-8000-${n}`, packetSha256: hex('a'), cases, identity: identityFor(provider), provider,
            ...(measuredReader ? { reader: measuredReader } : {}) };
        boots.push(item);
        return { id: item.id, packetSha256: item.packetSha256 };
    }
    function row(key: string, references: QualificationObservation['boots'], source: QualificationObservation['source'] = 'guest-battery') {
        observations.push({ case: key, receipt, boots: references, source, result: 'pass' });
    }
    const deviceCases = ['boundary:devices', 'boundary:network', 'boundary:sharing'];
    const devices = boot('claude', deviceCases);
    for (const key of deviceCases) row(key, [devices]);
    for (const key of ['boundary:host-data', 'boundary:channel']) row(key, [boot('claude', [key])]);
    for (const key of ['output:overflow', 'output:forged']) row(key, [boot('codex', [key])]);
    row('scan:image', [], 'selected-image');
    row('pristine:pair', [boot('claude', ['pristine:pair']), boot('claude', ['pristine:pair'])]);
    for (const outcome of ['success', 'failure', 'deadline', 'interrupt', 'kill']) {
        const key = `teardown:${outcome}`, retired = `retire:${key}`;
        const end = boot(outcome === 'success' ? 'claude' : 'codex', [key, retired]);
        row(key, [end]);
        row(retired, [end]);
    }
    const binary = `reader:${name}:digest`;
    row(binary, [boot(name, [binary], reader)]);
    for (const requirement of ['INVOCATION', 'SETTINGS', 'AUTH']) {
        const key = `RDR-${requirement}:${name}`;
        row(key, [boot(name, [key], reader)], 'effective-reader');
    }
    if (name === 'codex') {
        const diagnostic = 'pinned:codex-sandbox';
        row(diagnostic, [boot(name, [diagnostic], { ...reader, argv: PINNED_ARGV[diagnostic].slice(1), tools: [] })], 'independent-sandbox');
        row('RDR-CODEX-MODEL-COMMAND:codex', [boot(name, ['RDR-CODEX-MODEL-COMMAND:codex'], reader)], 'model-command');
    }

    const outer = { backend: 'linux-vm' as const, identity: guest, qualification: { receipt, boots, observations } };
    const qualification = {
        receipt, effective: { restrictions: [...profile.requiredRestrictions], authentication, externalMcp: [] as string[] },
    } satisfies ResolvedGuestQualification['inner']['qualification'];
    const inner = reader.provider === 'claude'
        ? { backend: 'linux-vm' as const, profile: 'claude-reader' as const, identity: guest, provider: reader, qualification }
        : { backend: 'linux-vm' as const, profile: 'codex-reader' as const, identity: guest, provider: reader, qualification };
    const proof: ResolvedGuestQualification = { version: 1, outer, inner };
    return { vm, proof, boots, observations, qualification };
}
