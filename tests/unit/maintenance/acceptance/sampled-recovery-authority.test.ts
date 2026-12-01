import { afterEach, expect, test } from 'vitest';
import { boundRun } from '../../../../server/maintenance/acceptance/import-observation';
import { assertSampledCheckpoint } from '../../../../server/maintenance/acceptance/verification-checkpoint';
import { sampledProposal } from './support/sampled-handback-fixture';

const clean: (() => void)[] = [];
afterEach(() => clean.splice(0).reverse().forEach(fn => fn()));

test('an interrupted sampled handback needs its own saved verification checkpoint', async () => {
    const f = await sampledProposal(clean);
    expect(() => assertSampledCheckpoint(f.candidate, f.attempt)).not.toThrow();
    expect(() => assertSampledCheckpoint(f.candidate, f.attempt, true)).toThrow(/checkpoint is missing/);
    f.attempt.admitted = { head: f.head, at: f.store.clock.now().toISOString() };
    f.store.save();
    const loaded = f.reopen().state.maintenance!.runs[0].publication!.candidates[0];
    expect(() => assertSampledCheckpoint(loaded, loaded.acceptance!.attempts[0])).toThrow(/checkpoint is missing/);
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
});

test('a sampled clone that lost its acceptance owner cannot take the legacy import route', async () => {
    const f = await sampledProposal(clean);
    delete f.candidate.acceptance;
    f.store.state.maintenance!.runs = [];
    expect(() => boundRun(f.store, f.candidate)).toThrow(/lost its acceptance owner/);
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
});
