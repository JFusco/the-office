import { deliveryPreview } from './delivery-preview';
import { prepareSuggestion, previewResult, suggestionInstruction } from './brain-suggestion';
import { reviewWait, busySubjects, subjectReviewClaimed, terminalForReview } from './review-eligibility';
import { currentTerminalCandidates, recordTerminalCandidate } from './learning-maintenance';
import { retrospectiveClaims, reviewClaimed, reviewSubject } from './review-queue';
import type { KnowledgeContext } from './context';
import { blockingTrigger } from './blocking-trigger';
import { reviewPacket } from './learning-packet';
import { learningDigest } from './learning-events';
import { easternDay } from '../office/clock';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { z } from 'zod';
import type { Store } from '../store/store';
import { currentAssignment } from '../workers/assignment-context';
import type { SessionInventoryAssignment } from '../workers/session-inventory-guidance';
import { acceptRetrospective } from './accept-retrospective';
import type { PendingRetrospective } from '../../src/contracts/knowledge';
import { PACKET_LIMIT, type RetrospectivePacket } from './retrospective-facts';
import { routineCompanion, stillRoutinePair } from './routine-completions';
import { retrospectivePrompt } from './retrospective-prompt';
import { RetrospectiveResultSchema, pairedResultSchema } from './retrospective-result';
import { findSubject, type RetrospectiveSubject } from './retrospective-subject';

export const RETROSPECTIVE_TIMEOUT = 20 * 60 * 1000;
const FIRST_DELAY = 5 * 60 * 1000, MAX_DELAY = 6 * 60 * 60 * 1000;
/** Capped exponential backoff; each batch has at most five total attempts. */
export const retryDelay = (attempts: number) => Math.min(MAX_DELAY, FIRST_DELAY * 2 ** Math.max(0, attempts - 1));

export interface KnowledgeRunOptions extends Pick<SessionInventoryAssignment, 'sessionInventoryScope'> {
    readOnly: true;
    effortKind: 'administrative';
    stage: 'retrospective' | 'knowledge-rollup';
    requestId: string;
    ticket: string;
    cwd: string;
    enqueuedAt: string;
    timeout: number;
}
/** Harper's model call, injected so tests never reach a provider. */
export type KnowledgeRunner = <T>(prompt: string, schema: z.ZodType<T>, opts: KnowledgeRunOptions) => Promise<T>;
type SharedLessons = Parameters<NonNullable<Parameters<typeof acceptRetrospective>[5]>>[0];

/** Harper works outside every repository, so session inventory never mistakes Harper for a ticket owner. */
export function harperFolder(store: Store, name: string): string {
    const cwd = resolve(store.dataRoot, 'retrospectives', name);
    mkdirSync(cwd, { recursive: true, mode: 0o700 });
    return cwd;
}

function reserveReview(store: Store, entry: PendingRetrospective, started: Date, pairedClaimId?: string) {
    const { attempts, nextAt, frozen, lastError, pairedClaimId: previousClaim } = entry;
    const deadline = new Date(started.getTime() + RETROSPECTIVE_TIMEOUT + retryDelay(attempts + 1)).toISOString();
    Object.assign(entry, { attempts: attempts + 1, nextAt: deadline, frozen: true, lastError: '' });
    if (pairedClaimId) entry.pairedClaimId = pairedClaimId;
    else delete entry.pairedClaimId;
    const current = () => store.state.knowledge?.pending.find(item =>
        item.id === entry.id && item.attempts === attempts + 1 && item.nextAt === deadline && item.pairedClaimId === pairedClaimId);
    return {
        current,
        release() {
            const item = current();
            if (!item) return;
            // A packet that was bound during preparation remains reusable on the next turn.
            Object.assign(item, { attempts, nextAt, lastError });
            if (frozen === undefined) delete item.frozen;
            else item.frozen = frozen;
            if (previousClaim) item.pairedClaimId = previousClaim;
            else delete item.pairedClaimId;
        },
        fail(error: unknown) {
            const item = current();
            if (!item) return;
            delete item.pairedClaimId;
            item.lastError = String(error instanceof Error ? error.message : error).slice(0, 500);
            item.nextAt = new Date(store.clock.now().getTime() + retryDelay(item.attempts)).toISOString();
            if (item.attempts >= 5) acceptRetrospective(store, item, { catalog: {} }, { summary: `Learning unavailable after five attempts: ${item.lastError}`, lessons: [] }, randomUUID());
            else store.save();
        },
    };
}

