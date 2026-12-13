import { expect, test } from 'vitest';
import { observe } from '../../../server/overlord/observe';
import { checkpoint } from '../../../server/overlord/checkpoint';
import { savedDecision } from '../../../server/overlord/status';
import { fixture, now } from './fixture';

test('a saved decision counts each subject without claiming another check or replacing its time', async () => {
    const { dir, source } = fixture();
    expect(savedDecision(null)).toBeNull();
    await observe(dir, source, now);
    const stored = checkpoint(dir).last!;
    const earlier = structuredClone(stored);
    const summary = { recordedAt: now.toISOString(), incidents: 1, subjects: 1, withoutActions: 0, harper: 0 };
    expect(savedDecision(stored)).toEqual(summary);
    await observe(dir, source, new Date(+now + 300000));
    expect(savedDecision(checkpoint(dir).last)).toEqual(summary);

    const row = earlier.observation.rows[0];
    row.actions![0].harper = true;
    expect(savedDecision(earlier)).toEqual({ ...summary, harper: 1 });
    Reflect.deleteProperty(row, 'actions');
    expect(savedDecision(earlier)).toEqual({ ...summary, withoutActions: 1 });
    expect(checkpoint(dir).last).toEqual(stored);
    await observe(dir, { ...source, locked: () => true }, new Date(+now + 600000));
    expect(savedDecision(checkpoint(dir).last)).toBeNull();
});
