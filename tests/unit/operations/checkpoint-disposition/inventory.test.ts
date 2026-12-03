import { afterEach, expect, test } from 'vitest';
import type { EffectIntent } from '../../../../src/contracts/work';
import { dispositionFixture, episode } from './fixture';

const cleanups: (() => void)[] = [];
function fixture() {
    const f = dispositionFixture();
    cleanups.push(f.close);
    return f;
}
afterEach(() => cleanups.splice(0).forEach(close => close()));

function effect(f: ReturnType<typeof fixture>, status: EffectIntent['status'], attemptId: string): EffectIntent {
    return {
        id: `fixture-${status}`, work: { projectId: f.project.id, kind: 'delivery', id: 'another-delivery' },
        attemptId, operation: 'synthetic-effect', target: 'synthetic-target', authorization: 'fixture',
        payload: {}, expectedState: null, status, createdAt: episode.requestedAt,
        dispatchedAt: status === 'prepared' ? '' : episode.startedAt, verifiedAt: '',
        receipt: null, error: '', elapsedMs: null,
    };
}

test.each(['prepared', 'uncertain', 'verified'] as const)('rejects a %s Effect linked by its attempt ID', async status => {
    const f = fixture();
    f.store.putEffect(effect(f, status, f.checkpoint().id));
    await expect(f.post()).rejects.toThrow('Related Effect history');
    expect(f.requests()).toEqual([]);
});

test('the disposition leaves independently attributed Effects intact', async () => {
    const f = fixture(), unrelated = effect(f, 'uncertain', 'unrelated-attempt');
    f.store.putEffect(unrelated);
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.store.getEffect(unrelated.id)).toEqual(unrelated);
    expect(f.action().status).toBe('resolved');
    expect(f.execute).not.toHaveBeenCalled();
});

test('a later independently bound run does not belong to the original checkpoint', async () => {
    const f = fixture();
    const later = '2026-12-03T19:00:00.000Z';
    f.store.state.coordination!.checkpoints.push({
        ...f.checkpoint(), id: 'later', date: '2026-12-03', dueAt: later, requestedAt: later,
        startedAt: later, endedAt: later, status: 'completed', runId: 'later-run', detail: 'Independent completion.',
    });
    f.store.state.maintenance = { ledger: '', lastDaily: '', lastWeekly: '', runs: [{
        id: 'later-run', checkpointId: 'later', requestedAt: later, startedAt: later, endedAt: later, status: 'completed',
        stage: 'complete', error: '', steps: [], weekly: false,
    }] };
    expect((await f.post())?.status).toBe(202);
    await f.pump();
    expect(f.action().status).toBe('resolved');
    expect(f.store.state.maintenance.runs).toHaveLength(1);
});
