import type { LearningOpportunity, LearningSubject, PendingRetrospective } from '../../src/contracts/knowledge';
import type { Store } from '../store/store';
import { learningDigest } from './digest';
import { maintenanceStopKey } from './maintenance-handoff-key';

export interface Material {
    kind: 'progress' | 'change' | 'stop' | 'completed' | 'retired';
    facts: unknown;
    advance?: boolean;
    parkFacts?: [trigger: 'parked', stage: string, head: unknown, window: null];
}

const record = (value: unknown): Record<string, unknown> =>
    value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};

export function harperSource(store: Store, subject: LearningSubject, key: string) {
    return !!(store.state.coordination?.jobs?.some(job => job.id === subject.id && job.improvementId)
        || store.state.tickets.some(ticket => ticket.runId === subject.id && ticket.improvementId)
        || store.state.knowledge?.improvements?.some(item => item.providerId && [key, key.replace(/^GH-/, '')].includes(item.providerId)));
}

export function legacyReviews(kind: LearningSubject['kind']) {
    return (process.env.OFFICE_LEGACY_REVIEWS || '').split(',').map(item => item.trim()).includes(kind);
}

/** Read structured decisions and results at acceptance. Observation ids, retry timestamps and narrative text are not causes. */
export function acceptedMaterial(store: Store, event: LearningOpportunity, result?: unknown): Material {
    const { subject, stage } = event, row = record(result), proof = record(row.proof);
    const disposition = row.disposition ?? row.kind;
    const findings = (Array.isArray(row.findings) ? row.findings : []).map(item => {
        const finding = record(item);
        return [finding.id, finding.status, finding.code, finding.path];
    }).sort();
    const owner = record(row.approach), resolution = record(row.resolution), fix = record(row.officeFix);
    const decisions = [row.cause, row.code, row.owner, row.decision, row.discovery, row.verified, row.status, row.ready,
        resolution.kind, resolution.findingIds, owner.plan, owner.review, owner.validation, proof.replacement,
        proof.phase, proof.status, proof.resolved, proof.completed, proof.effects, proof.digest,
        fix.status, fix.owner, fix.evidenceRefs, row.assessmentHold, row.sourceId];
    if (row.verified && typeof row.check === 'string' && row.check) decisions.push(row.check);
    const facts = [stage, row.outcome, disposition, row.commit, findings, decisions];
    if (subject.kind === 'maintenance' && event.phaseBoundary && row.outcome === 'passed')
        return { kind: 'completed', facts: null };
    if (stage === 'recovery') {
        const job = subject.kind === 'job' && store.state.coordination?.jobs?.find(item => item.id === subject.id);
        const ticket = subject.kind === 'ticket' && store.state.tickets.find(item => item.runId === subject.id);
        if (job && (job.status === 'completed' || job.status === 'cancelled'))
            return { kind: job.status === 'completed' ? 'completed' : 'retired', facts: null };
        if (ticket && ticket.pilot && ticket.stage === 'complete') return { kind: 'completed', facts: null };
        if (disposition === 'unresolved' || disposition === 'needs-input') {
            if (ticket && ticket.parked) return { kind: 'stop', facts: ['parked', ticket.parked.stage, ticket.commit, null] };
            if (job && job.parked) return { kind: 'stop', facts: ['parked', job.parked.stage, job.head, null] };
            return { kind: 'stop', facts };
        }
        return { kind: 'change', facts, advance: disposition === 'confirmed' };
    }
    if (row.outcome === 'blocked' || row.blocker) {
        if (subject.kind === 'job' || subject.kind === 'ticket') {
            const head = subject.kind === 'job' ? store.state.coordination?.jobs?.find(job => job.id === subject.id)?.head
                : store.state.tickets.find(ticket => ticket.runId === subject.id)?.commit;
            const parkFacts: Material['parkFacts'] = ['parked', stage, row.commit || head || '', null];
            const detailed = findings.length > 0 || decisions.some(value => value != null && value !== '' && (!Array.isArray(value) || value.length > 0));
            return detailed ? { kind: 'stop', facts, parkFacts } : { kind: 'stop', facts: parkFacts };
        }
        return { kind: 'stop', facts };
    }
    // These producers own discrete accepted decisions and discoveries. No delivery terminal sweep follows them.
    if (subject.kind === 'feature') {
        const feature = store.state.features?.find(item => item.id === subject.id);
        const questions = (Array.isArray(row.questions) ? row.questions : []).map(value => {
            const question = record(value);
            return [question.id, question.recommendedOptionId];
        });
        return { kind: 'change', facts: [facts, feature?.revision, feature?.phase, row.scope, questions, result === undefined ? event.digest : undefined] };
    }
    if (subject.kind === 'orchestration' || subject.kind === 'message' || subject.kind === 'investigation' || subject.kind === 'recovery')
        return { kind: 'change', facts };
    if (stage === 'closeout' || stage === 'brain-maintenance') return { kind: 'completed', facts: null };
    const changed = row.outcome === 'reroute' || row.outcome === 'failed' || !!row.decision || !!row.discovery ||
        !!row.verified || !!row.cause || !!resolution.kind || findings.length > 0;
    return { kind: changed ? 'change' : 'progress', facts, advance: row.outcome === 'passed' };
}

export function directMaterial(entry: Pick<PendingRetrospective, 'event' | 'trigger'>, window?: unknown): Material {
    if (entry.trigger === 'completed' || entry.trigger === 'retired') return { kind: entry.trigger, facts: null };
    return { kind: 'stop', facts: [entry.trigger, entry.event.stage, entry.event.head, window] };
}

/** Called only by the accepting owner. A readback cannot open a new episode by incrementing a step count. */
export function reviewIdentity(store: Store, subject: LearningSubject, material: Material): string | undefined {
    const knowledge = store.state.knowledge!, scope = learningDigest([store.project.id, subject.kind, subject.id]);
    const { kind } = material;
    if (kind === 'completed' || kind === 'retired') return learningDigest([scope, kind]);
    const episodes = knowledge.reviewEpisodes ??= {};
    const episode = episodes[scope] ??= { number: 0, stopped: false };
    if (material.advance) {
        const current = learningDigest(material.facts);
        if (episode.stopped && current !== episode.progress) { episode.number++; episode.stopped = false; }
        episode.progress = current;
    }
    if (kind === 'progress') return;
    if (kind === 'stop') {
        episode.stopped = true;
        const run = subject.kind === 'maintenance' && store.state.maintenance?.runs.find(item => item.id === subject.id);
        if (run && ['blocked', 'interrupted'].includes(run.status))
            return learningDigest([scope, episode.number, maintenanceStopKey(run)]);
    }
    return learningDigest([scope, episode.number, kind, material.facts]);
}
