import { expect, test } from 'vitest';
import type { OfficeSnapshot } from '../../../src/shared';
import { projectOutbox } from '../../../server/conversations/outbox';
import { sourceRechecked } from '../../../server/maintenance/source-recheck';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { sourceRecheckFixture } from './source-recheck-fixture';

test('only the exact pair and its committed packet receipt become history', () => {
    const { store, ids, restore } = sourceRecheckFixture();
    restore(2);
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

test.each(['packet hash', 'gap'])('a changed %s cannot hide a stop', field => {
    const { store, ids, runs, restore } = sourceRecheckFixture();
    restore(3);
    if (field === 'gap') runs[0].sourceRecheck!.gaps[0].key = 'b'.repeat(64);
    else runs[0].sourceRecheck!.sha256 = 'b'.repeat(64);
    expect(sourceRechecked(store.state, runs[0].id)).toBeUndefined();
    expect(projectOutbox(store.state).filter(row => row.status === 'open')).toMatchObject([{ id: 'maintenance:' + ids[0] }]);
});
