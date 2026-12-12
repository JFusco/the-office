import { sameSubject } from './review-queue';
import type { PendingRetrospective, RetrospectiveRecord } from '../../src/contracts/knowledge';
import { PACKET_LIMIT, type RetrospectivePacket } from './retrospective-facts';
/** Accepted evidence is copied at its owner boundary; model paths are never followed. */
export function appendLearningFacts(packet: RetrospectivePacket, pending: PendingRetrospective, history: RetrospectiveRecord[] = []): RetrospectivePacket {
    const next = structuredClone(packet), retained = new Set<string>();
    const overBudget = () => {
        const text = JSON.stringify(next);
        return text.length > PACKET_LIMIT || Buffer.byteLength(text) > 65536;
    };
    // Saved steps and filenames do not establish owner acceptance. Keep only harness
    // identity references from the legacy packet; accepted content comes from events below.
    const identities = new Set([`${next.job.kind}:${next.job.id}`, `pr:${next.job.id}:${next.job.pr}`]);
    for (const ref of Object.keys(next.catalog)) if (!identities.has(ref)) delete next.catalog[ref];
    next.omitted.uncataloguedSteps = next.steps.length;
    next.steps = [];
    if (next.maintenance) {
        next.omitted.uncataloguedArtifacts = next.maintenance.artifacts.length;
        next.omitted.uncataloguedLedgers = next.maintenance.steps.length;
        delete next.maintenance;
    }
    if (pending.review?.terminal) {
        // Earlier conclusions provide context only. They cannot become accepted evidence or generate work.
        const subject = pending.source || { kind: pending.subject || 'job', id: pending.jobId };
        const reports = history.filter(report => sameSubject(report, subject));
        if (reports.length) next.priorReviews = reports.slice(-4).map(report => ({
            id: report.id, summary: report.summary.slice(0, 300), references: report.eventIds?.length || 0,
        }));
        if (reports.length > 4) next.omitted.priorReviews = reports.length - 4;
    }
    next.omitted.learningEvents = pending.omittedEvents || 0;
    let excerpts = 0;
    const recent = (pending.opportunities || []).slice(-20).reverse();
    recent.sort((a, b) => Number(!!b.reviewKey) - Number(!!a.reviewKey));
    for (const event of recent) {
        for (const evidence of event.evidence) {
            if (excerpts >= 8) { next.omitted.learningEvidence = (next.omitted.learningEvidence || 0) + 1; continue; }
            next.catalog[evidence.ref] = { ...evidence, detail: `${event.stage} · ${event.disposition} · ${event.at} · sha256 ${event.digest}\n${evidence.detail}`.slice(0, 1500) };
            retained.add(evidence.ref); excerpts++;
        }
    }
    // Triggering accepted evidence outranks ancillary histories. Every lost citation is removed.
    for (const section of ['conversation', 'notes', 'timing', 'decisions', 'ciRepairs', 'activeLessons', 'steps'] as const) {
        while (overBudget() && next[section].length) {
            const removed = next[section].shift() as { ref?: string; findings?: { ref: string }[] };
            if (removed.ref) delete next.catalog[removed.ref];
            for (const finding of removed.findings || []) delete next.catalog[finding.ref];
            next.omitted[section] = (next.omitted[section] || 0) + 1;
        }
    }
    const ancillary = Object.keys(next.catalog).filter(ref => !retained.has(ref));
    for (const ref of [...ancillary, ...[...retained].reverse()]) {
        if (!overBudget()) break;
        delete next.catalog[ref]; next.omitted.learningEvidence = (next.omitted.learningEvidence || 0) + 1;
    }
    if (overBudget()) throw new Error('Learning packet exceeds its evidence budget');
    return next;
}
