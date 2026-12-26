import { expect, it } from 'vitest';
import { recoveryOrder, type RecoveryEntry } from '../../../../../server/workers/subscription/review/recovery-order';

const first: RecoveryEntry = { id: '01', approach: 'native', attempt: 'first', outcome: 'format-retryable' };
const retry: RecoveryEntry = { ...first, attempt: 'retry', outcome: 'A' };
const second: RecoveryEntry = { ...first, approach: 'checklist', outcome: 'B' };

it('offers an immediate retry of an eligible failure without moving the next first attempt', () => {
    expect(recoveryOrder([]).first).toEqual({ id: '01', approach: 'native' });
    const offer = recoveryOrder([first]);
    expect(offer.retry).toEqual({ id: '01', approach: 'native' });
    expect(offer.first).toEqual({ id: '01', approach: 'checklist' });
    expect(recoveryOrder([first, retry]).first).toEqual(offer.first);
    expect(recoveryOrder([first, retry]).retry).toBeUndefined();
    expect(recoveryOrder([first, second]).first).toEqual({ id: '02', approach: 'checklist' });
    expect(() => recoveryOrder([first, second, retry])).toThrow();
});

it('continues after an ineligible first format failure without offering a retry', () => {
    const failed = { ...first, outcome: 'format-invalid' };
    expect(recoveryOrder([failed])).toMatchObject({
        first: { id: '01', approach: 'checklist' }, retry: undefined, stop: undefined,
    });
    expect(() => recoveryOrder([failed, retry])).toThrow('Unexpected recovery position');
    expect(recoveryOrder([failed, second]).first).toEqual({ id: '02', approach: 'checklist' });
});

it.each(['A', 'B', 'OK', 'HELP'])('never retries valid choice %s, regardless of grade', outcome => {
    expect(() => recoveryOrder([{ ...first, outcome }, retry])).toThrow();
});

it('refuses stale, out-of-order, duplicate and malformed history', () => {
    for (const input of [
        [second], [retry], [first, first], [first, retry, retry],
        [first, { ...retry, id: '02' }], [first, { ...retry, approach: 'checklist' }],
        [{ ...first, outcome: 'invalid' }], [{ ...first, attempt: 'other' }],
        [{ ...first, raw: 'content' }], [{ ...first, id: '1' }],
    ]) expect(() => recoveryOrder(input)).toThrow();
});

it.each([null, 'limit'] as const)('stops both kinds of request after %s', outcome => {
    for (const entries of [[{ ...first, outcome }], [first, { ...retry, outcome }]]) {
        expect(recoveryOrder(entries)).toMatchObject({ first: undefined, retry: undefined, stop: outcome ?? 'held' });
        expect(() => recoveryOrder([...entries, second])).toThrow();
        expect(() => recoveryOrder([...entries, retry])).toThrow();
    }
});

it.each(['format-invalid', 'format-retryable'])('ends a study when a retry records %s', outcome => {
    const entries = [first, { ...retry, outcome }];
    expect(recoveryOrder(entries)).toMatchObject({ first: undefined, retry: undefined, stop: 'retry-failed' });
    expect(() => recoveryOrder([...entries, second])).toThrow();
});
