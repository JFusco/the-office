import { afterEach, expect, test, vi } from 'vitest';
import { currentEditorAttempt, openEditorAttempt } from '../../../../server/maintenance/acceptance/attempt';
import { assertSampledCheckpoint, checkpointVerification } from '../../../../server/maintenance/acceptance/verification-checkpoint';
import { watchAccounted } from '../../../../server/maintenance/publication/editor-settlement';
import { handbackFixture } from './support/handback-fixture';
import { sampledProposal } from './support/sampled-handback-fixture';

const clean: (() => void)[] = [];
afterEach(() => clean.splice(0).reverse().forEach(fn => fn()));

test('the attempt and clone retain one binding from admission through the first saved whole watch', async () => {
    const f = await sampledProposal(clean);
    const binding = { attemptId: f.attempt.id, cloneId: f.editor.identity, policyDigest: f.run.acceptancePolicy };
    expect(f.editor.sampledWatch).toEqual(binding);
    const first = f.reopen();
    const run = first.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    const attempt = openEditorAttempt(first, run, candidate, f.step);
    expect(attempt).toMatchObject({ id: f.attempt.id, watchVersion: 2 });
    expect(candidate.acceptance!.attempts).toHaveLength(1);
    const editor = candidate.editor!, original = editor.sampledWatch!;
    for (const changed of [{ attemptId: 'different' }, { cloneId: 'different' }, { policyDigest: 'd'.repeat(64) }]) {
        editor.sampledWatch = { ...original, ...changed };
        expect(() => currentEditorAttempt(first, run, candidate, f.step)).toThrow(/watch/);
    }
    editor.sampledWatch = original;
    checkpointVerification(first, candidate, attempt, f.whole);
    const saved = f.reopen().state.maintenance!.runs[0].publication!.candidates[0];
    const accepted = saved.acceptance!.attempts[0];
    expect(saved.editor!.sampledWatch).toEqual(binding);
    expect(saved.editor!.settlements).toEqual([f.whole]);
    expect(accepted.validation).toMatchObject({ phase: 'verification', workerId: f.work.id, head: f.head,
        sampledWatchSha256: f.whole.sampledWatch!.journalSha256 });
    expect(accepted.admitted).toBeUndefined();
    expect(() => assertSampledCheckpoint(saved, accepted)).not.toThrow();
    for (const changes of [{ head: f.base }, { workerId: 'another-worker' }, { policyDigest: 'd'.repeat(64) }, { watchVersion: undefined }]) {
        expect(() => assertSampledCheckpoint(saved, { ...accepted, ...changes })).toThrow();
    }
});

test('mismatched, incomplete and foreign evidence all leave the candidate at its original unverified head', async () => {
    const f = await sampledProposal(clean);
    const { whole, candidate, attempt, store } = f;
    for (const change of [{ attemptId: 'different' }, { policyDigest: 'd'.repeat(64) }, { cloneId: 'different' },
        { journalSha256: 'f'.repeat(64) }, { possibleHolders: 1 }]) {
        expect(() => checkpointVerification(store, candidate, attempt, { ...whole, sampledWatch: { ...whole.sampledWatch!, ...change } })).toThrow();
    }
    expect(() => checkpointVerification(store, candidate, attempt, { ...whole, sampledWatch: undefined })).toThrow();
    expect(() => checkpointVerification(store, candidate, attempt, { ...whole, window: 'partial', coverage: 'incomplete' })).toThrow();
    expect(() => checkpointVerification(store, candidate, attempt, { ...whole, outcome: 'inconclusive' })).toThrow();
    expect(() => checkpointVerification(store, candidate, attempt, { ...whole, scans: whole.scans + 1 })).toThrow();
    for (const work of [[], [f.work, f.work], [{ ...f.work, requestId: 'another-run' }],
        [{ ...f.work, status: 'interrupted' as const }], [{ ...f.work, completionAccepted: true as const }], [{ ...f.work, processId: 0 }]]) {
        store.state.workLog = work;
        expect(() => checkpointVerification(store, candidate, attempt, whole)).toThrow(/worker|assignment/);
    }
    expect(attempt.validation).toBeUndefined();
    expect(candidate.editor!.settlements).toBeUndefined();
    const durable = f.reopen().state.maintenance!.runs[0].publication!.candidates[0];
    expect(durable.acceptance!.attempts[0].validation).toBeUndefined();
    expect(f.git(candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
});

test('a failed Store save leaves the original sampled receipt usable for one exact retry', async () => {
    const f = await sampledProposal(clean);
    vi.spyOn(f.store, 'save').mockImplementationOnce(() => { throw new Error('checkpoint save interrupted'); });
    expect(() => checkpointVerification(f.store, f.candidate, f.attempt, f.whole)).toThrow('checkpoint save interrupted');
    expect(f.editor.settlements).toBeUndefined();
    expect(f.attempt.validation).toBeUndefined();
    const reopened = f.reopen(), candidate = reopened.state.maintenance!.runs[0].publication!.candidates[0];
    const attempt = candidate.acceptance!.attempts[0];
    checkpointVerification(reopened, candidate, attempt, f.whole);
    checkpointVerification(reopened, candidate, attempt, f.whole);
    expect(candidate.editor!.settlements).toEqual([f.whole]);
});

test('historical clones use their own watch version and cannot pass a sampled receipt to the old checkpoint', async () => {
    const f = handbackFixture(clean);
    const p = await f.proposal('fix: historical');
    const editor = f.candidate.editor!;
    expect(editor.watchVersion).toBe(1);
    expect(p.attempt.watchVersion).toBeUndefined();
    expect(editor.sampledWatch).toBeUndefined();
    const sampled = await sampledProposal(clean);
    expect(() => checkpointVerification(f.store, f.candidate, p.attempt, sampled.whole)).toThrow(/watch/);
    const { sampledWatch: _sampled, ...legacy } = sampled.whole;
    checkpointVerification(f.store, f.candidate, p.attempt, legacy);
    const saved = f.reopen().state.maintenance!.runs[0].publication!.candidates[0];
    expect(saved.acceptance!.attempts[0].validation?.sampledWatchSha256).toBeUndefined();
    expect(watchAccounted(saved.editor!)).toBe(true);
    expect(watchAccounted({ watchVersion: 1, settlements: [sampled.whole] })).toBe(false);
    expect(watchAccounted({})).toBe(true);
});
