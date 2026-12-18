import { actionFields } from '../investigation/outbox-evidence';
import { lastControl } from '../cases/pause';
import { homedir } from 'node:os';
import { employeeDecision } from '../../../src/contracts/initiative';
import { reassessment } from './reassessment';
import { eligibleWriter } from './writer';
import { currentOutbox } from '../../conversations/current-outbox';
import { optionalTeam } from '../../initiative/records';
import { harperSuggestion } from '../../initiative/harper';
import { competingPlanWork, planningOwner } from '../../incidents/action-planning';
import { redactEvidence } from '../../incidents/redact-evidence';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { holdReason } from '../../office/project-holds';
import { openHandoff } from '../../knowledge/handoff-admission';
import { isInvestigationClaim } from '../investigation/claim';
import type { Offices } from '../../scheduling/offices';
import type { Store } from '../../store/store';
import { digest } from '../repair-case';
import { latest, type Entry } from '../investigation/journal';
import { projectLeads } from '../investigation/wake';
import { sourceFacts, type Lead } from '../investigation/sources';

export const short = (s = '') => redactEvidence(s.replaceAll(homedir(), '<home>')).slice(0, 480);
export type Choice = { store: Store; lead: Lead; last: Entry | undefined; revision: string; action: 'brief' | 'reconcile' | 'reassess' | 'refresh'; assessment?: ReturnType<typeof reassessment>; worker?: ReturnType<typeof eligibleWriter> };

/** Match a decision to the same underlying work, never to a similarly named ticket in another project. */
export function available(store: Store, lead: Lead, last?: Entry, claim?: string): Choice | undefined {
    const control = lastControl(store, lead.id);
    if (control?.paused || lead.awaitingProof) return;
    const { job, ticket, verified, hold, follow } = sourceFacts(store, lead.work, lead);
    const now = store.clock.now(), prior = last?.intervention;
    if ((job || ticket) && repairFreeze(store.state, { kind: 'delivery', id: lead.work.id }, now, freezeReads(store, now))) return;
    const claims = store.activeClaims();
    if (claims.some(c => c.id !== claim && isInvestigationClaim(c, store.project.id))) return;
    if (hold || verified || store.state.paused || store.state.draining || lead.owner !== 'clear' && lead.work.kind !== 'provider' ||
        last?.state === 'working' || prior?.episode === lead.episode &&
        (prior.action !== 'wait' && prior.action !== 'brief' || !prior.evidence || prior.evidence === lead.evidence) ||
        job && (competingPlanWork(store, job) || job.status !== 'blocked' || job.pr && holdReason(store.project, 'GH-' + job.pr))) return;
    const pending = store.state.coordination?.requests?.filter(q => q.key === lead.key) ?? [];
    if (pending.some(q => ['working','queued'].includes(q.status))) return;
    if (lead.work.kind === 'provider') {
        // Only a provider read. Never convert an outbox decision into approval.
        if (lead.work.id !== store.project.provider || !store.state.coordination?.enabled || lead.key ||
            store.state.coordination.requests?.some(r => r.action === 'refresh' && ['queued','working'].includes(r.status))) return;
        const revision = digest([store.project.id, lead.id, lead.evidence, 'refresh', last?.at, control?.sequence]);
        return { store, lead, last, revision, action: 'refresh' };
    }
    const assessment = job && reassessment(store, job);
    if (assessment) {
        const revision = digest([store.project.id, lead.id, lead.evidence, 'reassess', assessment.revision, last?.at, last?.state, control?.sequence]);
        return { store, lead, last, revision, action: 'reassess', assessment };
    }
    const original = job && eligibleWriter(store, job);
    if (!original && (prior?.episode === lead.episode && prior.action === 'brief' || last?.pendingAdvice || !store.state.knowledge?.enabled || !follow ||
        openHandoff(follow, { projectId: store.project.id, messages: store.state.messages, claims, workLog: store.state.workLog || [] }) ||
        !['job','ticket','maintenance'].includes(follow.source.kind) || !['unresolved','needs-input'].includes(follow.disposition))) return;
    const action = original ? 'reconcile' : 'brief';
    const revision = digest([store.project.id, lead.id, lead.evidence, action, original, job?.steps?.slice(-4), last?.at, last?.state, control?.sequence]);
    return { store, lead, last, revision, action, worker: original };
}

