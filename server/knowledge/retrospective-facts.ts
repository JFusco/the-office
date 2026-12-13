import { retrospectiveLessons } from './retrospective-lessons';
import { checkedProjectKey } from './lesson-for-project';
import type { Lesson, LessonEvidence, PendingRetrospective } from '../../src/shared';
import { blockingTrigger } from './blocking-trigger';
import type { Store } from '../store/store';
import type { RetrospectiveSubject } from './retrospective-subject';
import { maintenanceFacts, type MaintenancePacketSection } from './maintenance-facts';
import type { DemandSection } from './demand-facts';

/** Initial engineering defaults, not measured optima. Mirrors the clipping in leadership/fact-bounds.ts. */
export const PACKET_LIMIT = 24000;
const TEXT = 1500, SHORT = 300, ENTRIES = 20;
const clip = (text: unknown, limit = TEXT) => { const value = typeof text === 'string' ? text : text == null ? '' : String(text); return value.length <= limit ? value : `${value.slice(0, limit)}…`; };

export interface RetrospectivePacket {
    /** Non-citable history for the combined terminal report. */
    priorReviews?: { id: string; summary: string; references: number }[];
    trigger: { id: string; kind: PendingRetrospective['trigger']; event: PendingRetrospective['event'] };
    job: { kind: RetrospectiveSubject['kind']; id: string; key: string; status: string; stage: string; issueUrl: string; pr: number; prUrl: string; head: string; detail: string; approach: unknown; reroutes: number; repairAttempts: number };
    steps: unknown[];
    decisions: unknown[];
    ciRepairs: unknown[];
    timing: unknown[];
    conversation: unknown[];
    notes: unknown[];
    activeLessons: { scope?: 'project' | 'office'; tier?: Lesson['tier']; revision?: number; id: string; when: string; statement: string; check: string; stages: string[] }[];
    /** Active lessons in the Office's other projects, so the same lesson is shared instead of learned twice. */
    elsewhere?: { project: string; id: string; when: string; statement: string }[];
    /** Only for a maintenance run: ledgers, harness error and saved artifacts. Bounded by construction. */
    maintenance?: MaintenancePacketSection;
    /** What the harness supplied to this subject's assignments, what was cited and what was looked up. Budgeted by `withDemand`. */
    demand?: DemandSection;
    /** General Brain notes related to this work, so a lesson never restates one. Never catalog evidence. */
    brain?: { snapshot: string; notes: { path: string; title: string; summary: string }[] };
    omitted: Record<string, number>;
    /** Harness-owned evidence references. The model cites refs; URLs are never model-supplied. */
    catalog: Record<string, LessonEvidence>;
}

