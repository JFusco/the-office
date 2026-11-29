import type { SubjectReference } from '../../../src/contracts/overseer';
import { SettlementCandidatesSchema, SettlementProposalSchema, type SettlementProposal } from '../../../src/contracts/stale-state';
import { corroborate, type CorroborationRequest } from '../corroborate';
import { readOpinionInput, type Opinion } from './triage';

/**
 * Turns one corroboration request into one stale-state settlement proposal for the Office
 * (Overseer phase 8). The Office's own settlement reading of the incident supplies the exact
 * records (`GET /api/incidents/<id>/settlement`); the stage binds them to the verdict two
 * independent opinions agreed on, by running the real corroborator over that same request with
 * the reading as a current fact. The reason, the covered stops, the input identity and the two
 * launches all come from that one request, so a decision for one request cannot be paired with
 * another.
 *
 * Pure: it reaches no Office, store, Effects, provider or model code, and no runner pass calls it.
 * Live settlement ships disabled (server/incidents/settlement/gate.ts).
 */
export type StaleStateProposal = { ok: true; proposal: SettlementProposal } | { ok: false; reason: string };

const validResult = (slot: CorroborationRequest['triage']) => slot && slot.opinion.status === 'valid' ? (slot.opinion as Extract<Opinion, { status: 'valid' }>).result : null;
const key = (subject: string, digest: string) => `${subject}@${digest}`;

export function staleStateProposal(request: CorroborationRequest, candidates: unknown, eventId: string): StaleStateProposal {
    const refuse = (reason: string): StaleStateProposal => ({ ok: false, reason });
    const reading = SettlementCandidatesSchema.safeParse(candidates);
    if (!reading.success) return refuse(`the settlement reading is not valid: ${reading.error.issues[0]?.message ?? 'invalid'}`);
    const decided = corroborate({ ...request, current: { ...request.current, settlement: reading.data } });
    if (decided.outcome !== 'stale-state') return refuse(`the corroboration outcome is ${decided.outcome}: ${decided.reasons.join('; ')}`);
    const checked = readOpinionInput(request.input);
    if (!checked.ok) return refuse(`the frozen input is unusable: ${checked.reason}`);
    const { packet, identity } = checked.input, first = validResult(request.triage), blind = validResult(request.secondOpinion);
    if (!request.triage || !request.secondOpinion || first?.verdict !== 'stale-state' || blind?.verdict !== 'stale-state') return refuse('two valid stale-state opinions are required');
    if (packet.release.status !== 'verified' || !packet.release.commit || !packet.release.manifestDigest) return refuse('the frozen input was not formed on a verified release');
    if (reading.data.incident !== packet.incident.id || reading.data.revision !== packet.incident.revision || reading.data.packet !== packet.digest)
        return refuse('the settlement reading is not of the incident, revision and packet the opinions read');
    const agreed = new Set(first.change.filter((reference): reference is SubjectReference => reference.kind === 'subject').map(reference => key(reference.key, reference.stopDigest)));
    const offered = new Set(reading.data.subjects.map(candidate => key(candidate.subject, candidate.digest)));
    if (agreed.size !== offered.size || [...agreed].some(subject => !offered.has(subject))) return refuse('the settlement reading does not cover exactly the stops the opinions agreed are stale');
    const settlements = [];
    for (const candidate of reading.data.subjects) {
        if ('unsupported' in candidate) return refuse(`${candidate.subject} has no eligible settlement: ${candidate.unsupported}`);
        settlements.push(candidate);
    }
    const proposal = SettlementProposalSchema.safeParse({
        eventId, expectedRevision: packet.incident.revision, packet: packet.digest, reason: first.causalExplanation,
        basis: { inputIdentity: identity, reservations: [request.triage.launch.reservation, request.secondOpinion.launch.reservation], release: { commit: packet.release.commit, manifestDigest: packet.release.manifestDigest } },
        settlements,
    });
    return proposal.success ? { ok: true, proposal: proposal.data } : refuse(`the proposal is not valid: ${proposal.error.issues[0]?.message ?? 'invalid'}`);
}
