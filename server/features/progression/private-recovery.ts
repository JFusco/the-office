import type { Feature, FeatureRound } from '../../../src/contracts/features';
import type { Store } from '../../store/store';
import { captureRequest, type CaptureRequest } from '../handoff/capture-store';
import { harnessQuestion, recoveryPreconditions } from '../questions/harness-question';
import { pendingRounds, roundAuthor } from '../questions/pending-round';
import { stageBudget } from './attempt-budget';
import { draftAccessWait, failedDraftCapture } from './private-draft';

export const DRAFT_CAPTURE_WAIT = 'Private planning is waiting for current ticket evidence.';

export function isCaptureRound(round: FeatureRound) {
    return roundAuthor(round) === 'harness' && !!round.options?.some(option => option.action === 'retry' && option.target.startsWith('capture:'));
}

export function retireDraftCaptureRound(feature: Feature, round: FeatureRound, now: string) {
    round.resolvedAt = now;
    const other = pendingRounds(feature)[0];
    if (round.captureRecovery?.restoreQueue && feature.status === 'waiting' && feature.recovery?.wait === 'questions' && !other) {
        feature.recovery.wait = undefined;
        feature.status = 'queued';
    } else if (!round.captureRecovery && !other && feature.recovery?.wait === 'questions') {
        // An unbound saved round cannot authorize a retry. Its old wait may wake on matching evidence.
        feature.recovery.wait = 'provider';
    }
    if (!feature.paused && feature.status !== 'working')
        feature.detail = DRAFT_CAPTURE_WAIT;
}

/** Advance only the capture decision. The reader keeps its attempt, wait and authorization. */
export function syncDraftCaptureRecovery(feature: Feature, capture: CaptureRequest, now: Date) {
    if (feature.progression !== 'private-draft' || !['discovery', 'plan'].includes(feature.phase) ||
        !feature.handoff || capture.target !== 'assessment:' + feature.handoff.episodeId || capture.key !== feature.sourceTicket) return;
    const rounds = pendingRounds(feature, 'harness').filter(isCaptureRound);
    const current = rounds.find(round => round.captureRecovery?.generation === capture.generation &&
        round.captureRecovery.providerVersion === capture.providerVersion && capture.status === 'failed');
    for (const round of rounds) if (round !== current) retireDraftCaptureRound(feature, round, now.toISOString());
    if (current || capture.status !== 'failed') return;

    const restoreQueue = feature.status === 'queued' && !feature.recovery?.wait;
    if (restoreQueue) {
        const budget = stageBudget(feature, feature.phase);
        budget.wait = 'questions'; budget.nextAt = null;
        feature.status = 'waiting';
    }
    harnessQuestion(feature, now, 'Provider evidence capture exhausted its recovery budget: ' + capture.error, false,
        'capture:' + capture.target, { generation: capture.generation, providerVersion: capture.providerVersion, restoreQueue });
}

/** Rebuild historical questions without reusing the authority saved on an unbound round. */
export function recoverSavedDraftCapture(store: Store, feature: Feature) {
    if (feature.progression !== 'private-draft' || !feature.handoff) return;
    const rounds = pendingRounds(feature, 'harness').filter(isCaptureRound);
    // Older drafts could retain only the reader decision when both budgets ran out.
    if (feature.paused) return;
    const capture = captureRequest(store, 'assessment:' + feature.handoff.episodeId);
    if (!capture || capture.status === 'failed' && !failedDraftCapture(store, feature)) return;
    const needsSync = (!rounds.length && capture.status === 'failed') || rounds.some(round =>
        capture.status !== 'failed' || round.captureRecovery?.generation !== capture.generation ||
        round.captureRecovery.providerVersion !== capture.providerVersion);
    if (needsSync) store.transaction(() => syncDraftCaptureRecovery(feature, capture, store.clock.now()));
}

/** Resume reopens a decision while keeping the retry budget and any reader wait intact. */
export function resumePrivateRecovery(store: Store, feature: Feature, capture: CaptureRequest | undefined) {
    const now = store.clock.now(), budget = feature.recovery;
    if (budget?.wait === 'pause' && budget.revision === feature.revision && budget.stage === feature.phase) {
        const saved = feature.rounds.slice().reverse().find(round => round.revision === feature.revision && round.appliedOptionId === 'pause' &&
            roundAuthor(round) === 'harness' && round.options?.some(option => option.action === 'pause' && option.target === 'stage:' + feature.phase &&
                option.preconditionsDigest === recoveryPreconditions(feature)));
        if (saved) {
            budget.wait = 'questions';
            harnessQuestion(feature, now, saved.questions[0].question);
        } else if (feature.rounds.some(round => round.revision === feature.revision && round.appliedOptionId === 'pause' && isCaptureRound(round))) {
            budget.wait = 'provider';
        }
    }
    if (capture) syncDraftCaptureRecovery(feature, capture, now);
    const round = pendingRounds(feature)[0];
    if (!round) return false;
    feature.detail = isCaptureRound(round) || !draftAccessWait(store, feature) ? round.questions[0]?.question || 'Casey is waiting for your answers.'
        : DRAFT_CAPTURE_WAIT;
    return true;
}