/** Bounded, read-only facts about one finished job, Jira run or maintenance run, frozen for the duration of a retrospective. */
export function retrospectiveFacts(store: Store, job: RetrospectiveSubject, pending: Pick<PendingRetrospective, 'id' | 'trigger' | 'blockedBy' | 'event' | 'opportunities'>): RetrospectivePacket {
    const { issueUrl, prUrl } = job, link = prUrl || issueUrl;
    // Keyed history cannot distinguish a released pilot from later assignments to the same ticket.
    const releasedPilot = job.kind === 'ticket' && (pending.trigger === 'retired' ||
        store.state.knowledge?.deliveryEvents?.some(event => event.subject === 'ticket' && event.jobId === job.id && event.trigger === 'retired'));
    const catalog: Record<string, LessonEvidence> = Object.create(null);
    catalog[`${job.kind}:${job.id}`] = { kind: ['job', 'ticket', 'maintenance'].includes(job.kind) ? job.kind as 'job' | 'ticket' | 'maintenance' : 'learning', ref: `${job.kind}:${job.id}`, url: issueUrl, detail: clip(`${job.key} · ${job.status} at ${job.stage}`, SHORT) };
    if (job.pr && prUrl) catalog[`pr:${job.id}:${job.pr}`] = { kind: 'pr', ref: `pr:${job.id}:${job.pr}`, url: prUrl, detail: `PR #${job.pr}` };
    const trigger = Math.min(Math.max(pending.event.steps - 1, 0), Math.max(job.steps.length - 1, 0));
    const window = job.steps.map((step, index) => ({ step, index })).slice(-ENTRIES);
    if (job.steps[trigger] && !window.some(entry => entry.index === trigger)) window.unshift({ step: job.steps[trigger], index: trigger });
    const steps = window.map(({ step, index }) => {
        const ref = `step:${job.id}:${index}`, result = step.result;
        catalog[ref] = { kind: 'step', ref, url: link, detail: clip(`${step.stage} · ${result.outcome}: ${result.summary}`, SHORT) };
        const findings = (result.findings || []).slice(0, ENTRIES).map(finding => {
            const findingRef = `finding:${job.id}:${index}:${finding.id}`;
            catalog[findingRef] = { kind: 'finding', ref: findingRef, url: link, detail: clip(`${finding.id}: ${finding.summary}`, SHORT) };
            return { ref: findingRef, id: finding.id, status: finding.status, summary: clip(finding.summary), expected: clip(finding.expected, SHORT), actual: clip(finding.actual, SHORT), attempts: finding.attempts };
        });
        return { ref, index, stage: step.stage, outcome: result.outcome, summary: clip(result.summary), blocker: clip(result.blocker), commit: result.commit, resolution: result.resolution ? { kind: result.resolution.kind, findingIds: result.resolution.findingIds.slice(0, ENTRIES) } : null, findings, receipts: (result.receipts || []).length, evidence: (result.evidence || []).length };
    });
    const stages = [pending.event.stage, job.stage, ...job.steps.map(step => step.stage), ...(pending.opportunities || []).map(item => item.stage)];
    if (job.kind === 'maintenance') stages.push('follow-up');
    const lessons = retrospectiveLessons(store.state.knowledge, store.project.provider, stages, ENTRIES, checkedProjectKey(store.project));
    const packet: RetrospectivePacket = {
        trigger: { id: pending.id, kind: blockingTrigger(pending) ?? pending.trigger, event: pending.event },
        job: { kind: job.kind, id: job.id, key: job.key, status: job.status, stage: job.stage, issueUrl, pr: job.pr, prUrl, head: job.head, reroutes: job.reroutes, repairAttempts: job.repairCycle?.attempts || 0, detail: clip(job.detail), approach: job.approach ? { ...job.approach, checks: job.approach.checks.slice(0, ENTRIES).map(check => clip(check, SHORT)), reason: clip(job.approach.reason) } : null },
        steps,
        decisions: job.decisions.slice(-10).map(decision => ({ role: decision.role, stage: decision.stage, at: decision.at, plan: decision.approach.plan, review: decision.approach.review, validation: decision.approach.validation, reason: clip(decision.approach.reason, SHORT) })),
        ciRepairs: job.ciRepairs.slice(-5).map(repair => ({ id: repair.id, phase: repair.phase, head: repair.head, kind: repair.plan?.kind || '', summary: clip(repair.plan?.summary, SHORT) })),
        timing: job.timing.slice(-ENTRIES).map(timing => ({ stage: timing.stage, queueMs: timing.queueMs, claimedAt: timing.claimedAt })),
        conversation: releasedPilot ? [] : [
            ...store.state.messages.filter(message => message.ticket === job.key).slice(-ENTRIES).map(message => ({ from: message.from, to: message.to, at: message.createdAt, body: clip(message.body, SHORT) })),
            ...(store.state.outbox || []).filter(item => item.ticket === job.key).slice(-ENTRIES).map(item => ({ outbox: item.title, status: item.status, detail: clip(item.detail, SHORT) })),
        ].slice(-ENTRIES),
        notes: releasedPilot ? [] : store.state.projectNotes.filter(note => note.ticket === job.key).slice(-10).map(note => ({ summary: clip(note.summary, SHORT), detail: clip(note.detail, SHORT) })),
        activeLessons: lessons.activeLessons,
        ...(job.maintenance ? { maintenance: maintenanceFacts(job, catalog) } : {}),
        omitted: lessons.omitted ? { activeLessons: lessons.omitted } : {},
        catalog,
    };
    // Drop the least useful optional history first; the trigger, job identity and triggering step stay.
    // Reserve only populated priority slots. Extra advice should never displace the job's evidence.
    const drop = [['conversation', 0], ['timing', 0], ['notes', 0], ['activeLessons', lessons.reserved],
        ['decisions', 0], ['ciRepairs', 0], ['steps', 1], ['activeLessons', 0]] as const;
    for (const [section, keep] of drop)
        while (JSON.stringify(packet).length > PACKET_LIMIT && packet[section].length > keep) {
            const index = section === 'steps' ? packet.steps.findIndex(step => (step as { index: number }).index !== trigger) : 0;
            if (index < 0) break;
            const [removed] = (packet[section] as unknown[]).splice(index, 1);
            packet.omitted[section] = (packet.omitted[section] || 0) + 1;
            if (section === 'steps') for (const ref of Object.keys(catalog)) if (ref === `step:${job.id}:${(removed as { index: number }).index}` || ref.startsWith(`finding:${job.id}:${(removed as { index: number }).index}:`)) delete catalog[ref];
        }
    // Last resort: a single step with many long findings is trimmed from the end, keeping the bound.
    for (const step of packet.steps as { findings: { ref: string }[] }[])
        while (JSON.stringify(packet).length > PACKET_LIMIT && step.findings.length) {
            delete catalog[step.findings.pop()!.ref];
            packet.omitted.findings = (packet.omitted.findings || 0) + 1;
        }
    return packet;
}
