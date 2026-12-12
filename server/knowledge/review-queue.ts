import type { KnowledgeState, LearningOpportunity, LearningSubject, PendingRetrospective } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { blockingTrigger, isBlocking } from './blocking-trigger';
import { coveredMaintenanceStop } from './maintenance-triggers';
import { directMaterial, legacyReviews, reviewIdentity, type Material } from './review-material';

type SubjectFields = Pick<PendingRetrospective, 'source' | 'subject' | 'jobId'>;
export const reviewSubject = (batch: SubjectFields): LearningSubject =>
    batch.source || { kind: batch.subject || 'job', id: batch.jobId };
export const sameSubject = (batch: SubjectFields, subject: LearningSubject) => {
    const source = reviewSubject(batch);
    return source.kind === subject.kind && source.id === subject.id;
};

/** Rollback applies to new subjects. Do not strand evidence in a batch started before the switch. */
export function usingMaterialReviews(knowledge: KnowledgeState, subject: LearningSubject) {
    return !legacyReviews(subject.kind) || knowledge.pending.some(item => item.review && sameSubject(item, subject));
}

export function retrospectiveClaims(store: Store): Set<string> {
    return new Set(store.activeClaims().filter(claim => claim.work.kind === 'retrospective').map(claim => claim.work.id));
}

export const reviewClaimed = (batch: PendingRetrospective, claimed: ReadonlySet<string>) =>
    claimed.has(batch.id) || batch.review?.triggerIds.some(id => claimed.has(id));

export const unstartedReview = (batch: PendingRetrospective) => !batch.frozen && !batch.packetDigest && !batch.attempts;
export const writableReview = (batch: PendingRetrospective, claimed: ReadonlySet<string>) =>
    unstartedReview(batch) && !reviewClaimed(batch, claimed);

export function pendingTriggerIds(knowledge: KnowledgeState): Set<string> {
    return new Set([
        ...knowledge.pending.flatMap(entry => [entry.id, ...(entry.review?.triggerIds ?? (Array.isArray(entry.eventIds) ? entry.eventIds : []))]),
        ...Object.values(knowledge.reviewAliases ?? {}).flat(),
    ]);
}

function retainExcerpt(batch: PendingRetrospective, event: LearningOpportunity) {
    const items = batch.opportunities ??= [];
    items.push(event);
    if (items.length <= 20) return;
    const routine = items.findIndex(item => !item.reviewKey);
    items.splice(Math.max(0, routine), 1);
    batch.omittedEvents = (batch.omittedEvents || 0) + 1;
}

export function appendObservation(batch: PendingRetrospective, event: LearningOpportunity, key?: string) {
    (batch.eventIds ??= []).push(event.id);
    const excerpt = structuredClone(event);
    if (key && !batch.opportunities?.some(item => item.reviewKey === key)) excerpt.reviewKey = key;
    retainExcerpt(batch, excerpt);
}

function mergeReviewEvidence(batch: PendingRetrospective, other: PendingRetrospective) {
    batch.eventIds = [...new Set([...(batch.eventIds || []), ...(other.eventIds || [])])];
    batch.omittedEvents = (batch.omittedEvents || 0) + (other.omittedEvents || 0);
    for (const excerpt of other.opportunities || []) retainExcerpt(batch, excerpt);
}

