import { subjectKey, type Incident, type IncidentEvent, type ResumeAssessment } from '../../../src/contracts/incidents';
import { repairSubject } from '../subject-digest';
import { admittedId } from './resume-arrivals';
import { resumeIdentity } from './resume-binding';
import { subjectParts } from './resume-routes';

/** A new repair may still carry a prior fix in history. Never credit that fix to the new repair.
 * The digest is all older bindings retained. Never copy a subsequent stop's details onto one. */
export function recoveryBreakdown(incident: Incident, resumes: ResumeAssessment | null, events: readonly IncidentEvent[]) {
    const fix = incident.state === 'fixing' ? undefined : incident.fixes?.at(-1);
    const subjects = new Map(incident.subjects.map(record => [subjectKey(record), record]));
    const bindings = new Map(fix?.bindings.map(binding => [binding.subject, binding]));
    const original = new Map((fix?.bindings ?? incident.repair?.subjects ?? []).map(bound => [bound.subject, bound.digest]));
    const admissions = new Set(events.filter(event => event.kind === 'resume-admitted' && event.incident === incident.id).map(event => event.id));
    const recurrence = fix && events.find(event => event.incident === incident.id && event.kind === 'incident-recurred' && event.body.fix === fix.event);
    const recurredSubjects = new Set<string>(Array.isArray(recurrence?.body.subjects)
        ? recurrence.body.subjects.filter(subject => typeof subject === 'string' && !!subjectParts(subject)?.id) : []);
    const rows = [...new Set([...original.keys(), ...subjects.keys(), ...recurredSubjects])].map(subject => {
        const record = subjects.get(subject), binding = bindings.get(subject), digest = original.get(subject);
        const parts = subjectParts(subject), kind = record?.kind ?? parts?.kind;
        const latest = record && { digest: repairSubject(record).digest, stage: record.stage, episode: record.episode,
            head: record.head, stop: record.stop, status: record.status };
        const same = !!digest && latest?.digest === digest;
        const changed = !!digest && !!latest && !same;
        const recurred = recurredSubjects.has(subject);
        const standing = resumes?.subjects.find(row => row.subject === subject);
        const outcome = fix?.outcomes?.find(row => row.subject === subject);
        const admitted = !!fix && admissions.has(admittedId(incident.id, resumeIdentity(incident.id, subject, fix.event)));
        const boundary = binding?.disposition === 'route' ? binding.boundary : null;
        const advanced = !!(admitted && fix?.deployed && boundary && outcome?.outcome === 'advanced');
        const open = record?.status === 'open';
        const nextAction = open && record.unsettledEffect ? 'Read back the unresolved write'
            : open && (changed || recurred) ? 'Assess the current stop separately'
            : open && record.expected ? 'Wait for ' + record.expected
            : standing?.standing === 'due' ? standing.action
            : standing?.standing === 'admitted' && !outcome
                ? (boundary ? 'Observe the declared recovery boundary' : 'No recovery boundary was declared')
            : open ? standing?.reason ?? 'Inspect the current stop' : null;
        const actor = outcome?.outcome === 'moved-by-hand' ? (kind === 'checkpoint' ? 'unknown' : 'operator')
            : admitted ? 'harness' : 'unknown';
        return {
            project: record?.projectId ?? parts?.project, subject, cause: incident.cause.kind,
            original: digest ? { digest, details: same ? latest : null } : null,
            latest: latest ?? null, changed, recurred: recurred || outcome?.outcome === 'recurred',
            standing: standing ?? null, nextAction,
            actor,
            evidence: record?.evidence ?? null, lastWorker: record?.lastWorker ?? null,
            boundary, outcome: outcome ?? null, advanced,
            recovered: advanced && same && !recurred && !record?.unsettledEffect,
        };
    });
    return { fix: fix?.event ?? null, subjects: rows, automaticRecoveries: rows.filter(row => row.recovered).length };
}
