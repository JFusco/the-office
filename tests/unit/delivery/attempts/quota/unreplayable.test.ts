import { afterEach, expect, test } from 'vitest';
import { unreplayableQuotaWriter } from '../../../../../server/delivery/attempts/quota/unreplayable';
import { cleanupFakes } from '../../support/fake-github';
import { refusedWriter } from './refused-writer';

afterEach(cleanupFakes);

test('only the latest writer run\'s own saved refusal that says it cannot be replayed counts', () => {
    const { f, job, work } = refusedWriter();
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    work.quotaRefusal!.replaySafe = false;
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    // A later run of the stage the quota guard does not cover is the one that decides.
    f.store.state.workLog!.push({ ...work, id: crypto.randomUUID(), quotaRefusal: undefined });
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    f.store.state.workLog!.pop();
    // A run of another stage is not this stage's writer.
    job.stage = 'update-base';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    job.stage = 'implement';
    delete work.quotaRefusal;
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
});

test('a quota writer that is not a Claude run, or a Claude quota writer with no replay-safe refusal, is never replayed', () => {
    const { f, job, work } = refusedWriter();
    // A replay-safe Claude refusal is replayed; the same run under another provider is not.
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    work.provider = 'codex';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    work.provider = 'claude';
    // A Codex quota-fallback writer, as the runtime records it.
    const refusal = work.quotaRefusal!;
    delete work.quotaRefusal; work.quotaWriter = true; work.provider = 'codex';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    // The provider alone decides it, even beside a refusal saved as replay-safe.
    work.quotaRefusal = refusal;
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    delete work.quotaRefusal;
    // The same at the other writer stage.
    job.stage = 'update-base'; work.stage = 'github-update-base';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    job.stage = 'implement'; work.stage = 'github-implement';
    work.provider = 'claude';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(true);
    // Not covered by the quota guard at all: today's handling.
    delete work.quotaWriter; work.provider = 'codex';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    // The guard covers only the writer stages.
    work.quotaWriter = true; job.stage = 'review'; work.stage = 'github-review';
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
});
