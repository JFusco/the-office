import { isDeepStrictEqual as same } from 'node:util';
import type { Incident, IncidentEvent, ResumeOutcome } from '../../../src/contracts/incidents';
import { displayBinding, displayIncident, DISPLAY_PROBE, displaySpec, knownDisplay, type DisplayReading } from '../display-check';
import { confirmsDisplay, expectedComparison } from '../display-release';
import { eventId } from '../event-id';
import type { IncidentChange } from '../incident-ledger';
import { OFFICE_REPOSITORY } from '../office-repository';
import { planSync } from '../plan-sync';
import { repairSubject } from '../subject-digest';
import { admittedId, resumeIdentity } from './resume-binding';
import { projectVerdict } from './verify-incident';

/** Bind the projection back to the immutable events that opened this episode and recorded its fix. */
export function originalDisplay(incident: Incident, events: readonly IncidentEvent[], probe?: string) {
    const { repair, id } = incident, fix = incident.fixes?.at(-1), mark = fix?.deployed, s = incident.subjects[0];
    if (!repair || repair.issue.repository !== OFFICE_REPOSITORY || !fix?.onMain || !mark ||
        !/^[0-9a-f]{64}$/.test(mark.release.manifestDigest ?? '') ||
        !displayIncident(incident, undefined, probe) || fix.commit === s.head ||
        events[0]?.kind !== 'incident-observed' || events[0].body.fingerprint !== incident.fingerprint ||
        !same(events[0].body.cause, incident.cause)) return false;
    const bound = repairSubject(s);
    if (!same(repair.subjects, [bound]) || !same(fix.bindings, [displayBinding(bound)]) ||
        events.some(e => e.incident !== id) || new Set(events.map(e => e.id)).size !== events.length) return false;
    const start = events.findIndex(e => e.id === repair.event), bind = events.findIndex(e => e.id === fix.event);
    const deployed = events.findIndex(e => e.id === mark.event);
    if (start < 0 || bind <= start || deployed <= bind) return false;
    if (mark.release.commit !== fix.commit) {
        const comparison = expectedComparison(s.id);
        const { commit, hash, operation, activatedAt, manifestDigest } = mark.release;
        const request = events[bind].body.request as { reference?: string };
        if (!comparison || !manifestDigest || !/^(?!0{40})[a-f0-9]{40}$/.test(fix.commit) ||
            commit === s.head || !knownDisplay({ result: 'passed', selector: comparison.selector, probe: s.id,
                release: { status: 'verified', commit, hash, operation, activatedAt, manifestDigest } }) ||
            !same(events[deployed].body.independent, { ancestor: fix.commit, descendant: commit, comparison }) ||
            events[deployed].at !== mark.at || mark.event !== eventId(id, 'fix-deployed', fix.event, ...(fix.withdrawn ? [fix.withdrawn.event] : [])) ||
            events[bind].at !== fix.boundAt || request?.reference !== fix.commit ||
            !(Date.parse(fix.boundAt) <= Date.parse(activatedAt) && Date.parse(activatedAt) <= Date.parse(mark.at))) return false;
    } else if ('independent' in events[deployed].body) return false;
    if (events.slice(deployed + 1).some(e =>
        (e.kind === 'fix-deployed' || e.kind === 'fix-withdrawn') && e.body.fix === fix.event ||
        e.kind === 'fix-withdrawn' && (e.body.deployed as { event?: unknown } | undefined)?.event === mark.event)) return false;
    const opened = events.filter(e => e.kind === 'subject-observed' || e.kind === 'episode-observed').at(-1);
    return !!opened && events.indexOf(opened) < start && opened.body.subject === bound.subject && opened.body.stage === s.stage &&
        opened.body.episode === s.episode && opened.body.head === s.head && opened.body.episodes === s.episodeCount &&
        events[start].kind === 'repair-started' && same(events[start].body.subjects, [bound]) && same(events[start].body.issue, repair.issue) &&
        events[bind].kind === 'fix-bound' && same((events[bind].body.request as { bindings?: unknown })?.bindings, fix.bindings) &&
        same(events[bind].body.fix, { commit: fix.commit, onMain: true, pullRequest: fix.pullRequest }) &&
        events[deployed].kind === 'fix-deployed' && events[deployed].body.fix === fix.event &&
        events[deployed].body.commit === fix.commit && same(events[deployed].body.release, mark.release);
}

