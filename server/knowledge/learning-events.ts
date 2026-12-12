import { learningDigest } from './digest';
import { appendObservation, queueReview, retrospectiveClaims, sameSubject, usingMaterialReviews, writableReview } from './review-queue';
import { acceptedMaterial, harperSource } from './review-material';
import type { LearningOpportunity, LearningSubject, PendingRetrospective } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import type { WorkerKnowledgeResult } from './outcomes/worker-result';
import { recordAcceptedKnowledge } from './outcomes/accepted';

export { learningDigest };
/** Called only at a domain's accepted boundary, inside its save/transaction. */
export function recordLearningOpportunity(store: Store, event: LearningOpportunity, result?: unknown): void {
    const knowledge = store.state.knowledge;
    if (!knowledge || event.origin === 'harper') return;
    const consumed = knowledge.learningConsumed ??= [];
    if (consumed.includes(event.id)) return;
    consumed.push(event.id);
    if (!knowledge.enabled) return;
    const input: PendingRetrospective = { id: `learning:${learningDigest([event.subject, event.id])}`, jobId: event.subject.id, key: event.key,
        source: event.subject, subject: event.subject.kind, trigger: 'learning', createdAt: event.at,
        event: { stage: event.stage, head: event.digest, steps: 0, reason: event.summary.slice(0, 500) }, attempts: 0, nextAt: '', lastError: '' };
    if (usingMaterialReviews(knowledge, event.subject)) return queueReview(store, event.subject, input, acceptedMaterial(store, event, result), event);
    const claimed = retrospectiveClaims(store);
    const batch = knowledge.pending.find(item => !item.review && item.trigger === 'learning' && sameSubject(item, event.subject) && writableReview(item, claimed)) ?? input;
    const fresh = batch === input;
    if (fresh) knowledge.pending.push(batch);
    appendObservation(batch, event);
    // A boundary already reached stays due; otherwise each event restarts the quiet window.
    if (event.phaseBoundary) batch.nextAt = '';
    else if (fresh || batch.nextAt) batch.nextAt = new Date(Date.parse(event.at) + 30 * 60000).toISOString();
}
/** Snapshot accepted content now; later source pruning cannot turn an unaccepted file into evidence.
 * Materiality is decided from the accepted result before clipping the stored excerpt. */
export function captureLearning(store: Store, subject: LearningSubject, key: string, stage: string, identity: string, result: unknown, summary: string, origin: 'work' | 'harper' = 'work', phaseBoundary = false, workerKnowledge?: WorkerKnowledgeResult): void {
    if (harperSource(store, subject, key)) origin = 'harper';
    const digest = learningDigest(result), id = `${subject.kind}:${subject.id}:${stage}:${identity}:${digest}`;
    if(origin==='work')recordAcceptedKnowledge(store, subject, stage, id, result, workerKnowledge);
    const text = JSON.stringify(result);
    const evidence: LearningOpportunity['evidence'] = [{ kind: 'learning', ref: id, url: '', detail: text.length > 1500 ? text.slice(0, 1450) + '\n[Accepted result excerpt; remainder omitted]' : text }];
    recordLearningOpportunity(store, { id, subject, key, stage, digest, at: store.clock.now().toISOString(), disposition: 'accepted', origin, phaseBoundary, summary: summary.slice(0, 1500), evidence }, result);
}
