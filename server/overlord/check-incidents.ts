import { z } from 'zod';
import { DISPLAY_PROJECT } from '../incidents/display-check';
import { currentDisplay } from './display-authority';
import { ActionFactSchema, type ActionFact } from '../incidents/action-fact';
import { repairSubject } from '../incidents/subject-digest';
import { incidentAction, subjectAction, type ActionKind } from './incident-action';

// Parse only the fields the observer uses. Never put an incident's free text in the checkpoint.
const subject = z.object({
    projectId: z.string().min(1), kind: z.string(), id: z.string().min(1), status: z.enum(['open', 'cleared']),
    episode: z.string(), episodeCount: z.int().positive(), stage: z.string(), head: z.string(),
    stop: z.object({ kind: z.string(), at: z.string() }).nullable(), unsettledEffect: z.boolean(),
    expected: z.string().nullable(), carried: z.unknown().optional(),
});
const incident = z.object({
    id: z.string().regex(/^inc-[a-f0-9]{16}$/), fingerprint: z.string().regex(/^[a-f0-9]{64}$/), revision: z.int().nonnegative(),
    state: z.string(), research: z.object({ eligible: z.boolean() }), subjects: z.array(subject).min(1),
    expected: z.string().nullable().optional(),
    cause: z.object({ source: z.string(), author: z.enum(['harness', 'model', 'unknown']), kind: z.string() }),
    repair: z.object({ issue: z.object({ number: z.int().positive() }) }).optional(),
    actionFacts: z.array(ActionFactSchema).catch([]).optional(),
});
export const ledger = z.object({ incidents: z.array(incident) });
export type ObservedIncident = z.infer<typeof incident>;
export type Owners = ReadonlyMap<string, string>;
export type RecoveryTarget = { id: string; revision: number; digests: string[] };

/** Selection means a candidate for diagnosis only. Even an expired wait confers no repair authority. */
export function checkIncidents(input: ObservedIncident[], fresh: ReadonlySet<string>, owners: Owners,
    collect?: (target: RecoveryTarget, hours?: string[]) => void, release?: string, displayConflict = fresh.has(DISPLAY_PROJECT)) {
    if (new Set(input.map(i => i.id)).size !== input.length) throw Error('Duplicate incident');
    const pausedProjects = new Set<string>();
    const seen = new Set<string>(), ambiguous = new Set<string>();
    const openIncidents = input.map(item => {
        const subjects = item.subjects.filter(s => s.status === 'open');
        if (!subjects.length) throw Error('Missing current subject');
        const facts = new Map<string, ActionFact | null>();
        for (const fact of item.actionFacts ?? []) facts.set(fact.subject, facts.has(fact.subject) ? null : fact);
        const members = subjects.map(s => {
            if (s.kind === 'project' && s.expected === 'pause') pausedProjects.add(s.projectId);
            const { subject, digest } = repairSubject(s);
            if (seen.has(subject)) ambiguous.add(subject);
            seen.add(subject);
            const supplied = facts.get(subject);
            facts.delete(subject);
            const fact = supplied && supplied.projectId === s.projectId && supplied.revision === item.revision &&
                supplied.digest === digest ? supplied : undefined;
            return { s, subject, digest, fact, conflict: supplied !== undefined && !fact };
        });
        return { item, members, extraFacts: facts.size !== 0 };
    });
    const rows = openIncidents.map(({ item, members, extraFacts }) => {
        const display = item.cause.source === 'display-check' || members.some(({ s }) => s.projectId === DISPLAY_PROJECT);
        const assigned = item.repair ? '#' + item.repair.issue.number : owners.get(item.id);
        // Apply the same precedence to the whole incident and to each subject's own next step.
        const hold = (group: typeof members): ActionKind | undefined => {
            if (group.some(({ s }) => s.unsettledEffect || s.expected === 'uncertain-effect')) return 'readback';
            if (item.expected != null || group.some(({ s }) => s.expected !== null)) return 'held';
            if (item.state === 'recurred' || item.state === 'needs-joe') return 'operator';
            if (item.repair) return 'repair';
            if (assigned) return 'owned';
            if (group.some(({ s }) => pausedProjects.has(s.projectId))) return 'paused';
            if (group.some(({ subject }) => ambiguous.has(subject))) return 'ambiguous';
            if (group.some(({ s }) => s.carried !== undefined) || (display ?
                displayConflict || !currentDisplay(item, release) : group.some(({ s }) => !fresh.has(s.projectId)))) return 'stale';
            if (extraFacts || group.some(row => row.conflict)) return 'conflict';
        };
        const eligible = ['observed', 'triaged'].includes(item.state) && item.research.eligible;
        // A time hold remains ineligible for general repair. A fresh member may be inspected
        // even when another project in the same incident needs a person.
        const hours = new Set(members.filter(({ s, fact, subject }) =>
            eligible && !assigned && !display && !extraFacts && item.cause.source === 'outbox' && item.cause.kind === 'time' &&
            item.expected === 'uncertain-effect' && fact?.basis === 'hours' && s.kind === 'outbox' && s.stage === 'time' &&
            s.id.startsWith('time:') && s.expected === 'uncertain-effect' && s.unsettledEffect && !s.stop &&
            s.carried === undefined && fresh.has(s.projectId) && !pausedProjects.has(s.projectId) && !ambiguous.has(subject)
        ).map(row => row.digest));
        const plans = members.map((member): ActionKind => {
            if (hours.has(member.digest)) return 'inspectHours';
            const wait = hold([member]);
            if (wait) return wait;
            const basis = member.fact?.basis ?? 'unknown';
            if (basis !== 'current') return basis;
            if (!eligible) return 'ineligible';
            if (item.cause.author !== 'harness' || !item.cause.kind || item.cause.kind === 'unclassified') return 'investigate';
            return 'current';
        });
        const kind = hold(members) ?? (new Set(plans).size === 1 ? plans[0] : 'mixed');
        const { owner, reason } = incidentAction(kind, assigned);
        const actions = members.map(({ s, subject, fact, digest }, index) => {
            const plan = plans[index] === 'current' && kind !== 'current' ? 'mixed' : plans[index];
            const next = plan === 'held' && s.expected === 'retry' && fact?.basis === 'recovery' ? 'recovery' : plan;
            return subjectAction(next, s.projectId, digest, ambiguous.has(subject) ? undefined : fact, assigned);
        }).sort((a, b) => a.digest.localeCompare(b.digest) || a.action.localeCompare(b.action));
        const digests = actions.map(row => row.digest);
        // Bind the fresh revision only for this request. A displayed fallback or a held sibling never grants a route.
        if (!display && eligible && ['investigate', 'recovery', 'current', 'planningWorker', 'planningHarness', 'planningRestart'].includes(kind) &&
            members.every(member => member.fact?.basis === kind))
            collect?.({ id: item.id, revision: item.revision, digests });
        if (hours.size) collect?.({ id: item.id, revision: item.revision, digests }, [...hours]);
        return { id: item.id, cause: item.fingerprint, digests,
            candidate: kind === 'current', reason, owner, actions };
    });
    const ordered = rows.sort((a, b) => Number(b.candidate) - Number(a.candidate) ||
        b.digests.length - a.digests.length || (a.id < b.id ? -1 : 1));
    return { selected: ordered.find(r => r.candidate)?.id ?? null, rows: ordered };
}