function receipts(incident: Incident, passed: boolean, at: string) {
    const fix = incident.fixes!.at(-1)!, mark = fix.deployed!;
    const { probe, subject, before, after, expected, observed } = displaySpec(incident.subjects[0].id)!;
    const resume = resumeIdentity(incident.id, subject, fix.event);
    const proof = { resume, fix: fix.event, commit: fix.commit, subject, digest: fix.bindings[0].digest,
        release: mark.release, deployment: mark.event, probe };
    const admitted: IncidentEvent = { incident: incident.id, at, id: admittedId(incident.id, resume), kind: 'resume-admitted',
        body: { ...proof, action: 'recheck-display', payload: { key: probe } } };
    const outcome = passed ? 'advanced' : 'recurred';
    // The original pilot's saved verdict is compared byte for byte on every read.
    const detail = probe === DISPLAY_PROBE
        ? (passed ? 'The deployed selector now puts history last.' : 'The deployed selector still lists history before the unknown cause.')
        : `The deployed display check ${probe} ${passed ? 'passed' : 'failed again'}.`;
    const result: IncidentEvent = { incident: incident.id, at, id: eventId(incident.id, 'resume-outcome', resume, outcome), kind: 'resume-outcome',
        body: { ...proof, outcome, detail, replaces: null, selector: passed ? after : before,
            observed: passed ? expected : observed,
            ...mark.release.commit !== fix.commit && { comparison: expectedComparison(probe) } } };
    const record: ResumeOutcome = { subject, outcome, detail, event: result.id, at };
    return { admitted, result, record };
}

/** One ledger transaction covers the check, verdict and clearance, so a rollback on the very next
 * observation opens a new episode even when it rolls back to the exact original source. */
export function displayRecheck(incident: Incident, events: readonly IncidentEvent[], reading: DisplayReading, now: Date): IncidentChange | null {
    const fix = incident.fixes?.at(-1), mark = fix?.deployed;
    if (incident.state !== 'deployed' || !fix || !mark || fix.outcomes?.length || !knownDisplay(reading) ||
        !originalDisplay(incident, events, reading.probe ?? DISPLAY_PROBE)) return null;
    const { commit, hash, operation, activatedAt, manifestDigest } = reading.release;
    if (!same(mark.release, { commit, hash, operation, activatedAt, manifestDigest })) return null;
    if (commit !== fix.commit && (!confirmsDisplay(reading, incident.subjects[0].id, reading.release) ||
        !(now.getTime() >= Date.parse(mark.at)))) return null;
    const passed = reading.result === 'passed';
    const at = now.toISOString(), { admitted, result, record } = receipts(incident, passed, at);
    if (events.some(e => e.id === admitted.id || e.id === result.id)) return null;
    const { event, next } = projectVerdict(incident, { state: passed ? 'verified' : 'recurred',
        subjects: [record.subject], detail: record.detail }, at);
    const closed = passed ? planSync([incident], new Map(), now) : null;
    const projection = closed ? { ...closed.incidents[0], state: next.state, verified: next.verified } : next;
    projection.fixes = [...incident.fixes!.slice(0, -1), { ...fix, outcomes: [record] }];
    return { events: [admitted, result, event, ...(closed?.events ?? [])], incidents: [projection] };
}

/** A saved 'verified' label alone cannot close the observer’s private claim. */
export function verifiedDisplayOutcome(incident: Incident, events: readonly IncidentEvent[]): boolean {
    try {
        const fix = incident.fixes?.at(-1), s = incident.subjects[0], verified = incident.verified;
        if (incident.state !== 'verified' || !verified || !fix?.deployed || verified.fix !== fix.event ||
            s.status !== 'cleared' || s.clearedAt !== verified.at || incident.subjects.length !== 1) return false;
        const prior: Incident = { ...incident, state: 'deployed', revision: incident.revision - 1,
            subjects: [{ ...s, status: 'open', clearedAt: null }] };
        if (!originalDisplay(prior, events) || fix.commit !== fix.deployed.release.commit &&
            !(Date.parse(verified.at) >= Date.parse(fix.deployed.at))) return false;
        const { admitted, result, record } = receipts(incident, true, verified.at);
        const { event } = projectVerdict(prior, { state: 'verified', subjects: [record.subject], detail: record.detail }, verified.at);
        const index = events.findIndex(e => e.id === admitted.id), cleared = events[index + 3];
        return index > events.findIndex(e => e.id === fix.deployed!.event) && verified.event === event.id &&
            same(fix.outcomes, [record]) && same(events.slice(index, index + 3), [admitted, result, event]) &&
            cleared?.kind === 'subject-cleared' && cleared.at === verified.at && cleared.body.subject === record.subject &&
            cleared.body.episode === s.episode && events.length === index + 5 && events[index + 4].kind === 'research-withdrawn';
    } catch { return false; }
}
