import type { TicketProgress } from '../contracts/ticket-progress';
import type { OfficeSnapshot } from '../shared';

type QueueRowIdentity = { id: string; project: string; key: string };

/** A local Jira/Azure ticket whose own stop is its intake card's cause: ticket-progress.ts reads it with jiraProgress. */
export function localJiraStop(snapshot: Pick<OfficeSnapshot, 'project' | 'tickets'>, row: QueueRowIdentity) {
    const project = snapshot.project;
    if (!project || project.provider === 'github' || !row.id.startsWith('intake:') || row.project !== project.id) return undefined;
    const ticket = snapshot.tickets.find(t => t.key === row.key);
    return ticket?.blocker && (ticket.activity === 'blocked' || ticket.activity === 'disconnected' && ticket.stage !== 'mailbox') ? ticket : undefined;
}

/**
 * The cause a Jira/Azure PM queue row announces and tracks where it now stands in place of Next: a ticket stop or a
 * request error (jira-progress.ts, queue-progress.ts). Empty for every other row, and for a row with a recorded Next,
 * so their announcements and change signatures stay as they were.
 */
export function announcedJiraCause(snapshot: Pick<OfficeSnapshot, 'project' | 'tickets'>, row: QueueRowIdentity, progress: TicketProgress) {
    return !progress.next && (row.id.startsWith('jira:') || !!localJiraStop(snapshot, row)) ? progress.cause || '' : '';
}

/** A row's change signature: the shared transition key, plus an announced Jira/Azure cause so a new diagnostic counts as a change. */
export function queueRowSignature(transition: string, cause: string) {
    return cause ? JSON.stringify([transition, cause]) : transition;
}

/** The live announcement for a changed row: its place, phase and owner, an announced Jira/Azure cause, then Next. */
export function queueRowAnnouncement(row: { projectName: string; key: string }, progress: TicketProgress, cause: string) {
    return [row.projectName, row.key, progress.phase, progress.owner, cause, progress.next].filter(Boolean).join(' · ');
}
