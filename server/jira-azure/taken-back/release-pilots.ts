import { isDeepStrictEqual } from 'node:util';
import { MISSING_INTAKE } from '../reconcile-mailbox';
import { ownWork } from './own-work';
import { RELEASE_RECEIPT } from './released';
import { recordTrigger } from '../../knowledge/record-trigger';
import type { Store } from '../../store/store';
import type { Ticket } from '../../../src/shared';

/** A pilot that may be released, as it stood before Jira was asked about it. */
export interface ReleasablePilot { key: string; before: Ticket }

/**
 * The pilots that have produced nothing of their own (`own-work.ts`), as they stand now. Taken before the
 * assignment read, so a ticket that changes while Jira is read no longer matches its snapshot.
 */
export function stoppedPilots(store: Store): ReleasablePilot[] {
    if (store.state.paused || store.state.draining) return [];
    return store.state.tickets.filter(ticket => !ownWork(store, ticket)).map(ticket => ({ key: ticket.key, before: structuredClone(ticket) }));
}

/** Those of them a complete assignment read no longer lists. Each still needs Jira's own word that its ticket is resolved or no longer the Office's. */
export function unlistedPilots(pilots: readonly ReleasablePilot[], assigned: readonly { key: string }[]): ReleasablePilot[] {
    const listed = new Set(assigned.map(issue => issue.key));
    return pilots.filter(pilot => !listed.has(pilot.key));
}

/**
 * Releases each of those pilots that Jira confirmed gone: the ticket returns to the retired-mailbox state a
 * ticket that left intake already has, so it is nobody's stop and a later assignment starts a fresh pilot.
 * A ticket that changed while Jira was read is left for the next poll. The release is recorded as a verified
 * read on the ticket's progress updates; the runs, events and time of the released pilot stay in history.
 * Nothing is sent to Jira or Azure. Returns the keys it released.
 */
export function releaseTakenBackPilots(store: Store, pilots: readonly ReleasablePilot[], gone: ReadonlySet<string>): string[] {
    const released: string[] = [];
    for (const { key, before } of pilots) {
        if (!gone.has(key)) continue;
        store.transaction(() => {
            const ticket = store.state.tickets.find(ticket => ticket.key === key);
            if (store.state.paused || store.state.draining || !ticket || !isDeepStrictEqual(ticket, before) || ownWork(store, ticket)) return;
            const at = store.clock.now().toISOString(), { runId, stage } = ticket;
            const summary = `Jira reports ${key} resolved or no longer assigned to the Office. The pilot had produced nothing of its own and was released at ${stage}.`;
            (ticket.progressUpdates ??= []).push({ stage: 'mailbox', target: ticket.status, at, result: { outcome: 'passed', summary, blocker: '', commit: '', evidence: [], findings: [],
                receipts: [{ id: RELEASE_RECEIPT + runId, action: 'jira-read-only', target: key, verified: true, uncertain: false, detail: 'Harness read of the tickets that left the Office' }],
                previewUrl: '', worktree: '', branch: '', prId: 0, qaRunDir: '', paidRuns: 0 } });
            // The receipt ends this pilot only. Preserve its identity before a later assignment can reuse the key.
            recordTrigger(store, { id: RELEASE_RECEIPT + runId, jobId: runId, key, subject: 'ticket', trigger: 'retired', at,
                event: { stage, head: ticket.commit, steps: Object.keys(ticket.results).length, reason: summary } });
            Object.assign(ticket, { pilot: false, stage: 'mailbox', activity: 'idle', blocker: MISSING_INTAKE, runId: '', results: {} });
            delete ticket.stop; delete ticket.triageAssignee;
            // Jira confirmed the departure, so the triage episode of this pilot's own start is over; a later assignment is a new one.
            const start = store.state.deliveryQueue?.find(request => request.key === key && request.pilotRunId === runId), episodes = store.state.coordination?.jiraTriageEpisodes;
            if (start && episodes?.[key]?.requestId === start.id) delete episodes[key];
            store.emit('jira-pilot-released', `${key}: ${summary} Its runs and time stay in history; assigning it back starts a fresh pilot.`, 'pm', key);
            released.push(key);
        });
    }
    return released;
}
