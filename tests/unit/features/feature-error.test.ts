import { expect, test } from 'vitest';
import { FeatureError, type FeatureErrorCode } from '../../../server/features/feature-error';
import { FeatureError as RecoveryError, type FeatureErrorCode as RecoveryCode, classifyFeatureFailure } from '../../../server/features/progression/failure';
import { assertEnrollable } from '../../../server/features/enrollment-gate';
import { EffectUncertainError } from '../../../server/store/effects';
import { CommandFailure } from '../../../server/workers/process';
import { fixture } from './test-store';

const state = { uncertainEffect: false, liveProcesses: false, paused: false, replaySafe: true };

test('feature operations and recovery use a single error constructor', () => {
    const code: RecoveryCode = 'invalid-content';
    expect(RecoveryError).toBe(FeatureError);
    expect(new FeatureError(code, 'Invalid plan')).toBeInstanceOf(RecoveryError);
});

test('enrollment ownership errors reach recovery with their code and message intact', () => {
    const f = fixture();
    try {
        f.feature.sourceTicket = 'GH-1';
        const refuse = () => assertEnrollable(f.store, 'GH-1');
        expect(refuse).toThrow(FeatureError);
        const code: FeatureErrorCode = 'ownership';
        expect(refuse).toThrow(expect.objectContaining({ code, message: 'Ticket is already enrolled in a feature' }));
    } finally {
        f.close();
    }
});

test('uncertainty takes precedence over a feature decision, pause or replay', () => {
    const refusal = new FeatureError('policy-disabled', 'Feature disabled');
    expect(classifyFeatureFailure(refusal, state)).toEqual({ kind: 'wait', wait: 'policy' });
    expect(classifyFeatureFailure(refusal, { ...state, uncertainEffect: true })).toEqual({ kind: 'reconcile' });
    for (const error of [new EffectUncertainError('intent', 'Lost response'), new CommandFailure('timeout', 'uncertain-effect', true)]) {
        expect(classifyFeatureFailure(error, state)).toEqual({ kind: 'reconcile' });
        expect(classifyFeatureFailure(error, { ...state, paused: true, liveProcesses: true })).toEqual({ kind: 'reconcile' });
    }
});
