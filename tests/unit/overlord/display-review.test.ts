import { expect, test, vi } from 'vitest';
import { displaySpec, DISPLAY_PROBE } from '../../../server/incidents/display-check';
import { evidencePacket } from '../../../server/incidents/evidence-packet';
import { buildCandidate } from '../../../server/overlord/candidate-build';
import { displayAuthority } from '../../../server/overlord/display-authority';
import { displayProposalPrompt } from '../../../server/overlord/display-proposal';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import type { Follow } from '../../../server/overlord/follow-repair';
import { followWorker, type DiagnosisEvidence } from '../../../server/overlord/follow-worker';
import { digest } from '../../../server/overlord/repair-case';
import type { repairSession } from '../../../server/overlord/repair-session';
import type { command } from '../../../server/workers/process';
import { check, displayOffice, source } from '../incidents/display-fixture';
import { displaySources } from '../incidents/display-sources';
import { diagnostic } from './follow-checkpoint-fixture';
import { admission, fixing, proof } from './repair-fixture';

vi.mock('../../../server/overlord/candidate-build', () => ({ buildCandidate: vi.fn() }));

async function fixture(probe: string, refusal?: { postReviewCurrent: boolean }) {
    const spec = displaySpec(probe)!, { before, after } = displaySources(spec);
    const { grant, id } = displayAuthority(source, probe)!;
    const reading = { ...check(), probe, selector: spec.before };
    const [incident] = displayOffice().sync(reading).incidents;
    const packet = () => evidencePacket({ incident, history: { total: 0, recent: [] },
        loadedHash: reading.release.hash, release: reading.release });
    const evidence = vi.fn<() => Promise<unknown>>(async () => ({ packet: packet() }));
    const policy: FollowPolicy = { ...diagnostic, mode: 'deliver', grant, review: 'distinct-model' };
    const row: Follow = { id, source, key: grant.claim, policy: digest(policy), instance: 'current', stage: 'diagnose', verified: {}, reason: '' };
    const { regression } = JSON.parse(displayProposalPrompt(probe).trim().split('\n').at(-1)!);
    const files = [{ path: spec.file, text: after }, regression];
    const execute = vi.fn<typeof command>().mockResolvedValue(before);
    const recheck = vi.fn(async (identity?: DiagnosisEvidence) => !identity ||
        identity.incident.revision === incident.revision && identity.release.commit === source);
    const session = vi.fn<typeof repairSession>(async ({ task, prompt, head }) => {
        const writer = { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium' } as const;
        if (task.stage === 'investigate') return { ...writer, session: 'investigator', result: { route: 'display', summary: 'Display only' } };
        if (task.stage === 'repair') return { ...writer, session: 'writer', result: { files } };
        const { fingerprint } = JSON.parse(prompt.split('\n').at(-1)!);
        if (refusal) recheck.mockResolvedValueOnce(refusal.postReviewCurrent);
        return { provider: 'codex' as const, model: 'gpt-6.2-astra', effort: 'high', session: 'review-' + head,
            result: { approved: !refusal, displayOnly: true, fingerprint, reason: 'Display only' } };
    });
    const bot = { appId: 1, installationId: 2, repositoryId: 3, botId: 4, botLogin: 'repair[bot]' };
    const records: Follow['reviews'][] = [];
    const worker = followWorker(policy, row, '/synthetic/case', '/synthetic/data', bot, () => true, recheck, evidence, execute, session,
        () => { records.push(structuredClone(row.reviews)); });
    const initial = packet();
    row.diagnosis = await worker.diagnose();
    const { candidate, branch } = proof(fixing({ ...admission(), incident, revision: incident.revision, claim: row.key }));
    row.issue = incident.repair!.issue.number;
    row.stage = 'prepare';
    candidate.test = spec.test;
    candidate.files[0].path = spec.file;
    candidate.files[1].path = spec.test;
    vi.mocked(buildCandidate).mockImplementation(async input => {
        await input.preReview(input.files, input.source);
        return { candidate, review: await input.review(candidate, input.dir), cwd: input.dir };
    });
    return { records, prepare: () => worker.prepare(branch), initial, incident, evidence, recheck, execute, session, candidate, spec, packet };
}

test.each(['slack-activity-expiry-v2', 'build-observation-skew-v1'])(
    'both %s reviews get the investigator comparison from the original source and current revision', async probe => {
        const f = await fixture(probe);
        await f.prepare();
        const [diagnosis, , first, last] = f.session.mock.calls.map(([call]) => call);
        const { comparison } = JSON.parse(diagnosis.prompt.split('\n').at(-1)!);
        expect(comparison).toMatchObject({ probe, control: f.spec.control!.expected, observed: f.spec.observed, expected: f.spec.expected });
        expect(f.records).toHaveLength(2);
        expect(f.records[0]?.approve).toBeUndefined();
        expect(f.records[1]).toMatchObject({
            preflight: { decisionId: first.id, head: source, comparison: digest(comparison), outcome: 'approved' },
            approve: { decisionId: last.id, head: f.candidate.head, comparison: digest(comparison), outcome: 'approved' },
        });
        expect([first.head, last.head]).toEqual([source, f.candidate.head]);
        for (const review of [first, last]) {
            const payload = JSON.parse(review.prompt.split('\n').at(-1)!);
            expect(payload.comparison).toStrictEqual(comparison);
            expect(payload).not.toHaveProperty('evidence');
            expect(payload.fingerprint).toBe(digest(payload.target));
        }
        expect(f.recheck.mock.calls.flatMap(([p]) => p ? [p.incident.revision] : [])).toEqual([1, 1, 2, 2, 2, 2]);
        expect(f.execute.mock.calls.map(([, args]) => args)).toEqual(Array(4).fill(['show', source + ':' + f.spec.file]));
    });

test.each([[true, 'refused'], [false, 'ownership']] as const)(
    'a proposal refusal stays recorded when the post-review check returns %s', async (postReviewCurrent, code) => {
        const f = await fixture('slack-activity-expiry-v2', { postReviewCurrent });
        await expect(f.prepare()).rejects.toMatchObject({ code, step: 'preflight' });
        expect(f.session.mock.calls.map(([input]) => input.task.stage)).toEqual(['investigate', 'repair', 'review']);
        expect(f.records).toMatchObject([{ preflight: { outcome: 'refused' } }]);
        const [[before], [after]] = f.recheck.mock.calls.slice(-2);
        expect(before).toMatchObject({ incident: { revision: f.incident.revision }, release: { commit: source } });
        expect(after).toBe(before);
        const [beforeReview, afterReview] = f.recheck.mock.invocationCallOrder.slice(-2);
        const review = f.session.mock.invocationCallOrder.at(-1)!;
        expect(beforeReview).toBeLessThan(review);
        expect(afterReview).toBeGreaterThan(review);
    });

test('a stale packet cannot start the first review', async () => {
    const f = await fixture('slack-activity-expiry-v2');
    f.evidence.mockResolvedValueOnce({ packet: f.initial });
    await expect(f.prepare()).rejects.toThrow();
    expect(f.session.mock.calls.map(([input]) => input.task.stage)).toEqual(['investigate', 'repair']);
});

test.each(['missing', 'changed episode', 'changed source'])('the final review stops on %s evidence after preflight', async fault => {
    const f = await fixture('build-observation-skew-v1');
    f.evidence.mockResolvedValueOnce({ packet: f.packet() }).mockImplementationOnce(async () => {
        if (fault === 'missing') return {};
        if (fault === 'changed episode') f.incident.subjects[0].episodeCount++;
        if (fault === 'changed source') f.execute.mockResolvedValue('replacement');
        return { packet: f.packet() };
    });
    await expect(f.prepare()).rejects.toThrow();
    expect(f.session.mock.calls.map(([input]) => input.task.stage)).toEqual(['investigate', 'repair', 'review']);
});

test('the original summary pilot reviews require no new observation', async () => {
    const f = await fixture(DISPLAY_PROBE);
    await f.prepare();
    expect(f.evidence).toHaveBeenCalledOnce();
    expect(f.session).toHaveBeenCalledTimes(4);
});
