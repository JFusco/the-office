import { isDeepStrictEqual } from 'node:util';
import { BATTERY_CASES, type Json, type Provider } from './battery/cases';
import type { RequirementResult } from './battery/requirement-results';
import { REQUIREMENTS, requirementKey } from './battery/requirements';
import { guestProviderIdentity, type GuestIdentity, type GuestProviderIdentity } from './guest-identity';
import { compareGuestIdentity, compareGuestProvider } from './guest-receipt';
import { commandLineParameters } from './launch-description';

type EvidenceSource = 'guest-battery' | 'selected-image' | 'effective-reader' | 'independent-sandbox' | 'model-command';
type BootReference = { readonly id: string; readonly packetSha256: string };

export interface QualificationObservation {
    readonly case: string;
    readonly receipt: string;
    readonly boots: readonly BootReference[];
    readonly source: EvidenceSource;
    readonly result: 'pass' | 'fail' | 'missing';
}

export interface QualificationBoot extends BootReference {
    readonly provider: Provider;
    readonly identity: GuestIdentity;
    readonly cases: readonly string[];
    readonly reader?: GuestProviderIdentity;
}

export interface QualificationInventory {
    readonly receipt: string;
    readonly boots: readonly QualificationBoot[];
    readonly observations: readonly QualificationObservation[];
}

const digest = /^[a-f0-9]{64}$/;
const bootId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const battery = new Map(BATTERY_CASES.map(item => [item.key, item]));
const inventory = new Map(REQUIREMENTS.map(item => [requirementKey(item), item]));
const terminalFields = new Set(['outcome.status', 'outcome.cause', 'exit.code', 'exit.signal', 'verdict']);

export function appliesToReader(key: string, provider: Provider): boolean {
    const requirement = inventory.get(key);
    return requirement?.provider === null || requirement?.provider === provider;
}

/** These cases fill #808's deliberately offline gaps. Metadata probes and stub settings cannot fill them. */
function requiredCases(key: string, observations: readonly string[]): { key: string; source: EvidenceSource; boots: number }[] {
    switch (key) {
        case 'BND-IMAGE-CLEAN': return [{ key: 'scan:image', source: 'selected-image', boots: 0 }];
        case 'RDR-INVOCATION:claude': case 'RDR-INVOCATION:codex':
        case 'RDR-SETTINGS:claude': case 'RDR-SETTINGS:codex':
        case 'RDR-AUTH:claude': case 'RDR-AUTH:codex':
            return [{ key, source: 'effective-reader', boots: 1 }];
        case 'RDR-CODEX-SANDBOX:codex': return [{ key: 'pinned:codex-sandbox', source: 'independent-sandbox', boots: 1 }];
        case 'RDR-CODEX-MODEL-COMMAND:codex': return [{ key, source: 'model-command', boots: 1 }];
        default: return observations.map(key => ({
            key, source: 'guest-battery', boots: key === 'pristine:pair' ? 2 : 1,
        }));
    }
}

const uniqueBy = <T>(items: readonly T[], key: (item: T) => string): Map<string, T> | null => {
    if (!Array.isArray(items)) return null;
    const byKey = new Map(items.map(item => [key(item), item]));
    return byKey.size === items.length ? byKey : null;
};

/**
 * A binary measurement or standalone sandbox diagnostic attests the installed program and helper.
 * Its probe arguments are checked by the evidence source. The production startup, settings,
 * authentication and model-command cases each need the full selected reader invocation.
 */
function matchesReader(observed: unknown, selected: GuestProviderIdentity, source: EvidenceSource): boolean {
    if (source !== 'guest-battery' && source !== 'independent-sandbox') return compareGuestProvider(observed, selected).matches;
    try {
        const measured = guestProviderIdentity(observed);
        return compareGuestProvider({ ...measured, argv: selected.argv, tools: selected.tools }, selected).matches;
    } catch {
        return false;
    }
}

/** Change only the designated reader parameter for evidence from the other fixture provider. */
function sharedGuestIdentity(guest: GuestIdentity, selected: Provider, designated: Provider): GuestIdentity | null {
    const selector = (line: string) => commandLineParameters(line).filter(arg => arg.split('=', 1)[0] === 'overseer.reader');
    const commandLine = guest.kernel.commandLine.replace(
        /(^| )overseer\.reader=(?:claude|codex)(?= |$)/, `$1overseer.reader=${designated}`,
    );
    if (!isDeepStrictEqual(selector(guest.kernel.commandLine), [`overseer.reader=${selected}`]) ||
        !isDeepStrictEqual(selector(commandLine), [`overseer.reader=${designated}`])) return null;
    return { ...guest, kernel: { ...guest.kernel, commandLine } };
}

