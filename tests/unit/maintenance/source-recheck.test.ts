import { expect, test } from 'vitest';
import type { OfficeSnapshot } from '../../../src/shared';
import { projectOutbox } from '../../../server/conversations/outbox';
import { recoverSourceScan } from '../../../server/maintenance/recover-source-scan';
import { sourceRechecked } from '../../../server/maintenance/source-recheck';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { sourceRecheckFixture } from './source-recheck-fixture';

test('only the exact pair and its committed packet receipt become history', async () => {
    const { store, ids, execute } = sourceRecheckFixture();
    const selected = ids.slice(0, 2);
    expect(await recoverSourceScan(store, selected, () => true, execute)).toMatchObject({ state: 'verified' });
    const saved: OfficeSnapshot = JSON.parse(savedText(readSaved(store.db))!);
    const [first, second] = saved.maintenance!.runs;
    const open = () => projectOutbox(saved).filter(row => row.status === 'open').map(row => row.id);
    expect(open()).toEqual(['maintenance:' + ids[2]]);
    first.sourceRecheck = second.sourceRecheck;
    expect(sourceRechecked(saved, first.id)).toBeUndefined();
    expect(sourceRechecked(saved, second.id)).toBeTruthy();
    expect(open()).toHaveLength(2);
    saved.coordination!.checkpoints[1].endedAt = new Date().toISOString();
    expect(sourceRechecked(saved, second.id)).toBeUndefined();
    expect(open()).toHaveLength(3);
});

test('a changed packet hash cannot hide a stop', async () => {
    const { store, ids, runs, execute } = sourceRecheckFixture();
    await recoverSourceScan(store, ids, () => true, execute);
    runs[0].sourceRecheck!.sha256 = 'b'.repeat(64);
    expect(sourceRechecked(store.state, runs[0].id)).toBeUndefined();
    expect(projectOutbox(store.state).filter(row => row.status === 'open')).toMatchObject([{ id: 'maintenance:' + ids[0] }]);
});