export function projectInbox(store: Store, leads: Lead[], choices: Choice[], enabled = true) {
    const history = latest(store), project = store.project.id;
    const blocked = leads.map(lead => {
        const last = history.find(e => e.id === lead.id);
        const offered = enabled ? available(store, lead, last) : undefined;
        // A correction needs the working session with its source archive and tools.
        const option = offered?.assessment?.context ? undefined : offered;
        if (option) choices.push(option);
        const { job, guidance } = sourceFacts(store, lead.work, lead);
        return { id: lead.id, key: lead.key, kind: lead.work.kind, owner: lead.owner,
            stages: lead.rows.map(row => row.stage), reason: short(job?.detail || lead.signals[0] || guidance.action),
            evidence: option && job && {
                pr: job.pr, head: job.head, steps: (job.steps ?? []).slice(-4).map(({ stage, result }) => ({
                    stage, outcome: result.outcome, commit: short(result.commit), summary: short(result.summary),
                    checks: (result.evidence ?? []).filter(e => e.kind === 'checks').slice(0, 3).map(e => short(e.summary)),
                    open: (result.findings ?? []).filter(f => f.status === 'open').slice(0, 4).map(f => ({
                        advisory: f.advisory === true, summary: short(f.summary), observed: short(f.actual), expected: short(f.expected),
                    })),
                })),
            },
            previous: option ? short(last?.finding) : undefined, next: option ? short(last?.next) : undefined,
            option: option && { revision: option.revision, action: option.action,
                reason: option.action === 'refresh' ? 'Request a fresh, read-only provider observation' : option.assessment ? 'Request Office verification of a stale description and fresh independent review' :
                    option.worker?.refusedConflictSha256 ? 'Recheck an earlier PR target refusal once using current conflict evidence' :
                    option.worker ? job?.stage === 'implement' ? 'Completed implementation awaiting proof and independent review' :
                    'Completed conflict update awaiting proof and current target checks' : 'Unresolved follow-up for Harper' } };
    }).sort((a,b) => a.id.localeCompare(b.id));
    const coordination = store.state.coordination;
    const pm = (coordination?.jobs ?? []).filter(j => ['blocked','interrupted'].includes(j.status))
        .map(j => ({ id: digest([project, j.id]), key: j.key, stage: j.stage, status: j.status, reason: short(j.detail) }));
    const assignments = [...new Map((coordination?.listener.reviews ?? []).map(r => [r.key, r])).values()]
        .filter(r => ['blocked','interrupted','held'].includes(r.status))
        .map(r => ({ id: digest([project, r.id]), key: r.key, status: r.status, reason: short(r.detail) }));
    const outbox = currentOutbox(store).filter(a => a.status === 'open').map(a => ({
        id: digest([project, a.id]), ...actionFields(a),
    }));
    const employee = (optionalTeam(store)?.inquiries ?? []).filter(q => employeeDecision(q) && (q.error || !harperSuggestion(store,q)?.exact))
        .map(q => ({ id: digest([project, q.id]), owner: q.owner, question: short(q.question), error: short(q.error) }));
    const following = history.filter(e => e.state === 'progressing' || e.state === 'unconfirmed' || e.intervention && e.state !== 'verified')
        .map(e => ({ id: e.id, key: e.key, state: e.state, next: short(e.next), receipt: e.intervention?.receipt }));
    return { project, paused: store.state.paused, draining: store.state.draining, pm, assignments, blocked, outbox, employee, following };
}

/** Only the packet crosses the local API. Worker handles and mutable objects stay with the Office. */
export function supervisionInbox(offices: Offices) {
    const owner = planningOwner(offices.stores(), offices.sessions), choices: Choice[] = [];
    const enabled = offices.resumes.read().enabled;
    const projects = [...offices.entries].map(([project, item]) =>
        projectInbox(item.store, projectLeads(offices, item, key => owner(project, key), true), choices, enabled))
        .sort((a,b) => a.project.localeCompare(b.project));
    return { packet: { version: 1, projects }, choices };
}