function compatibleBootOutcomes(cases: ReadonlySet<string>): boolean {
    if ([...cases].filter(key => key.startsWith('teardown:')).length > 1) return false;
    if (cases.has('pinned:codex-sandbox') && cases.has('RDR-CODEX-MODEL-COMMAND:codex')) return false;
    const terminal = new Map<string, Json>();
    for (const key of cases) {
        for (const { field, match } of battery.get(key)?.expect ?? []) {
            if (!terminalFields.has(field) || !('eq' in match)) continue;
            if (terminal.has(field) && !isDeepStrictEqual(terminal.get(field), match.eq)) return false;
            terminal.set(field, match.eq);
        }
    }
    return true;
}

/** Check all evidence needed for one selection, including exact boot membership for each case. */
export function guestRequirementResults(evidence: QualificationInventory, guest: GuestIdentity, reader: GuestProviderIdentity): RequirementResult[] | null {
    const boots = uniqueBy(evidence.boots, boot => boot.id);
    const rows = uniqueBy(evidence.observations, row => row.case);
    if (!boots || !rows || !digest.test(evidence.receipt)) return null;

    const applicable = REQUIREMENTS.filter(item => item.provider === null || item.provider === reader.provider);
    const expected = new Set(applicable.flatMap(item => requiredCases(requirementKey(item), item.observations).map(candidate => candidate.key)));
    if ([...rows.keys()].some(key => !expected.has(key))) return null;

    const otherProvider = reader.provider === 'claude' ? 'codex' : 'claude';
    const sharedGuest = sharedGuestIdentity(guest, reader.provider, otherProvider);
    const passedCasesByBoot = new Map<string, Set<string>>();
    const results = applicable.map((requirement): RequirementResult => {
        const key = requirementKey(requirement), failures: string[] = [], gaps: string[] = [];
        for (const candidate of requiredCases(key, requirement.observations)) {
            const retirement = key === 'TDN-SCRATCH' ? candidate.key.slice('retire:'.length) : null;
            const row = rows.get(candidate.key), expectedProvider = battery.get(retirement ?? candidate.key)?.provider ?? requirement.provider;
            const expectedGuest = requirement.provider === null && expectedProvider === otherProvider ? sharedGuest : guest;
            const references = row && uniqueBy(row.boots, boot => boot.id);
            if (!row || row.receipt !== evidence.receipt || row.source !== candidate.source || !references || references.size !== candidate.boots ||
                [...references.values()].some(reference => {
                    const boot = boots.get(reference.id);
                    return !boot || !bootId.test(boot.id) || !digest.test(reference.packetSha256) || boot.packetSha256 !== reference.packetSha256 ||
                        !Array.isArray(boot.cases) || boot.cases.filter(item => item === candidate.key).length !== 1 ||
                        (expectedProvider !== null && boot.provider !== expectedProvider) ||
                        !expectedGuest || !compareGuestIdentity(boot.identity, expectedGuest).matches ||
                        (requirement.provider !== null && !matchesReader(boot.reader, reader, candidate.source));
                })) {
                gaps.push(candidate.key);
            } else if (retirement !== null && row.boots[0].id !== rows.get(retirement)?.boots[0]?.id) {
                gaps.push(candidate.key);
            } else if (row.result === 'fail') {
                failures.push(candidate.key);
            } else if (row.result !== 'pass') {
                gaps.push(candidate.key);
            } else {
                for (const { id } of row.boots) {
                    const cases = passedCasesByBoot.get(id) ?? new Set<string>();
                    cases.add(candidate.key);
                    passedCasesByBoot.set(id, cases);
                }
            }
        }
        if (failures.length) return { key, result: 'not-met', because: failures };
        if (gaps.length) return { key, result: 'gap', because: [...new Set(gaps)] };
        return { key, result: 'met', because: [] };
    });
    return [...passedCasesByBoot.values()].every(compatibleBootOutcomes) ? results : null;
}
