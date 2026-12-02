import type { HumanAction, TicketJob } from '../../../../src/shared';
import type { WorkflowCacheDisposition } from '../../../../src/contracts/workflow-cache-disposition';
import { holdReason } from '../../../office/project-holds';
import { currentOutbox } from '../../../conversations/current-outbox';
import { slackRequestSettled } from '../../../conversations/slack/supersession-proof';
import { ticketUnresolved } from '../../../time/publishable';
import { freezeReads } from '../../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../../incidents/repair/repair-freeze';
import { hasUnsettledStatusEffect, type CacheStore } from './inventory';

export function outstandingObligation(store: CacheStore, job: TicketJob, board?: WorkflowCacheDisposition['delivery']) {
    const { state, project } = store, co = state.coordination;
    if (!co || state.paused || state.draining || holdReason(project, job.key) || holdReason(project, 'GH-' + job.pr))
        return 'The project or ticket is held';
    const now = store.clock.now();
    if (repairFreeze(state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now))) return 'An active repair covers this job';
    if (co.jobs?.some(j => j !== job && !['completed', 'cancelled'].includes(j.status) &&
        (j.key === job.key || j.pr === job.pr || job.branch && j.branch === job.branch || job.worktree && j.worktree === job.worktree)))
        return 'Another delivery owns this issue, PR or checkout';
    if (board && (co.jobs?.some(j => j.boardUpdates?.some(u => u.status !== 'verified' &&
        u.project === board.project && u.item === board.item && u.field === board.field)) || hasUnsettledStatusEffect(store, board)))
        return 'The issue card has an unsettled Status write';
    if (co.requests?.some(r => r.key === job.key && ['working','queued'].includes(r.status)) ||
        co.listener.reviews.some(r => r.key === job.key && ['working','queued'].includes(r.status)) ||
        (state.workLog || []).some(w => (w.requestId === job.id || w.ticket === job.key) && (!w.endedAt || ['running','stopping'].includes(w.status))) ||
        state.it?.investigations?.some(i => i.status !== 'resolved' && (i.source.requestId === job.id || i.source.ticket === job.key)))
        return 'Another worker, request or investigation owns this ticket';
    const identities = new Set([job.id, job.key, 'ticket:' + job.key, ...(co.requests || []).filter(r => r.key === job.key).map(r => r.id),
        ...co.listener.reviews.filter(r => r.key === job.key).map(r => r.id)]);
    if (store.activeClaims().some(({ work }) => identities.has(work.id) ||
        work.projectId === project.id && work.kind === 'issue' && work.id === job.key.slice(3))) return 'A related claim is active';
    if (co.time && ticketUnresolved(co.time, job.key)) return 'Ticket hours need reconciliation';
    const costs = co.time?.cost?.entries;
    if (costs?.some(e => e.key === job.key && e.needsDecision === 'outside-edit')) return 'The ticket cost awaits an outside-edit decision';
    if (costs?.some(e => e.key === job.key && (e.status === 'posting' || e.status === 'uncertain'))) return 'Ticket cost needs reconciliation';
    if (co.notices?.entries.some(n => n.key === job.key && n.prUrl === job.prUrl && n.mergeCommit === job.mergeCommit &&
        !['sent','cancelled'].includes(n.status) && !slackRequestSettled(state,n.id))) return 'The merge notice still needs its owner';
    const separateAlert = (a: HumanAction) => a.ticket === job.key && a.id !== 'ticket-job:' + job.id && a.status === 'open';
    if (state.outbox.some(separateAlert) || currentOutbox(store, state, undefined, { suppressCacheFollowup: false }).some(separateAlert))
        return 'A separate ticket alert remains open';
}
