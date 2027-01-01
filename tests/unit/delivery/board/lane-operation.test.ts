import { expect, test } from 'vitest';
import { laneEffectKey, type LaneOperation } from '../../../../server/delivery/board/lane-operation';
import { laneEffectKey as writerKey, type LaneOperation as WriterOperation } from '../../../../server/delivery/board/lane-effect';

test('the writer exposes the shared key and operation contract', () => {
    const operation: WriterOperation = { id: 'closeout' };
    expect(writerKey).toBe(laneEffectKey);
    expect(laneEffectKey(operation, 'issue')).toBe('closeout:lane:issue');
});

test('a lane key preserves both identifiers and ignores mutable operation options', () => {
    const operation: LaneOperation = {
        id: 'draft:head:in-review', captureStatusReceipt: true, retainIntent: true,
        boundCard: { project: 'board', item: 'card:one', field: 'status', option: 'review' },
    };
    expect(laneEffectKey(operation, 'card:one')).toBe('draft:head:in-review:lane:card:one');
    expect(laneEffectKey({ id: operation.id }, 'card:one')).toBe('draft:head:in-review:lane:card:one');
    expect(laneEffectKey(operation, 'card:two')).toBe('draft:head:in-review:lane:card:two');
});
