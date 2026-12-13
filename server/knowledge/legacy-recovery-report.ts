import { lstatSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { KnowledgeState, LearningOpportunity, RetrospectiveEvent, RetrospectiveRecord } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { learningDigest } from './digest';
import type { RetrospectivePacket } from './retrospective-facts';

export interface DirectReview {
    id: string;
    trigger: 'retired' | 'blocked';
    key: string;
    at: string;
    event: RetrospectiveEvent;
    detail: string;
    pr: number;
    approach: unknown;
}

type ReviewEntry = Pick<RetrospectiveRecord, 'id' | 'jobId' | 'subject' | 'source' | 'trigger' | 'review' | 'eventIds'>;

/** A later decision has only its own material keys and accepted observation references. */
export function separateDecision(knowledge: KnowledgeState, entry: ReviewEntry, at: string | undefined,
    report: RetrospectiveRecord, observation: LearningOpportunity): entry is ReviewEntry & Required<Pick<ReviewEntry, 'review' | 'eventIds'>> {
    const { review, eventIds } = entry, { kind, id } = observation.subject;
    return entry.trigger === 'learning' && entry.jobId === id && entry.subject === kind &&
        isDeepStrictEqual(entry.source, observation.subject) && Date.parse(at ?? '') > Date.parse(report.at) &&
        !!review && !review.terminal && Array.isArray(review.triggerIds) && review.triggerIds.length === 0 &&
        Array.isArray(review.keys) && Array.isArray(eventIds) && eventIds.length > 0 && review.keys.length === eventIds.length &&
        new Set(review.keys).size === eventIds.length && new Set(eventIds).size === eventIds.length &&
        entry.id === 'learning:' + learningDigest([observation.subject, eventIds[0]]) && !knowledge.reviewAliases?.[entry.id]?.length &&
        review.keys.every(key => typeof key === 'string' && key && !knowledge.reviewAliases?.[key]?.length) &&
        eventIds.every(ref => typeof ref === 'string' && ref && ref !== observation.id && ref !== report.id && knowledge.learningConsumed?.includes(ref));
}

/** The packet corroborates the trigger and the owner's current facts. An unbound file alone proves nothing. */
function matchingPacket(store: Store, direct: DirectReview, observation: LearningOpportunity) {
    const root = resolve(store.dataRoot, 'retrospectives'), folder = resolve(root, learningDigest(direct.id));
    const path = resolve(folder, 'facts.json');
    try {
        if (!lstatSync(root).isDirectory() || !lstatSync(folder).isDirectory()) return false;
        const file = lstatSync(path);
        if (!file.isFile() || file.size > 65536) return false;
        const packet = JSON.parse(readFileSync(path, 'utf8')) as RetrospectivePacket;
        const { trigger, job, catalog } = packet, { kind, id } = observation.subject;
        const ref = kind + ':' + id;
        return trigger.id === direct.id && trigger.kind === direct.trigger && isDeepStrictEqual(trigger.event, direct.event) &&
            job.kind === kind && job.id === id && job.key === direct.key && job.stage === direct.event.stage &&
            job.status === (kind === 'job' ? 'cancelled' : 'blocked') && job.head === direct.event.head &&
            Number.isSafeInteger(direct.pr) && job.pr === direct.pr &&
            direct.detail.length <= 1500 && job.detail === direct.detail && isDeepStrictEqual(job.approach, direct.approach) &&
            Array.isArray(packet.decisions) && packet.decisions.length === 0 &&
            (packet.omitted.decisions === undefined || packet.omitted.decisions === 0) &&
            catalog[ref]?.kind === kind && catalog[ref].ref === ref && packet.omitted.learningEvents === 0;
    } catch { return false; }
}

/** Baseline ids, fallback summaries and a worker that had already started cannot establish coverage. */
export function legacyRecoveryReport(store: Store, direct: DirectReview, observation: LearningOpportunity) {
    const knowledge = store.state.knowledge!, { kind, id } = observation.subject;
    const reports = knowledge.retrospectives.filter(row => row?.id === direct.id);
    const [report] = reports;
    if (reports.length !== 1 || !knowledge.consumed.includes(direct.id) || report.review || report.source || report.eventIds?.length ||
        report.jobId !== id || report.subject !== kind || report.trigger !== direct.trigger || report.key !== direct.key ||
        report.eventAt !== direct.at || !report.attemptId || typeof report.summary !== 'string' || !report.summary.trim() ||
        !Array.isArray(report.lessonIds)) return;
    if (kind === 'job') {
        const events = knowledge.deliveryEvents?.filter(event => event?.id === direct.id) ?? [], [event] = events;
        if (events.length !== 1 || event.subject !== kind || event.jobId !== id || event.key !== direct.key ||
            event.trigger !== direct.trigger || event.eventAt !== direct.at || !isDeepStrictEqual(event.source, observation.subject) ||
            !('event' in event) || !isDeepStrictEqual(event.event, direct.event)) return;
    }
    const workers = store.state.workLog?.filter(work => work?.claimId === report.attemptId) ?? [];
    const [worker] = workers;
    if (workers.length !== 1 || worker.requestId !== direct.id || worker.role !== 'knowledge' ||
        worker.stage !== 'retrospective' || worker.status !== 'completed' || worker.failure) return;
    const started = Date.parse(worker.startedAt), ended = Date.parse(worker.endedAt), accepted = Date.parse(report.at);
    const observed = Date.parse(observation.at), now = store.clock.now().getTime();
    if (!(observed < started && started <= ended && ended <= accepted && accepted <= now)) return;
    for (const row of knowledge.retrospectives) {
        if (!row || row === report || row.subject !== kind || row.jobId !== id || Date.parse(row.at) < observed) continue;
        if (!separateDecision(knowledge, row, row.eventAt, report, observation) ||
            !(Date.parse(row.eventAt ?? '') <= Date.parse(row.at) && Date.parse(row.at) <= now) ||
            !knowledge.consumed.includes(row.id) || !row.review.keys.every(key => knowledge.reviewedEvents?.includes(key))) return;
    }
    if (matchingPacket(store, direct, observation)) return report;
}
