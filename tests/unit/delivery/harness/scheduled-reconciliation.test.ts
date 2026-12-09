import { expect, test } from 'vitest';
import type { Store } from '../../../../server/store/store';
import { scheduledReconciliation } from '../../../../server/delivery/harness/scheduled-reconciliation';

// Only `state` is read, so a plain state object stands in for the store.
const store = (state: object) => ({ state }) as unknown as Store;
const saved = store({ coordination: { time: { entries: [{ id: 'GH-1:2026-11-10' }], publications: [{ id: 'publication' }] } }, slackDeliveries: [{ id: 'delivery' }] });

test('each scheduled reconciliation id is recognised only while its subject is saved', () => {
    for (const id of ['time-readback:publication', 'time-unsent:GH-1:2026-11-10:0', 'slack-reread:delivery']) {
        expect(scheduledReconciliation(saved, id)).toBe(true);
        expect(scheduledReconciliation(store({}), id)).toBe(false);
        expect(scheduledReconciliation(store({ coordination: { time: { entries: [] } }, slackDeliveries: [] }), id)).toBe(false);
    }
});

test('an unsent day carries a whole release count with no leading zero', () => {
    for (const n of ['0', '1', '2', '12']) expect(scheduledReconciliation(saved, `time-unsent:GH-1:2026-11-10:${n}`)).toBe(true);
    for (const n of ['', '-1', '01', '1.5', '1:2', ' 1', '1a']) expect(scheduledReconciliation(saved, `time-unsent:GH-1:2026-11-10:${n}`)).toBe(false);
    expect(scheduledReconciliation(saved, 'time-unsent:GH-1:2026-11-10')).toBe(false);
});

test('near-misses are not recognised', () => {
    for (const id of [
        'time-readback:', 'time-readback:other', 'time-readback:publication-other', 'time-readback:publication:1', 'xtime-readback:publication',
        // A read-back names a publication, never an entry; an entry is not a publication either way round.
        'time-readback:GH-1:2026-11-10', 'time-unsent:publication:0',
        'time-unsent:', 'time-unsent:GH-1:2026-11-1:0', 'time-unsent:H-1:2026-11-10:0', 'xtime-unsent:GH-1:2026-11-10:0',
        'slack-reread:', 'slack-reread:other', 'slack-reread:delivery-other', 'slack-reread:delivery:1', 'xslack-reread:delivery',
        'time:GH-1:2026-11-10', 'time:publication', 'cost-readback:publication', 'publication', 'delivery',
    ]) expect(scheduledReconciliation(saved, id), id).toBe(false);
});