/** Direct triggers and accepted results meet here in either order. Existing frozen and claimed inputs are immutable. */
export function queueReview(store: Store, subject: LearningSubject, input: PendingRetrospective, material: Material, observation?: LearningOpportunity) {
    const knowledge = store.state.knowledge!;
    const claimed = retrospectiveClaims(store);
    const matches = knowledge.pending.filter(batch => sameSubject(batch, subject));
    const writable = (batch: PendingRetrospective) => writableReview(batch, claimed);
    const subjectKey = subject.kind + ':' + subject.id;
    const defer = (event: LearningOpportunity) => {
        ((knowledge.deferredObservations ??= {})[subjectKey] ??= []).push(event.id);
    };
    if (observation && material.kind === 'progress' && (matches.some(item => item.review?.terminal && !writable(item)) ||
        (['completed', 'retired'] as const).some(kind => knowledge.reviewedEvents?.includes(reviewIdentity(store, subject, { kind, facts: null })!)))) {
        defer(observation);
        return;
    }

    const historicalParks = subject.kind === 'job' ? matches.filter(item =>
        !item.review && item.trigger === 'parked' && !knowledge.consumed.includes(item.id)) : [];
    // Bind the old park before progress can advance the material episode. Keep held inputs unchanged.
    for (const park of historicalParks) {
        const keys = knowledge.historicalParkKeys ??= {};
        keys[park.id] ??= reviewIdentity(store, subject, directMaterial(park))!;
    }
    const key = reviewIdentity(store, subject, material);
    const existing = key ? matches.find(item => item.review?.keys.includes(key)) : undefined;
    const run = material.kind === 'stop' && subject.kind === 'maintenance'
        ? store.state.maintenance?.runs.find(item => item.id === subject.id) : undefined;
    const stoppedRun = run && (run.status === 'blocked' || run.status === 'interrupted') ? run : undefined;
    const covered = key && (knowledge.reviewedEvents?.includes(key) ||
        stoppedRun && coveredMaintenanceStop(knowledge.consumed, stoppedRun.id, stoppedRun.steps.length));
    const historicalPark = material.kind === 'stop' && key
        ? historicalParks.find(item => knowledge.historicalParkKeys?.[item.id] === key) : undefined;
    const historicalStop = historicalPark ?? (stoppedRun && matches.find(item =>
        !item.review && item.trigger === 'blocked' && !knowledge.consumed.includes(item.id)));
    const aliasKey = historicalStop?.id ?? (existing && !writable(existing) ? key : undefined);
    if (covered || aliasKey) {
        if (observation) {
            const open = historicalStop && writable(historicalStop) ? historicalStop : matches.find(writable);
            if (open) appendObservation(open, observation);
            else defer(observation);
        } else if (covered) {
            knowledge.consumed.push(input.id);
        } else if (aliasKey) {
            const aliases = (knowledge.reviewAliases ??= {})[aliasKey] ??= [];
            if (!aliases.includes(input.id)) aliases.push(input.id);
        }
        return;
    }

    const terminal = material.kind === 'completed' || material.kind === 'retired' ? material.kind : undefined;
    const parkKey = material.parkFacts && reviewIdentity(store, subject, { kind: 'stop', facts: material.parkFacts });
    const parkBatch = parkKey ? matches.find(item => item.review?.keys.includes(parkKey)) : undefined;
    const compatible = (item: PendingRetrospective) => writable(item) &&
        (item.review || key && item.trigger === 'learning' && (!observation || !blockingTrigger(item))) &&
        (blockingTrigger(item) !== 'repair-budget' || input.trigger !== 'repair-budget');
    const batch = existing || (parkBatch && writable(parkBatch) ? parkBatch : undefined) ||
        matches.find(item => item.review && compatible(item)) || matches.find(compatible) || input;
    if (terminal) {
        // An upgraded store can already have separate historical and material collections.
        const collections = matches.filter(item => item !== batch && compatible(item) && item.trigger === 'learning' &&
            !blockingTrigger(item) && !item.review?.keys.length);
        for (const other of collections) mergeReviewEvidence(batch, other);
        if (collections.length) knowledge.pending = knowledge.pending.filter(item => !collections.includes(item));
    }
    if (batch === input) knowledge.pending.push(batch);
    if (!batch.review) {
        batch.review = { keys: [], triggerIds: [] };
        batch.nextAt = '';
    }
    const review = batch.review;
    if (key && !review.keys.includes(key)) review.keys.push(key);
    if (parkKey && !parkBatch && !knowledge.reviewedEvents?.includes(parkKey)) review.keys.push(parkKey);
    const deferred = knowledge.deferredObservations?.[subjectKey];
    if (deferred?.length) {
        (batch.eventIds ??= []).push(...deferred);
        delete knowledge.deferredObservations![subjectKey];
    }
    if (observation) appendObservation(batch, observation, key);
    else {
        review.triggerIds.push(input.id);
        (batch.eventIds ??= []).push(input.id);
    }
    if (terminal) {
        if (terminal === 'retired' && subject.kind === 'ticket') batch.source ??= subject;
        review.terminal = terminal;
        batch.trigger = terminal;
        delete batch.blockedBy;
    } else if (material.kind === 'stop' && !review.terminal) {
        batch.blockedBy = isBlocking(input.trigger) ? input.trigger : batch.blockedBy ?? 'blocked';
    }
    if (terminal && (!observation || !review.triggerIds.length) || !review.terminal && (!observation || material.kind !== 'progress' && !existing)) {
        batch.event = input.event;
        if (input.key) batch.key = input.key;
    }
}

/** The caller's acceptance transaction also records the report, lessons and exact covered references. */
export function acceptReview(knowledge: KnowledgeState, pending: Pick<PendingRetrospective, 'id' | 'review' | 'eventIds'>) {
    const review = pending.review;
    if (review) {
        const current = knowledge.pending.find(item => item.id === pending.id);
        if (!current?.review || JSON.stringify(review) !== JSON.stringify(current.review) || !review.keys.length) return false;
        const accepted = knowledge.reviewedEvents ??= [];
        if (review.keys.every(key => accepted.includes(key))) return false;
        for (const key of review.keys) if (!accepted.includes(key)) accepted.push(key);
    }
    const triggers = new Set(review?.triggerIds);
    const parkKey = knowledge.historicalParkKeys?.[pending.id];
    if (parkKey) {
        const accepted = knowledge.reviewedEvents ??= [];
        if (!accepted.includes(parkKey)) accepted.push(parkKey);
        delete knowledge.historicalParkKeys![pending.id];
        triggers.add(pending.id);
    }
    for (const key of review?.keys ?? [pending.id]) {
        for (const id of knowledge.reviewAliases?.[key] || []) triggers.add(id);
        if (knowledge.reviewAliases) delete knowledge.reviewAliases[key];
    }
    for (const id of triggers) if (id !== pending.id && !knowledge.consumed.includes(id)) knowledge.consumed.push(id);
    const eventIds = !review && triggers.size
        ? [...new Set([pending.id, ...(pending.eventIds ?? []), ...triggers])]
        : pending.eventIds;
    return { review: review && { ...review, triggerIds: [...triggers] }, eventIds };
}
