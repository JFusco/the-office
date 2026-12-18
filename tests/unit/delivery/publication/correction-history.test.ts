import { expect, test } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { correctionHeads, validCorrectionHistory } from '../../../../server/delivery/publication/correction-history';
import { metadataFixture } from '../../../fixtures/pr-metadata';

test('a single historical refresh retains its original update binding without a history array', () => {
    const { job, record, store } = metadataFixture(true);
    const previous = { ...record.binding, head: 'f'.repeat(40) };
    const selection = { jobId: job.id, repairId: record.id, contentSha256: digest('body'), scopeSha256: digest('scope') };
    const update = { stage: 'update-base', result: { commit: record.binding.head } };
    const repair = { ...record, publishedAfterStep: 0, correction: selection,
        refresh: { previous, previousSha256: digest(previous), selection, updateSha256: digest(update) } };
    job.steps[1] = update as never;
    expect(correctionHeads(repair)).toEqual([record.binding.head, previous.head]);
    expect(validCorrectionHistory(store, job, repair)).toBe(true);
    update.result.commit = previous.head;
    expect(validCorrectionHistory(store, job, repair)).toBe(false);
});
