import type { FeatureQuestionProjection } from '../../../src/contracts/features';
import type { Store } from '../../store/store';
import { FEATURE_PLANNING } from '../../office/config';
import { featurePolicy, type FeaturePlanningBindings } from '../progression/policy';
import { pendingRounds, roundAuthor } from './pending-round';
import { normalizeQuestion } from '../../../src/features/questions/normalize-question';
import { draftAccessWait, draftCaptureRetryOption } from '../progression/private-draft';
import { isCaptureRound } from '../progression/private-recovery';
import { automaticIntakeWait } from '../handoff/intake-eligibility';
/** Never expose persisted answers or executable descriptors. */
export function pendingQuestions(stores: Iterable<Store>, bindings: FeaturePlanningBindings = FEATURE_PLANNING): FeatureQuestionProjection[] {
    const result: FeatureQuestionProjection[] = [];
    for (const store of stores) {
        const policy = featurePolicy(store.project.id, bindings);
        const regularQuestions = policy.assessment.enabled || policy.progression === 'automatic';
        if (!regularQuestions && policy.progression !== 'private-draft') continue;
        const state = store.state;
        if (state.paused) continue;
        for (const feature of state.features || []) {
            if (feature.paused) continue;
            const privateDraft = feature.progression === 'private-draft';
            if (!privateDraft && (feature.status !== 'waiting' || !regularQuestions || automaticIntakeWait(store, feature))) continue;
            const draftWait = privateDraft && draftAccessWait(store, feature, bindings);
            for (const round of pendingRounds(feature)) {
                if (privateDraft && isCaptureRound(round)) {
                    if (!draftCaptureRetryOption(store, feature, round, bindings)) continue;
                } else if (draftWait || feature.status !== 'waiting') continue;
                try {
                    const questions = round.questions.map(question => normalizeQuestion(question, question.id));
                    const options = round.options?.map(({ id, label, tradeoff }) => ({ id, label, tradeoff }));
                    result.push({
                        projectId: store.project.id,
                        projectName: store.project.name,
                        ticket: feature.sourceTicket || undefined,
                        featureId: feature.id,
                        title: feature.title,
                        asker: roundAuthor(round),
                        revision: feature.revision,
                        roundId: round.id,
                        createdAt: round.createdAt,
                        ...(round.reviewRun ? { reviewRun: round.reviewRun, reviewRevision: round.reviewRevision } : {}),
                        questions,
                        options,
                    });
                } catch {
                    // Keep other rounds available when a saved question cannot be displayed.
                }
            }
        }
    }
    return result.sort((a,b)=>a.createdAt.localeCompare(b.createdAt)||a.projectId.localeCompare(b.projectId)||a.featureId.localeCompare(b.featureId)||a.roundId.localeCompare(b.roundId));
}
