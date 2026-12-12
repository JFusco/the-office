import { z } from 'zod';
import { repairSubject } from '../incidents/subject-digest';

// Parse only the fields the observer uses. Never put an incident's free text in the checkpoint.
const subject = z.object({
    projectId: z.string().min(1), kind: z.string(), id: z.string().min(1), status: z.enum(['open', 'cleared']),
    episode: z.string(), episodeCount: z.int().positive(), stage: z.string(), head: z.string(),
    stop: z.object({ kind: z.string(), at: z.string() }).nullable(), unsettledEffect: z.boolean(),
    expected: z.string().nullable(), carried: z.unknown().optional(),
});
const incident = z.object({
    id: z.string().regex(/^inc-[a-f0-9]{16}$/), fingerprint: z.string().min(1), revision: z.int().nonnegative(),
    state: z.string(), research: z.object({ eligible: z.boolean() }), subjects: z.array(subject).min(1),
    cause: z.object({ source: z.string(), author: z.enum(['harness', 'model', 'unknown']), kind: z.string() }),
    repair: z.object({ issue: z.object({ number: z.int().positive() }) }).optional(),
});
export const ledger = z.object({ incidents: z.array(incident) });
export type ObservedIncident = z.infer<typeof incident>;
export type Owners = ReadonlyMap<string, string>;

/** Selection means a candidate for diagnosis only. Even an expired wait confers no repair authority. */
export function checkIncidents(input: ObservedIncident[], fresh: ReadonlySet<string>, owners: Owners) {
    if (new Set(input.map(i => i.id)).size !== input.length) throw Error('Duplicate incident');
    const pausedProjects = new Set<string>();
    const incidentBySubject = new Map<string, string | null>();
    const openIncidents = input.map(item => {
        const subjects = item.subjects.filter(s => s.status === 'open');
        if (!subjects.length) throw Error('Missing current subject');
        const repairSubjects = subjects.map(s => {
            if (s.kind === 'project' && s.expected === 'pause') pausedProjects.add(s.projectId);
            const binding = repairSubject(s);
            const previous = incidentBySubject.get(binding.subject);
            if (previous === undefined) incidentBySubject.set(binding.subject, item.id);
            else if (previous !== item.id) incidentBySubject.set(binding.subject, null);
            return binding;
        });
        return { item, subjects, repairSubjects };
    });
    const rows = openIncidents.map(({ item, subjects, repairSubjects }) => {
        const digests = repairSubjects.map(s => s.digest).sort();
        const row = { id: item.id, cause: item.fingerprint, digests };
        const wait = (reason: string, owner: string) => ({ ...row, candidate: false, reason, owner });
        const assigned = owners.get(item.id);
        if (subjects.some(s => s.unsettledEffect)) return wait('read-back required', 'Office');
        if (subjects.some(s => s.expected !== null)) return wait('recorded wait or hold', 'Office');
        if (item.state === 'recurred' || item.state === 'needs-joe') return wait('operator decision', 'Joe');
        if (item.repair) return wait('bound repair', '#' + item.repair.issue.number);
        if (assigned) return wait('existing work', assigned);
        if (subjects.some(s => pausedProjects.has(s.projectId))) return wait('project paused', 'Office');
        if (repairSubjects.some(s => incidentBySubject.get(s.subject) === null)) return wait('ambiguous open subject', 'Office');
        if (!['observed', 'triaged'].includes(item.state) || !item.research.eligible) return wait('ledger ineligible', 'Office');
        if (subjects.some(s => s.carried || !fresh.has(s.projectId))) return wait('ownership unknown', 'Office');
        if (item.cause.author !== 'harness' || item.cause.kind === 'unclassified')
            return wait('cause needs investigation', 'Ellis');
        return { ...row, candidate: true, reason: 'unexplained harness stop', owner: 'Overlord' };
    });
    const ordered = rows.sort((a, b) => Number(b.candidate) - Number(a.candidate) ||
        b.digests.length - a.digests.length || (a.id < b.id ? -1 : 1));
    return { selected: ordered.find(r => r.candidate)?.id ?? null, rows: ordered };
}
