import type { Store } from '../../store/store';
import type { Feature } from '../../../src/contracts/features';
import { FEATURE_PLANNING } from '../../office/config';
import { automaticEnabled, automaticFeature } from './policy';
import { pendingRounds } from '../questions/pending-round';
import { privateDraftWait } from './private-draft';

/** A current recovery wait or unresolved harness question withholds automatic progression until it wakes or resolves. */
export function recoveryHeld(feature: Feature): boolean {
    const recovery = feature.recovery;
    return automaticFeature(feature) && (!!recovery?.wait && recovery.revision === feature.revision && recovery.stage === feature.phase || pendingRounds(feature, 'harness').length > 0);
}

/** Only executable, freshly observed predicates may wake a saved wait. */
export function wakeFeature(store: Store, feature: Feature, stopped: boolean): boolean {
    if (feature.paused || store.state.paused || !stopped || pendingRounds(feature).length || feature.status !== 'waiting') return false;
    const recovery = feature.recovery;
    if (!recovery || recovery.revision !== feature.revision || recovery.stage !== feature.phase) return false;
    const privateReader = feature.progression === 'private-draft' &&
        (recovery.wait === 'retry' || recovery.wait === 'provider') && !privateDraftWait(store, feature);
    const automaticWake = automaticEnabled(feature, FEATURE_PLANNING) &&
        ['policy', 'pause', 'processes', 'retry', 'fence'].includes(recovery.wait || '');
    if (!privateReader && !automaticWake) return false;
    if (recovery.nextAt && Date.parse(recovery.nextAt) > store.clock.now().getTime()) return false;
    // A fence wakes only a scheduled read-back, never an unscheduled write retry.
    if (recovery.wait === 'fence' && !recovery.nextAt) return false;
    store.transaction(() => {
        const interruptedReader = privateReader && recovery.wait === 'provider' &&
            feature.attempts.some(attempt => attempt.id === feature.activeAttempt && attempt.status === 'interrupted');
        feature.status = interruptedReader ? 'blocked' : 'queued';
        feature.enqueuedAt = recovery.nextAt || store.clock.now().toISOString();
        recovery.wait = undefined; recovery.nextAt = null; recovery.generation++;
    });
    return true;
}
