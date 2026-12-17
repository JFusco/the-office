import type { Store } from '../../store/store';
import { failCapture, saveCaptureRequest, type CaptureRequest } from './capture-store';
import { assessmentEpisode, closeAssessment } from './disposition-store';
import { recoveryQuestion } from '../questions/recovery-question';
import { stageBudget } from '../progression/attempt-budget';
import { capturePickupWait } from './intake-eligibility';
import { syncDraftCaptureRecovery } from '../progression/private-recovery';
/** Exhaustion fails intake open, while an enrolled feature retains ownership and asks once. */
export function failEvidenceCapture(store: Store, request: CaptureRequest, error: unknown) {
    if (capturePickupWait(store, request.key)) {
        request.attempts = Math.max(0, (request.attempts ?? 1) - 1);
        request.status = 'queued';
        saveCaptureRequest(store, request);
        return;
    }
    if (!failCapture(store, request, error)) return;
    const episode = request.target.startsWith('assessment:') ? assessmentEpisode(store, request.target.slice(11)) : undefined;
    if (episode && !episode.closedAt) closeAssessment(store, episode, 'ordinary-by-unavailable', store.clock.now(), String(error));
    for (const feature of store.state.features || []) {
        const target = feature.handoff ? 'assessment:' + feature.handoff.episodeId : 'feature:' + feature.id;
        if (target !== request.target || feature.phase === 'complete') continue;
        if (feature.progression === 'private-draft') {
            syncDraftCaptureRecovery(feature, request, store.clock.now());
            continue;
        }
        const budget = stageBudget(feature, feature.phase); budget.wait = 'questions'; budget.nextAt = null;
        recoveryQuestion(feature, store.clock.now(), 'Provider evidence capture exhausted its recovery budget: ' + String(error), false, 'capture:' + request.target);
    }
}
