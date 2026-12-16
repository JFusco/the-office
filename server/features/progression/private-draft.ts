import type { Feature, FeatureAttempt, FeatureRound } from '../../../src/contracts/features';
import { FEATURE_PLANNING } from '../../office/config';
import { holdReason } from '../../office/project-holds';
import type { Store } from '../../store/store';
import { digest } from '../documents';
import { captureRequest } from '../handoff/capture-store';
import { automaticIntakeWait } from '../handoff/intake-eligibility';
import { pendingRound, pendingRounds, roundAuthor } from '../questions/pending-round';
import { POLICY_VERSION, privateDraftEnabled } from './policy';
import { enrolled } from '../enrollment-gate';
import { assessmentEpisode } from '../handoff/disposition-store';
import { recoveryPreconditions } from '../questions/harness-question';

export const PRIVATE_DRAFT_READY = 'Open Plan to read your private draft. Use Conversation to request changes.';

/** The PM handoff is immutable. Only a product answer to that question settles it. */
export function openDraftQuestions(feature: Feature): string[] {
    if (feature.progression !== 'private-draft' || !feature.handoff) return [];
    const answered = new Set(feature.rounds.filter(round => roundAuthor(round) === 'product' && round.revision <= feature.revision)
        .flatMap(round => round.questions.filter(q => round.answers[q.id]?.trim()).map(q => q.question)));
    return feature.handoff.openQuestions.filter(question => !answered.has(question));
}

/** Freeze the inputs of the reader and of the confirmed brief, excluding status and queue bookkeeping. */
export function draftInputDigest(feature: Feature) {
    const decisions = feature.rounds.filter(round => roundAuthor(round) !== 'harness');
    return digest([feature.id, feature.projectId, feature.policyDigest, feature.revision, feature.sourceTicket, feature.handoff,
        feature.evidence, feature.baseline?.sha, feature.intent, feature.conversation.filter(m => m.role === 'human'), decisions, feature.briefs.at(-1)]);
}

function draftScopeWait(store: Store, feature: Feature, bindings: typeof FEATURE_PLANNING): string {
    if (feature.projectId !== store.project.id || !privateDraftEnabled(feature, bindings)) return 'The saved private drafting policy is no longer active.';
    if (store.state.paused || store.state.draining) return 'Private planning is paused.';
    return feature.sourceTicket || feature.handoff ? holdReason(store.project, feature.sourceTicket) || automaticIntakeWait(store, feature) : '';
}

export function draftAccessWait(store: Store, feature: Feature, bindings = FEATURE_PLANNING): string {
    if (feature.progression !== 'private-draft') return '';
    const wait = draftScopeWait(store, feature, bindings);
    if (wait || !feature.sourceTicket && !feature.handoff) return wait;
    const { handoff, evidence } = feature;
    const capture = handoff && captureRequest(store, 'assessment:' + handoff.episodeId);
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === feature.sourceTicket);
    if (!handoff || handoff.key !== feature.sourceTicket || handoff.policyDigest !== feature.policyDigest ||
        evidence?.coverage !== 'complete' || evidence.evidenceDigest !== handoff.evidence.evidenceDigest ||
        capture?.status !== 'complete' || capture.key !== feature.sourceTicket || capture.completedAt !== evidence.capturedAt ||
        issue?.updated && issue.updated !== capture.providerVersion) return 'Private planning needs current, complete ticket evidence.';
    return '';
}

export function failedDraftCapture(store: Store, feature: Feature, bindings = FEATURE_PLANNING) {
    const handoff = feature.handoff;
    if (feature.progression !== 'private-draft' || feature.status === 'working' || !['discovery', 'plan'].includes(feature.phase) ||
        !handoff || !feature.sourceTicket || handoff.key !== feature.sourceTicket ||
        handoff.policyDigest !== feature.policyDigest || draftScopeWait(store, feature, bindings)) return;
    const target = 'assessment:' + handoff.episodeId;
    const episode = assessmentEpisode(store, handoff.episodeId);
    const capture = captureRequest(store, target);
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === feature.sourceTicket);
    if (episode?.projectId === store.project.id && episode.key === feature.sourceTicket && episode.featureId === feature.id &&
        episode.outcome === 'planning-enrolled' && enrolled(store, feature.sourceTicket)?.feature.id === feature.id &&
        capture?.status === 'failed' && capture.key === feature.sourceTicket && capture.providerVersion === episode.providerVersion &&
        issue && (!issue.updated || issue.updated === capture.providerVersion)) return capture;
}

/** A failed capture can be retried with current authority while its evidence remains unavailable. */
export function draftCaptureRetryOption(store: Store, feature: Feature, round: FeatureRound, bindings = FEATURE_PLANNING) {
    const binding = round.captureRecovery;
    if (!binding || feature.paused || roundAuthor(round) !== 'harness' || !pendingRound(feature, round)) return;
    const capture = failedDraftCapture(store, feature, bindings);
    if (!capture || capture.generation !== binding.generation || capture.providerVersion !== binding.providerVersion) return;
    return round.options?.find(option => option.action === 'retry' && option.target === 'capture:' + capture.target &&
        option.preconditionsDigest === recoveryPreconditions(feature, binding));
}

export function hasCurrentDraftBrief(feature: Feature): boolean {
    const brief = feature.briefs.at(-1), authority = feature.briefAuthority;
    return !openDraftQuestions(feature).length && !!brief && brief.revision === feature.revision && brief.digest === feature.confirmedBrief &&
        authority?.kind === 'policy' && authority.policyVersion === POLICY_VERSION && authority.evidenceDigest === feature.evidence?.evidenceDigest &&
        authority.projectId === feature.projectId && authority.policyDigest === feature.policyDigest &&
        authority.draftInputDigest === draftInputDigest(feature);
}

/** A private draft can only run the two readers. Queuing, recovery or a policy change cannot promote it. */
export function privateDraftWait(store: Store, feature: Feature, attempt?: FeatureAttempt): string {
    if (feature.progression !== 'private-draft') return attempt?.draftInputDigest ? 'Private drafting authority changed.' : '';
    const wait = draftAccessWait(store, feature);
    if (wait) return wait;
    if (feature.paused) return 'Private planning is paused.';
    if (pendingRounds(feature).length) return 'Private planning is waiting for answers.';
    if (attempt && (attempt.revision !== feature.revision || attempt.baselineSha !== feature.baseline?.sha ||
        (attempt.stage === 'feature-plan') !== (feature.phase === 'plan') || attempt.draftInputDigest !== draftInputDigest(feature))) return 'The private draft inputs changed during research.';
    if (feature.phase === 'discovery') return '';
    if (feature.phase !== 'plan' || feature.plans.at(-1)?.revision === feature.revision) return 'Private planning stops at the saved draft.';
    if (!hasCurrentDraftBrief(feature)) return 'Private planning needs a current confirmed brief and settled decisions.';
    return '';
}