/** Runs one retrospective. Any failure keeps the occurrence pending with a later retry time.
 * Administrative effort: Harper's time never adds to a ticket's published hours. */
export async function runRetrospective(store: Store, run: KnowledgeRunner, id: string, context?: KnowledgeContext, propose?: (store: Store, sourceId: string, proposals: SharedLessons) => unknown): Promise<void> {
    const knowledge = store.state.knowledge;
    if (!knowledge || !knowledge.enabled || store.state.paused || store.state.draining || knowledge.consumed.includes(id)) return;
    let pending = knowledge.pending.find(entry => entry.id === id);
    const candidates = currentTerminalCandidates(store), claimed = retrospectiveClaims(store);
    const candidate = pending ? terminalForReview(pending, candidates) : candidates.find(entry => entry.id === id);
    if (candidate) {
        const source = { kind: candidate.subject, id: candidate.subjectId };
        if (subjectReviewClaimed(knowledge, source, claimed)) return;
        recordTerminalCandidate(store, candidate);
        pending = knowledge.pending.find(entry => entry.id === candidate.id || entry.review?.triggerIds.includes(candidate.id));
        store.save();
    }
    if (!pending || reviewWait(knowledge, pending, claimed, store) || busySubjects(store).has(reviewSubject(pending).id)) return;
    id = pending.id;
    if (pending.nextAt && Date.parse(pending.nextAt) > store.clock.now().getTime()) return;
    const subject = findSubject(store, id);
    const started = store.clock.now();
    if (!subject) {
        acceptRetrospective(store, pending, { catalog: {} }, { summary: 'The job is no longer retained; nothing to review.', lessons: [] }, currentAssignment()?.claim.id || randomUUID());
        return;
    }
    const day = easternDay(started);
    const daily = knowledge.learningAttempts ??= {};
    const priorDaily = daily[day];
    // A blocked subject is neither held by the daily limit nor counted against it: its brief is owed now.
    const blocked = !!blockingTrigger(pending);
    if (!blocked && (priorDaily || 0) >= 8) return;
    if (pending.attempts >= 5) { acceptRetrospective(store, pending, { catalog: {} }, { summary: 'Learning unavailable after five attempts.', lessons: [] }, randomUUID()); return; }
    if (!blocked) daily[day] = (priorDaily || 0) + 1;
    const releaseDaily = () => {
        const tally = store.state.knowledge?.learningAttempts;
        if (blocked || !tally?.[day]) return;
        if (tally[day] === 1 && priorDaily === undefined) delete tally[day];
        else tally[day]--;
    };
    const companion = routineCompanion(store, pending, subject, claimed);
    const claimId = currentAssignment()?.claim.id;
    // Direct callers can start the review under an existing claim without an assignment context.
    const triggerIds = pending.review?.triggerIds;
    const ownerClaimId = claimId ?? store.activeClaims().find(claim => claim.work.kind === 'retrospective' &&
        (claim.work.id === id || triggerIds?.includes(claim.work.id)))?.id;
    const primary = reserveReview(store, pending, started);
    const partner = companion && reserveReview(store, companion.pending, started, ownerClaimId);
    store.save();
    const prepare = async (entry: PendingRetrospective, forSubject: RetrospectiveSubject) => {
        try {
            const cwd = harperFolder(store, learningDigest(entry.id));
            return { packet: await reviewPacket(store, forSubject, entry, cwd, context), cwd } as const;
        } catch (error) {
            return { error } as const;
        }
    };
    const suspended = () => store.state.paused || store.state.draining || !store.state.knowledge?.enabled;
    if (context && !context.preview && !companion && subject.kind === 'job') {
        const preview = await deliveryPreview(store, pending);
        if (preview) context = { ...context, preview };
    }
    const first = await prepare(pending, subject);
    const other = companion && !('error' in first) && !suspended() ? await prepare(companion.pending, companion.subject) : undefined;
    const active = store.activeClaims();
    const others = new Set(active.filter(claim => claim.work.kind === 'retrospective' && claim.id !== ownerClaimId).map(claim => claim.work.id));
    const busy = busySubjects(store);
    const ready = (entry?: PendingRetrospective) => entry && !busy.has(reviewSubject(entry).id) &&
        !reviewClaimed(entry, others) && !reviewWait(store.state.knowledge!, entry, others, store, ownerClaimId);
    const currentPrimary = primary.current();
    const canDispatch = !suspended() &&
        (!ownerClaimId || active.some(claim => claim.id === ownerClaimId && claim.status === 'running')) && ready(currentPrimary);
    if (!canDispatch || !currentPrimary || 'error' in first) {
        partner?.release();
        releaseDaily();
        if (canDispatch && 'error' in first) primary.fail(first.error);
        else primary.release();
        store.save();
        return;
    }
    const packet = first.packet;
    let pair: { reservation: NonNullable<typeof partner>; packet: RetrospectivePacket } | undefined;
    if (partner && other) {
        const currentPartner = partner.current();
        if (currentPartner && ready(currentPartner) && stillRoutinePair(store, currentPrimary, currentPartner)) {
            if ('error' in other) partner.fail(other.error);
            else {
                const combined = JSON.stringify([packet, other.packet]);
                if (combined.length <= PACKET_LIMIT && Buffer.byteLength(combined) <= 65536) pair = { reservation: partner, packet: other.packet };
            }
        }
        if (!pair) {
            partner.release();
            store.save();
        }
    }
    let dispatched = false;
    try {
        const prompt = retrospectivePrompt(packet, store.project.repo, pair?.packet);
        const opts: KnowledgeRunOptions = {
            readOnly: true, effortKind: 'administrative', stage: 'retrospective', requestId: id, ticket: subject.key,
            ...(pair || subject.kind === 'maintenance' ? { sessionInventoryScope: 'project' as const } : {}),
            cwd: first.cwd, enqueuedAt: currentPrimary.createdAt, timeout: RETROSPECTIVE_TIMEOUT,
        };
        const attemptId = claimId || randomUUID();
        if (!pair) {
            dispatched = true;
            const preview = context?.preview;
            const save = preview && prepareSuggestion(store, packet, preview);
            const schema = save ? previewResult : RetrospectiveResultSchema;
            const request = save && preview ? suggestionInstruction(preview.source.evidenceId) + (preview.offer?.instruction || '') + prompt : prompt;
            const result = schema.parse(await run(request, schema, opts));
            acceptRetrospective(store, currentPrimary, packet, result, attemptId, propose && (lessons => propose(store, id, lessons)),
                save && (() => save('brainSuggestion' in result ? result.brainSuggestion : null)));
            return;
        }
        const schema = pairedResultSchema(packet, pair.packet);
        dispatched = true;
        const { reviews } = schema.parse(await run(prompt, schema, opts));
        const members = [{ reservation: primary, packet }, pair];
        // Validate both inputs before filing anything. A failed transaction replaces the store snapshot,
        // so reacquire each member when its turn arrives.
        for (const { reservation, packet: facts } of members) {
            const entry = reservation.current();
            if (!entry || entry.id !== facts.trigger.id || entry.packetDigest !== learningDigest(facts) ||
                !entry.review || reviewWait(store.state.knowledge!, entry, others, store, ownerClaimId))
                throw new Error('Paired retrospective evidence changed');
        }
        // Each report and its share use the same acceptance boundary as a single review.
        // A later filing failure cannot roll back an earlier source's report.
        for (const { reservation, packet: facts } of members) {
            try {
                const entry = reservation.current();
                if (!entry || entry.packetDigest !== learningDigest(facts)) throw new Error('Paired retrospective evidence changed');
                const result = reviews.find(row => row.id === entry.id)!.result;
                acceptRetrospective(store, entry, facts, result, attemptId,
                    propose && (lessons => propose(store, entry.id, lessons)));
                if (!store.state.knowledge!.consumed.includes(entry.id)) throw new Error('Paired review was not accepted');
            } catch (error) {
                reservation.fail(error);
            }
        }
    } catch (error) {
        if (!dispatched) releaseDaily();
        primary.fail(error);
        pair?.reservation.fail(error);
        if (!dispatched) store.save();
    }
}
