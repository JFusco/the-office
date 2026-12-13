import { expect, test, vi } from 'vitest';
import { groupCandidates } from '../../../server/incidents/candidates';
import { displayBinding, displayFailure, displaySpec, displaySpecs, DISPLAY_PROBE, knownDisplay } from '../../../server/incidents/display-check';
import { historicalSlackDisplay, slackDisplay } from '../../../server/incidents/display-slack';
import { evidencePacket } from '../../../server/incidents/evidence-packet';
import { planSync } from '../../../server/incidents/plan-sync';
import { displayAuthority, displayScope } from '../../../server/overlord/display-authority';
import { displayDiagnosis } from '../../../server/overlord/display-diagnosis';
import type { FollowPolicy } from '../../../server/overlord/follow-policy';
import type { Follow } from '../../../server/overlord/follow-repair';
import { followWorker } from '../../../server/overlord/follow-worker';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import type { repairSession } from '../../../server/overlord/repair-session';
import type { command } from '../../../server/workers/process';
import { check, displayOffice, merge, source } from '../incidents/display-fixture';
import { displaySources } from '../incidents/display-sources';
import { AT } from '../incidents/incident-fixture';
import { diagnostic } from './follow-checkpoint-fixture';

const bot = { appId: 1, installationId: 2, repositoryId: 3, botId: 4, botLogin: 'repair[bot]' };
function fixture(probe: string) {
    const spec = displaySpec(probe)!;
    const { grant, id } = displayAuthority(source, probe)!;
    const reading = { ...check(), probe, selector: spec.before };
    const [incident] = displayOffice().sync(reading).incidents;
    const packet = evidencePacket({ incident, history: { total: 0, recent: [] },
        loadedHash: reading.release.hash, release: reading.release });
    const policy: FollowPolicy = { ...diagnostic, mode: 'deliver', grant };
    const row: Follow = { id, source, key: grant.claim, policy: 'fixture', instance: 'current', stage: 'diagnose', verified: {}, reason: '' };
    const execute = vi.fn<typeof command>().mockResolvedValue(displaySources(spec).before);
    return { packet, policy, row, execute };
}

test.each(displaySpecs.slice(1))('the $probe worker sees the verified control and failing observation and can decline', async spec => {
    const { packet, policy, row, execute } = fixture(spec.probe);
    const answer = { route: 'insufficient', summary: 'The model can still stop.' };
    const session = vi.fn<typeof repairSession>().mockResolvedValue({ provider: 'codex', model: 'gpt-6.2-sol',
        effort: 'medium', session: 'investigator', result: answer });
    const worker = followWorker(policy, row, '/synthetic/case', '/synthetic/data', bot, () => true, async () => true,
        async () => ({ packet }), execute, session);
    expect(await worker.diagnose()).toEqual(answer);
    expect(execute).toHaveBeenCalledExactlyOnceWith('git', ['show', source + ':' + spec.file],
        expect.objectContaining({ cwd: policy.repo, readOnly: true }));
    const prompt = session.mock.calls[0][0].prompt;
    const { comparison } = JSON.parse(prompt.split('\n').at(-1)!);
    expect(comparison).toMatchObject({ synthetic: true, probe: spec.probe, file: spec.file, selector: spec.selector,
        control: spec.control!.expected, observed: spec.observed, expected: spec.expected });
    expect(comparison.source).toContain('export function ' + spec.selector);
    expect(session).toHaveBeenCalledOnce();
});

