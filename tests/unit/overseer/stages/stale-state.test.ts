import { expect, test } from 'vitest';
import type { IncidentSubjectRecord } from '../../../../src/contracts/incidents';
import type { SettlementCandidates } from '../../../../src/contracts/stale-state';
import type { TriageResult } from '../../../../src/contracts/overseer';
import { corroborate, type CorroborationRequest } from '../../../../server/overseer/corroborate';
import { staleStateProposal } from '../../../../server/overseer/stages/stale-state';
import { repairSubject } from '../../../../server/incidents/subject-digest';
import type { FrozenInput, OpinionStage, Provider } from '../../../../server/overseer/stages/triage';
import { COMMIT, INCIDENT, currentFor, frozen, packetFor, realBlock, sourcesFor, staleState, subjectRecord } from '../triage-world';

const EVENT = 'inc-settlement:00000000-0000-4000-8000-000000000008';
/** A standalone Slack delivery subject, as the slack-delivery collector reports it. */
const slackRecord = (extra: Partial<IncidentSubjectRecord> = {}) => subjectRecord({ projectId: 'brain', kind: 'slack-delivery', id: 'ask', episode: '2026-11-20T10:00:00.000Z', stage: 'person', stop: null, lastWorker: '', head: '', unsettledEffect: true, expected: 'uncertain-effect', sources: ['slack-delivery'], ...extra });
const conversationRecord = () => subjectRecord({ projectId: 'brain', kind: 'conversation', id: 'old', stage: 'conversation:pm', stop: null, head: '', sources: ['stopped-work'] });

function slot(result: TriageResult, input: FrozenInput, stage: OpinionStage, provider: Provider, reservation: string) {
    const session = `${provider}-${reservation}`;
    return { opinion: { status: 'valid' as const, result, envelope: { incident: INCIDENT, stage, round: 1, reservation, provider, model: 'm', session, inputIdentity: input.identity } }, launch: { reservation, provider, session, round: 1 } };
}
function world(records: IncidentSubjectRecord[], edit: { second?: TriageResult; secondReservation?: string; secondProvider?: Provider } = {}) {
    const packet = packetFor(records), input = frozen(sourcesFor(packet));
    const request: CorroborationRequest = {
        input, current: currentFor(packet, records),
        triage: slot(staleState(packet), input, 'triage', 'claude', 'r-1'),
        secondOpinion: slot(edit.second ?? staleState(packet), input, 'second-opinion', edit.secondProvider ?? 'codex', edit.secondReservation ?? 'r-2'),
        slots: { triageUsed: 1, secondOpinionUsed: 1, admissible: false },
    };
    const candidates: SettlementCandidates = { incident: INCIDENT, revision: packet.incident.revision, packet: packet.digest, subjects: records.map(record => ({
        ...repairSubject(record), mapping: 'supersede-slack-delivery' as const,
        records: { supersessions: [{ original: { id: 'delivery', fingerprint: 'a'.repeat(64) }, replacement: { id: 'replacement', fingerprint: 'b'.repeat(64) }, request: { id: 'replace' }, context: 'c'.repeat(64) }] },
    })) };
    return { packet, input, request, candidates };
}

test('a genuine agreeing pair and the Office reading of a standalone Slack subject make one proposal bound to that request', () => {
    const { request, candidates, input, packet } = world([slackRecord()]);
    expect(corroborate(request).outcome).toBe('retain-block');
    const made = staleStateProposal(request, candidates, EVENT);
    expect(made).toEqual({ ok: true, proposal: {
        eventId: EVENT, expectedRevision: packet.incident.revision, packet: packet.digest, reason: 'The job has since finished.',
        basis: { inputIdentity: input.identity, reservations: ['r-1', 'r-2'], release: { commit: COMMIT, manifestDigest: 'd'.repeat(64) } },
        settlements: candidates.subjects,
    } });
});

test('mismatched frozen input, a repeated reservation, a real block, an authority prerequisite or an unsupported subject make no proposal', () => {
    const base = world([slackRecord()]);
    const other = world([slackRecord({ id: 'other' })]);
    expect(staleStateProposal({ ...base.request, input: other.input }, base.candidates, EVENT)).toMatchObject({ ok: false });
    expect(staleStateProposal(base.request, other.candidates, EVENT)).toMatchObject({ ok: false });
    expect(staleStateProposal(world([slackRecord()], { secondReservation: 'r-1', secondProvider: 'claude' }).request, base.candidates, EVENT)).toMatchObject({ ok: false });
    const blocked = world([slackRecord()], { second: realBlock(base.packet) });
    expect(staleStateProposal(blocked.request, blocked.candidates, EVENT)).toMatchObject({ ok: false, reason: expect.stringContaining('retain-block') });
    const veto = world([slackRecord()]);
    (veto.request.triage!.opinion as any).result = { ...staleState(veto.packet), authorityPrerequisite: 'Joe must decide who owns the notice.' };
    expect(staleStateProposal(veto.request, veto.candidates, EVENT)).toMatchObject({ ok: false });
    const unsupported = { ...base.candidates, subjects: [{ ...repairSubject(slackRecord()), unsupported: 'held' }] };
    expect(staleStateProposal(base.request, unsupported, EVENT)).toMatchObject({ ok: false });
    expect(staleStateProposal(base.request, { ...base.candidates, extra: 1 }, EVENT)).toMatchObject({ ok: false, reason: expect.stringContaining('not valid') });
});

test('the Slack exception does not reach any other unsettled source: a conversation in an uncertain wait keeps its block', () => {
    const records = [conversationRecord()];
    records[0].unsettledEffect = true;
    const { request, candidates } = world(records);
    const reading = { ...candidates, subjects: candidates.subjects.map(entry => ({ ...entry })) };
    expect(corroborate({ ...request, current: { ...request.current, settlement: reading } }).outcome).toBe('retain-block');
    expect(staleStateProposal(request, reading, EVENT)).toMatchObject({ ok: false, reason: expect.stringContaining('retain-block') });
});
