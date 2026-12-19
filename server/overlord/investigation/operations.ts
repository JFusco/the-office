import { competingPlanWork } from '../../incidents/action-planning';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { deliveryEffectsSettled } from '../../delivery/recovery/delivery-effects-settled';
import { assessDeliveryEligibility } from '../../delivery/harness/delivery-authority';
import { holdReason } from '../../office/project-holds';
import { enqueueRequest } from '../../scheduling/requests';
import type { Store } from '../../store/store';
import { jobMayRun } from '../../triage/work-authority';
import { lastControl } from '../cases/pause';
import { digest } from '../repair-case';
import { admit } from '../supervision/admit';
import type { DescriptionSuggestion } from '../supervision/description';
import type { Choice } from '../supervision/inbox';
import { reassessment } from '../supervision/reassessment';
import { eligibleWriter } from '../supervision/writer';
import { isInvestigationClaim } from './claim';
import type { Entry } from './journal';
import { lessonRecheck, requestLessonRecheck } from './lesson-recheck';
import { readback, relatedPR } from './readback';
import { type Lead, sourceFacts } from './sources';

type Action = 'check-lesson-coverage' | 'refresh' | 'observe-dependencies' | 'reassess' | 'reconcile' | 'reconcile-preparation' | 'reconcile-validation';
export type IndependentOperation = Omit<Choice, 'action'> & { action: Action; reason: string; head?: string; lessons?: ReturnType<typeof lessonRecheck> };

/** List independently usable tools. An observation doesn't spend the opportunity to act on its evidence. */
export function independentOperations(store: Store, lead: Lead, last?: Entry, claim?: string): IndependentOperation[] {
    const { project, state } = store, coordination = state.coordination, control = lastControl(store, lead.id);
    if (!coordination?.enabled || state.paused || state.draining || control?.paused || lead.awaitingProof ||
        lead.work.projectId !== project.id || last && (last.id !== lead.id || last.state === 'working')) return [];
    const claims = store.activeClaims().filter(c => isInvestigationClaim(c, project.id));
    if (claim ? claims.length !== 1 || claims[0].id !== claim || claims[0].status !== 'running' : claims.length) return [];
    const reserved = claim && store.db.prepare('SELECT body FROM investigation_log WHERE thread=? ORDER BY sequence DESC LIMIT 1').get(lead.id);
    const active: Entry | undefined = reserved ? JSON.parse(String(reserved.body)) : undefined;
    if (claim && (active?.claim !== claim || active.state !== 'working' || active.evidence !== lead.evidence)) return [];
    const { job, verified, hold } = sourceFacts(store, lead.work, lead);
    const requests = coordination.requests ?? [], pending = requests.filter(r => ['queued','working'].includes(r.status));
    if (verified || hold || pending.some(r => r.key === lead.key)) return [];
    const now = store.clock.now();
    const lessons = lessonRecheck(store, lead);
    if (job) {
        const pr = relatedPR(job);
        if (project.provider !== 'github' || lead.owner !== 'clear' || lead.key !== job.key || !['blocked', 'interrupted'].includes(job.status) ||
            !jobMayRun(coordination, job) || competingPlanWork(store, job) || pr && holdReason(project, 'GH-' + pr) ||
            coordination.jobs?.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
            repairFreeze(state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now)) ||
            assessDeliveryEligibility(store, job).conflicts.length || !deliveryEffectsSettled(store, job.id)) return [];
    } else if (!lessons && (lead.work.kind !== 'provider' || lead.work.id !== project.provider || lead.key)) return [];

    // Carried receipts retain their first admission time. A newly observed provider outage
    // may repeat the same evidence and episode, but must still permit a fresh observation.
    const since = active?.providerStop?.at ?? last?.providerStop?.at;
    const used = new Set(store.db.prepare(`SELECT json_extract(body,'$.intervention.action') AS action,
        MIN(json_extract(body,'$.at')) AS admitted FROM investigation_log
        WHERE thread=? AND json_extract(body,'$.intervention.episode')=?
        GROUP BY action, json_extract(body,'$.intervention.receipt')`)
        .all(lead.id, lead.episode).filter(row => !since || String(row.admitted) >= since).map(row => String(row.action)));
    const scope = digest([project.id, project.repository, project.target, lead.id, lead.episode, lead.evidence,
        control?.sequence, job, last?.at]);
    const result: IndependentOperation[] = [];
    function add(action: Action, reason: string, fields: Pick<IndependentOperation, 'worker'|'assessment'|'head'|'lessons'> = {}, proof?: unknown) {
        if (!used.has(action)) result.push({ store, lead, last, action, reason, ...fields, revision: digest([scope, action, fields, proof]) });
    }
    if (lessons) {
        add('check-lesson-coverage', 'Ask Harper to recheck expired or inconclusive coverage. This cannot file or decline a proposal.', { lessons });
        return result;
    }
    if (job?.status !== 'interrupted' && !pending.some(r => r.action === 'refresh')) add('refresh', 'Read the current project provider state without changing it.');
    if (!job) return result;
    if (job.status === 'blocked') {
        if (job.prerequisites?.length && !pending.some(r => r.action === 'observe-dependencies'))
            add('observe-dependencies', 'Read prerequisite state and retain the existing delivery requirements.');

        const assessment = reassessment(store, job);
        if (assessment) add('reassess', 'Review and correct the PR description using current checks, then require fresh review.', { assessment });
        const worker = eligibleWriter(store, job);
        if (worker) add('reconcile', 'Verify the original completed writer and candidate before continuing.', { worker });
    }
    const saved = readback(store, job);
    if (saved && saved.head && !requests.some(r => r.key === job.key && r.action === saved.action && r.head === saved.head))
        add(saved.action, saved.action === 'reconcile-validation' ? 'Have independent QA verify the saved validation and original checks.'
            : 'Verify the original publication and preparation evidence without publishing again.', { head: saved.head }, saved.evidence);
    return result;
}

/** Caller re-reads external ownership and the case inside its claim transaction. Rebuild all local bindings here. */
export function admitIndependent(operation: IndependentOperation, entry: Entry, description?: DescriptionSuggestion | null): string {
    const { store, lead, last } = operation;
    if (entry.id !== lead.id || entry.evidence !== lead.evidence || entry.episode !== lead.episode ||
        entry.work.projectId !== store.project.id || entry.work.id !== lead.work.id || entry.work.kind !== lead.work.kind ||
        entry.key !== lead.key || !entry.claim || description && operation.action !== 'reassess')
        throw Error('Independent operation does not match the case');
    const current = independentOperations(store, lead, last, entry.claim).find(o =>
        o.action === operation.action && o.revision === operation.revision);
    if (!current) throw Error('Independent operation or evidence changed');
    const { action, head } = current;
    if (action === 'check-lesson-coverage') {
        if (!current.lessons) throw Error('Original lesson review required');
        requestLessonRecheck(store, current.lessons);
        return 'lesson-coverage:' + current.revision;
    }
    if (action === 'observe-dependencies') return enqueueRequest(store, action).id;
    if (action === 'reconcile-preparation' || action === 'reconcile-validation') {
        if (!head) throw Error('Original read-back target required');
        return enqueueRequest(store, action, lead.key, head).id;
    }
    return admit({ ...current, action }, entry, action, description);
}
