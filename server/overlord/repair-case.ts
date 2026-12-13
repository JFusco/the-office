import { createHash } from 'node:crypto';
import type { Incident, RepairSubject, SubjectFix } from '../../src/contracts/incidents';
import { canonical } from '../incidents/canonical-json';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { REPAIR_SUBJECTS, SubjectFixSchema } from '../incidents/record-event';
import { REPAIR_WAIT_MS } from '../incidents/repair/repair-wait';
import { dispatchable, RESUME_ROUTES, routeFault } from '../incidents/repair/resume-routes';
import { repairSubject } from '../incidents/subject-digest';

export const digest = (value: unknown) => createHash('sha256').update(canonical(value)).digest('hex');
const sorted = (items: RepairSubject[]) => [...items].sort((a, b) => a.subject < b.subject ? -1 : a.subject > b.subject ? 1 : 0);

/** Claim identity is stable across polls. The ledger still checks the revision for each new decision. */
export function repairCase(incident: Incident) {
    const subjects = sorted(incident.subjects.filter(s => s.status === 'open').map(repairSubject));
    const key = digest([OFFICE_REPOSITORY, incident.id, incident.fingerprint, subjects]);
    return { key, subjects };
}

export function currentCase(incident: Incident, key: string, issue: number | null, now: Date) {
    const current = repairCase(incident), repair = incident.repair;
    if (key !== current.key || !Number.isFinite(now.getTime()) || incident.expected !== null ||
        incident.cause.author !== 'harness' || !incident.cause.kind || incident.cause.kind === 'unclassified' ||
        incident.subjects.some(s => s.status === 'open' && (s.expected !== null || s.unsettledEffect || s.carried)) ||
        !current.subjects.length || current.subjects.length > REPAIR_SUBJECTS ||
        new Set(current.subjects.map(s => s.subject)).size !== current.subjects.length) return false;
    if (!repair) return (incident.state === 'observed' || incident.state === 'triaged') && incident.research.eligible;
    const age = now.getTime() - Date.parse(repair.startedAt);
    return incident.state === 'fixing' && age >= 0 && age < REPAIR_WAIT_MS &&
        repair.issue.repository === OFFICE_REPOSITORY && repair.issue.number === issue &&
        repair.event === startEvent(incident, repair.issue.number).eventId &&
        canonical(sorted(repair.subjects)) === canonical(current.subjects);
}

export function startEvent(incident: Incident, issue: number) {
    return { kind: 'repair-started' as const, issue, expectedRevision: incident.revision,
        eventId: 'start-' + digest([repairCase(incident).key, issue]) };
}

/** The command handler independently reads GitHub and enforces revision and replay semantics. */
export function bindEvent(incident: Incident, merge: string, input: SubjectFix[]) {
    const repair = incident.repair;
    if (!repair || !/^[a-f0-9]{40}$/.test(merge)) return null;
    const bindings = validatedBindings(incident, repair.subjects, input);
    if (!bindings) return null;
    return { kind: 'fix-bound' as const, reference: merge, bindings, expectedRevision: incident.revision,
        eventId: 'bind-' + digest([repair.event, incident.revision, merge, bindings]) };
}

/** Check the planned subject routes before opening an issue and again against the recorded start. */
export function validatedBindings(incident: Incident, subjects: RepairSubject[], input: SubjectFix[]) {
    if (input.length !== subjects.length) return null;
    const byKey = new Map(incident.subjects.filter(s => s.status === 'open').map(s => [repairSubject(s).subject, s]));
    const remaining = new Map(subjects.map(s => [s.subject, s.digest]));
    const bindings: SubjectFix[] = [];
    for (const raw of input) {
        const binding = SubjectFixSchema.safeParse(raw).data;
        if (!binding || binding.disposition === 'undeclared-boundary') return null;
        const { subject, digest: saved } = binding, record = byKey.get(subject);
        if (!record || remaining.get(subject) !== saved || repairSubject(record).digest !== saved) return null;
        if (binding.disposition === 'route') {
            const { route, boundary } = binding;
            const known = RESUME_ROUTES[route.action];
            if (routeFault(route, { subject, stage: record.stage, provider: incident.cause.provider }) ||
                !dispatchable(known, route.payload) ||
                ('stage' in boundary && boundary.stage !== record.stage) ||
                (known.subject === 'checkpoint' && boundary.kind !== 'record-settled') ||
                (known.subject === 'intake' && boundary.kind === 'stage-result-passed')) return null;
        }
        remaining.delete(subject);
        bindings.push(binding);
    }
    if (remaining.size || byKey.size !== bindings.length) return null;
    return bindings.sort((a, b) => a.subject < b.subject ? -1 : 1);
}