test.each(displaySpecs.slice(1))('a mismatched $probe packet or source cannot supply a comparison', async spec => {
    const { packet, policy, row, execute } = fixture(spec.probe);
    const { digest: _, ...body } = packet;
    const { packet: other } = fixture(displaySpecs.find(s => s.control && s !== spec)!.probe);
    await expect(displayDiagnosis(policy, row, other, execute)).rejects.toThrow('Missing original display comparison');
    for (const bad of [{ ...body, subjects: { ...body.subjects, included: [] } },
        { ...body, release: other.release, subjects: other.subjects },
        { ...body, release: { ...body.release, commit: 'c'.repeat(40) } }])
        await expect(displayDiagnosis(policy, row, { ...bad, digest: digest(bad) }, execute)).rejects.toThrow();
    expect(execute).not.toHaveBeenCalled();
    execute.mockResolvedValue('unreviewed replacement');
    await expect(displayDiagnosis(policy, row, packet, execute)).rejects.toThrow('Unverified display source');
});

test.each(displaySpecs.slice(1))('the $probe worker refuses inconsistent evidence before starting a session', async spec => {
    const { packet, policy, row, execute } = fixture(spec.probe);
    const { digest: _, ...body } = packet;
    const [subject] = body.subjects.included;
    const session = vi.fn<typeof repairSession>();
    const diagnose = (packet: unknown) => followWorker(policy, row, '/synthetic/case', '/synthetic/data', bot,
        () => true, async () => true, async () => ({ packet }), execute, session).diagnose();
    await expect(diagnose(body)).rejects.toThrow('Invalid display packet digest');
    await expect(diagnose({ ...body, digest: '0'.repeat(64) })).rejects.toThrow('Invalid display packet digest');
    for (const change of [{ episodeCount: 2 }, { head: merge }]) {
        const altered = { ...body, subjects: { ...body.subjects, included: [{ ...subject, ...change }] } };
        await expect(diagnose({ ...altered, digest: digest(altered) })).rejects.toThrow('Missing original display comparison');
    }
    const closed = { ...body, subjects: { ...body.subjects, included: [{ ...subject, status: 'cleared' }] } };
    await expect(diagnose({ ...closed, digest: digest(closed) })).rejects.toThrow();
    expect(execute).not.toHaveBeenCalled();
    expect(session).not.toHaveBeenCalled();
});

test('the original summary pilot needs no comparison packet', async () => {
    const { row, execute } = fixture(DISPLAY_PROBE);
    const policy: FollowPolicy = { ...diagnostic, mode: 'deliver', pilot: DISPLAY_PROBE };
    expect(await displayDiagnosis(policy, row, {}, execute)).toBeUndefined();
    expect(execute).not.toHaveBeenCalled();
});

test('the original held Slack identity is read-only and cannot be substituted for fresh authority', () => {
    const { probe, before, after, file, test: regression } = historicalSlackDisplay;
    expect(displaySpec(probe)).toBe(historicalSlackDisplay);
    expect(displayAuthority(source, probe)).toBeUndefined();
    expect(knownDisplay({ ...check(), probe, selector: before })).toBe(false);
    expect(knownDisplay({ ...check(), probe, selector: after, result: 'passed' })).toBe(true);

    const { ledger, sync } = displayOffice();
    const saved = planSync([], groupCandidates([displayFailure(source, probe)]), AT);
    ledger.record(saved);
    const [original] = saved.incidents;
    const { key, subjects: [bound] } = repairCase(original);
    const grant = { claim: key, source, files: [file], test: regression, bindings: [displayBinding(bound)] };
    expect(displayScope({ ...diagnostic, mode: 'deliver', grant })).toBeUndefined();

    const [fresh] = sync({ ...check(), probe: slackDisplay.probe, selector: slackDisplay.before }, 1).incidents;
    expect(fresh.id).not.toBe(original.id);
    expect(ledger.get(original.id)).toEqual(original);
    sync({ ...check(merge, true), probe: slackDisplay.probe, selector: slackDisplay.after }, 2);
    expect(ledger.get(fresh.id)?.subjects[0].status).toBe('cleared');
    expect(ledger.get(original.id)).toEqual(original);
    sync({ ...check(merge, true), probe, selector: after }, 3);
    expect(ledger.get(original.id)?.subjects[0].status).toBe('cleared');
});
