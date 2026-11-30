import { expect, test } from 'vitest';
import { PollCadenceHistory } from '../../../server/scheduling/poll-cadence';

test('clips the preceding class at the window start and retains unknown periods', () => {
    const history = new PollCadenceHistory();
    const minute = 60_000;
    history.observe(minute, 'idle', 0);
    history.observe(10 * minute, 'idle', 0);
    history.observe(20 * minute, 'active', 0);
    history.observe(50 * minute, 'unknown', 0);
    expect(history.minutes(0, 60 * minute)).toEqual({ active: 30, idle: 19, unknown: 11 });
    expect(history.minutes(10 * minute, 70 * minute)).toEqual({ active: 30, idle: 10, unknown: 20 });
    expect(history.minutes(60 * minute, 120 * minute)).toEqual({ active: 0, idle: 0, unknown: 60 });
});
