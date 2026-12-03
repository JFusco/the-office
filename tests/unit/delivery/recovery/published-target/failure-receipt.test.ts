import { afterEach, expect, test, vi } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { sanitize } from '../../../../../server/office/security';
import { codexAccounting } from '../../../../../server/telemetry/run-accounting';
import { cleanupFakes } from '../../support/fake-github';
import { advanceFixture } from './advance-fixture';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

test.each([false, true])('a long original failure seals the same evidence across restart (reopen before first sighting: %s)', async reopenFirst => {
    const failure = 'synthetic credential ?secret=x y,z\n' + 'x'.repeat(1700);
    const raw = String(new Error(failure)), truncated = raw.slice(0, 1500), once = sanitize(truncated), stable = sanitize(once);
    expect(stable).not.toBe(once);
    const f = await advanceFixture({failure, postponeAccounting: true});
    expect(f.job.staleDraftRefresh!.failure!.detail).toBe(truncated);
    const file = join(f.store.dataRoot, 'sessions', f.input.worker, 'error.json');
    const bytes = readFileSync(file, 'utf8');
    expect(JSON.parse(bytes)).toMatchObject({error: sanitize(raw), nativeFailure: {
        kind: 'failed-native-turn', nativeExitCode: 1, session: f.episode.failedCandidate?.native.session, stdoutSha256: expect.stringMatching(/^[a-f0-9]{64}$/),
    }});
    expect(f.episode.failedCandidate).toMatchObject({at: f.input.failureAt, retained: f.head, native: {worker: f.input.worker, claim: f.input.claim}});
    let store = reopenFirst ? f.reopen().store : f.store;
    store.clock = f.clock;
    const B = await f.call(f.input, store);
    expect(B, JSON.stringify(B.assessment)).toMatchObject({ observation: {failure: {at: f.input.failureAt, detail: stable}},
        assessment: {evidence: 'verified'} });
    for (const reads of [f.captureChecks, f.checks]) {
        expect(reads).toHaveLength(2);
        expect(reads.every(read => read.optionalLocks === '0' && ['--porcelain=v2','--branch','-z','--untracked-files=all'].every(arg => read.args.includes(arg)))).toBe(true);
    }
    if (!reopenFirst) store = f.reopen().store;
    store.clock = f.clock;
    const job = store.state.coordination!.jobs!.find(row => row.id === f.input.job)!;
    const work = store.state.workLog!.find(w => w.id === f.input.worker)!;
    expect(work.accounting).toBeUndefined();
    const accounting = await codexAccounting(join(store.dataRoot,'synthetic-codex'), work.sessionId, work.startedAt, f.clock.now().toISOString());
    expect(store.recordRunEvidence(work.id, accounting)).toBe('accepted');
    expect(await f.call(f.input, store)).toMatchObject({observation: B.observation, assessment: {evidence: 'verified'}});
    writeFileSync(file, bytes + '\n');
    expect(await f.call(f.input, store)).toMatchObject({observation: B.observation, assessment: {evidence: 'unverified'}});
    writeFileSync(file, bytes);
    const target = f.advance('reopened-successor.md');
    f.controls.base = f.controls.target = target;
    expect(await f.call({...f.input, previous: B.observation.id, target}, store)).toMatchObject({
        observation: {failure: B.observation.failure, ancestry: {from: f.input.target, to: target}}, assessment: {evidence: 'verified'} });
    expect(job.publishedTargets!.at(-1)!.observations?.[0]).toEqual(B.observation);
});

test('a historical record still replays as audit if the independent failure receipt is absent', async () => {
    const f = await advanceFixture(), {observation} = await f.call();
    delete f.episode.failedCandidate;
    f.store.save();
    const {store} = f.reopen();
    const report = await f.call(f.input, store);
    expect(report).toMatchObject({observation, assessment: {evidence: 'unverified', reasons: expect.arrayContaining([expect.stringMatching(/Missing original.*receipt/)])}});
    expect(store.state.coordination!.jobs![0].publishedTargets![0].observations).toEqual([observation]);
});
