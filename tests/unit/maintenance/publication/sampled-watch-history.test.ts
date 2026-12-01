import { expect, test } from 'vitest';
import { SampledHistory } from '../../../../server/maintenance/publication/sampled-watch-history';

const empty = { complete: true, linked: [], ended: [], unknown: false };
function armed() {
    const history = new SampledHistory();
    history.session(0);
    history.begin('baseline', 1);
    history.finish(empty, 10);
    history.native('spawned', 'fixture-worker', true, 11);
    return history;
}

test.each([[2010, 32010, true], [2010, 32010.5, false], [3000, 32011, false]] as const)(
    'a working bracket from %d to %d measures from the previous complete observation', (begin, end, ok) => {
        const history = armed();
        history.begin('running', begin);
        expect(history.finish(empty, end)).toBe(ok);
        expect(history.completedRunningSamples).toBe(ok ? 1 : 0);
        expect(history.coverageWithinBounds).toBe(ok);
    });

test('native exit in an open bracket keeps the corresponding observed generation outstanding', () => {
    const history = armed(), generation = '0000000000000001';
    history.begin('running', 1000);
    history.finish({ ...empty, linked: [generation] }, 1001);
    history.begin('running', 2000);
    history.native('exited', 'fixture-worker', true, 2001);
    expect(history.finish({ ...empty, ended: [generation] }, 2002)).toBe(false);
    expect(history.failedSamples).toBe(1);
    expect([...history.remaining]).toEqual([generation]);
    expect(history.completedRunningSamples).toBe(1);
});

test('a private guard uses its own monotonic clock and cannot add another working sample or native lifecycle', () => {
    const history = armed();
    history.begin('running', 1000); history.finish(empty, 1001);
    history.native('exited', 'fixture-worker', true, 2000);
    history.native('drained', 'fixture-worker', true, 2001);
    history.native('returned', 'fixture-worker', true, 2002);
    history.begin('returned', 2003); history.finish(empty, 2004);
    history.session(0);
    history.begin('returned', 12_000); history.finish(empty, 20_000);
    expect(history.coverageWithinBounds).toBe(true);
    expect(history.completedRunningSamples).toBe(1);
    expect(() => history.begin('running', 21_000)).toThrow();
    expect(() => history.native('spawned', 'another-worker', true, 22_000)).toThrow();
});
