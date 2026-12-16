import type { Feature, FeatureEvidenceRef } from '../../../src/contracts/features';
import type { Store } from '../../store/store';
import type { ProviderEvidence } from '../handoff/evidence-contract';
import { readEvidence } from '../handoff/evidence-artifacts';
import { automaticEnabled, privateDraftEnabled } from '../progression/policy';
import { FEATURE_PLANNING } from '../../office/config';
import { requestReplan, stageBudget } from '../progression/attempt-budget';
import { recoveryQuestion } from '../questions/recovery-question';
import { requirementDrift } from './requirement-drift';
import { captureRequest } from '../handoff/capture-store';
import { draftAccessWait, draftInputDigest, hasCurrentDraftBrief, PRIVATE_DRAFT_READY } from '../progression/private-draft';
import { wakeFeature } from '../progression/wake';
import { DRAFT_CAPTURE_WAIT, syncDraftCaptureRecovery } from '../progression/private-recovery';
import { pendingRounds } from '../questions/pending-round';

function refreshPrivateEvidence(store: Store, feature: Feature, target: string, reference: FeatureEvidenceRef, evidence: ProviderEvidence) {
    const handoff = feature.handoff;
    if (!handoff || handoff.key !== feature.sourceTicket || handoff.policyDigest !== feature.policyDigest ||
        feature.projectId !== store.project.id || !privateDraftEnabled(feature, FEATURE_PLANNING)) return;
    const capture = captureRequest(store, target);
    const issue = store.state.coordination?.listener.assigned.find(row => row.key === feature.sourceTicket);
    if (capture?.status !== 'complete' || capture.key !== feature.sourceTicket || capture.completedAt !== reference.capturedAt ||
        issue?.updated && issue.updated !== capture.providerVersion ||
        evidence.projectId !== feature.projectId || evidence.key !== feature.sourceTicket) return;

    if (reference.coverage !== 'complete' ||
        ['issue', 'comments', 'children'].some(section => evidence.coverage[section]?.state !== 'complete'))
        throw new Error('Provider evidence is incomplete');
    const matches = reference.evidenceDigest === handoff.evidence.evidenceDigest;
    const authority = matches && feature.evidence?.coverage === 'complete' && feature.evidence.evidenceDigest === reference.evidenceDigest &&
        hasCurrentDraftBrief(feature) ? feature.briefAuthority : undefined;
    feature.evidence = reference;
    if (authority?.kind === 'policy') feature.briefAuthority = { ...authority, draftInputDigest: draftInputDigest(feature) };
    else if (!matches) {
        feature.confirmedBrief = undefined;
        feature.briefAuthority = undefined;
    }

    syncDraftCaptureRecovery(feature, capture, store.clock.now());
    if (feature.recovery?.wait === 'provider') wakeFeature(store, feature, true);
    if (feature.detail === DRAFT_CAPTURE_WAIT && !feature.paused && !draftAccessWait(store, feature)) {
        const round = pendingRounds(feature)[0];
        if (round) feature.detail = round.questions[0]?.question || 'Casey is waiting for your answers.';
        else if (feature.plans.at(-1)?.revision === feature.revision) feature.detail = PRIVATE_DRAFT_READY;
        else if (feature.status === 'queued') feature.detail = 'Private planning is queued.';
    }
}

/** Apply an immutable observation without changing the original PM handoff evidence. */
export function refreshFeatureEvidence(store: Store, target: string, reference: FeatureEvidenceRef, evidence: ProviderEvidence) {
    for (const feature of store.state.features || []) {
        const expected = feature.handoff ? 'assessment:' + feature.handoff.episodeId : 'feature:' + feature.id;
        if (expected !== target || feature.phase === 'complete' || !feature.sourceTicket) continue;
        if (feature.progression === 'private-draft') {
            refreshPrivateEvidence(store, feature, target, reference, evidence);
            continue;
        }
        if (!automaticEnabled(feature, FEATURE_PLANNING)) continue;
        if (['issue','comments','children'].some(section=>evidence.coverage[section]?.state!=='complete')) throw new Error('Provider evidence is incomplete');
        const previous = feature.evidence;
        if (previous && previous.evidenceDigest !== reference.evidenceDigest) {
            const before = readEvidence(store, feature.sourceTicket, previous);
            const effects = feature.publication.flatMap(p => p.effects).flatMap(id => { const effect = store.getEffect(id); return effect ? [effect] : []; });
            const started = new Set(feature.publication.filter(p => p.startedApprovalId).map(p => p.key));
            const drift = requirementDrift(before, evidence, effects, started, store.project.repository);
            if (drift.kind === 'unavailable') throw new Error(drift.reason);
            if (drift.kind === 'changed' && !requestReplan(feature, 'evidence:' + previous.evidenceDigest + ':' + reference.evidenceDigest, store.clock.now(), drift.reason)) {
                const budget = stageBudget(feature, feature.phase); budget.wait = 'questions'; budget.nextAt = null;
                recoveryQuestion(feature, store.clock.now(), 'The lifetime replan budget is exhausted. ' + drift.reason);
            }
        }
        feature.evidence = reference;
        if (feature.recovery?.wait === 'provider' && !feature.paused && !store.state.paused) {
            feature.recovery.wait = undefined; feature.recovery.nextAt = null;
            feature.status = 'queued'; feature.enqueuedAt = store.clock.now().toISOString();
        }
    }
}
