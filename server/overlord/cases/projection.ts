import type { OverlordCase } from '../../../src/contracts/overlord-cases';
import type { Store } from '../../store/store';
import { isInvestigationClaim } from '../investigation/claim';
import type { Entry } from '../investigation/journal';
import { caseRevision, lastControl } from './pause';
import { history } from './history';
import { caseLearning } from './learning';
import { publicIdentifier, publicText, validateReplay } from './replay';

function subject(store: Store, entry: Entry) {
    const { kind, id } = entry.work;
    if (kind === 'delivery' && id.startsWith('ticket:')) {
        const ticket = store.state.tickets.find(t => 'ticket:' + t.key === id && t.runId && t.runId === entry.ticketRunId);
        return ticket ? { kind: 'ticket', workId: ticket.key, outboxIds: [id + ':' + ticket.stage] } :
            { kind, workId: id, outboxIds: [] };
    }
    const linked: Record<string, string[]> = {
        delivery: ['ticket-job:' + id, 'merge-approval:' + id],
        intake: ['assignment:' + id], provider: [id], outbox: [id],
        conversation: ['message:' + id, 'question:' + id], checkpoint: ['checkpoint:' + id],
        maintenance: ['maintenance:' + id, 'maintenance-blocker:' + id, ...(entry.checkpointId ? ['checkpoint:' + entry.checkpointId] : [])],
    };
    return { kind, workId: publicIdentifier(id), outboxIds: (linked[kind] ?? []).map(publicIdentifier) };
}

function status(entry: Entry, paused: boolean, claimed: boolean): OverlordCase['state'] {
    if (entry.state === 'verified') return 'verified';
    if (paused) return 'paused';
    if (claimed) return 'active';
    if (entry.state === 'progressing') return entry.intervention && entry.intervention.action !== 'wait' ? 'active' : 'waiting';
    if (entry.takeover?.episode === entry.episode && entry.takeover?.owner === 'operator') return 'needs-you';
    return 'waiting';
}

/** Each row joins its own project store and original investigation thread, never a ticket number alone. */
export function projectCases(store: Store): OverlordCase[] {
    const claims = store.activeClaims().filter(c => c.status === 'running' && isInvestigationClaim(c, store.project.id));
    const rows = store.db.prepare(`SELECT thread,sequence,body FROM investigation_log WHERE sequence IN
        (SELECT MAX(sequence) FROM investigation_log GROUP BY thread) ORDER BY sequence DESC`).all();
    const open = new Set(store.state.outbox?.filter(a => a.status === 'open').map(a => a.id));
    return rows.flatMap(row => {
        const entry: Entry = JSON.parse(String(row.body));
        if (entry.work.projectId !== store.project.id || entry.id !== row.thread) throw Error('Unbound Overlord case');
        const { id, key, rows } = entry;
        const linked = subject(store, entry);
        const control = lastControl(store, id);
        const job = entry.work.kind === 'delivery' ? store.state.coordination?.jobs?.find(j => j.id === entry.work.id) : undefined;
        const dueOutbox = entry.state === 'unconfirmed' && entry.actionBinding && entry.nextAt;
        // Legacy research can outlive the original signal. Keep its history in health, without
        // treating every missing signal as current work or crediting it as a successful recovery.
        if (entry.state !== 'verified' && entry.state !== 'working' && entry.state !== 'progressing' &&
            !control?.paused && !dueOutbox && (entry.state === 'unconfirmed' || !entry.intervention && !entry.takeover) &&
            !linked.outboxIds.some(id => open.has(id)) &&
            !['blocked', 'interrupted'].includes(job?.status ?? '') && job?.candidateCleanup?.status !== 'pending') return [];
        const claimed = entry.state === 'working' && (entry.owner === 'clear' || !entry.key && !!entry.actionBinding) && claims.some(c => c.id === entry.claim);
        const state = status(entry, !!control?.paused, claimed);
        const events = history(store, entry);
        const owner = state === 'needs-you' ? 'Joe' : state === 'active' ? 'Overlord' :
            entry.owner === 'owned' ? 'Current session owner' : entry.handoffId && state === 'waiting' ? 'Morgan and Overlord' : 'Overlord';
        const action = state === 'paused' ? 'Takeover paused' : state === 'verified' ? 'Completion verified' :
            claimed ? 'Investigating the original stop' : entry.state === 'working' ? 'Checking interrupted work' :
            entry.state === 'progressing' ? 'Following delivery' :
            entry.takeover?.episode === entry.episode ? entry.takeover.reason : events.at(-1)?.action;
        return validateReplay({
            id, project: store.project.id, projectName: store.project.name, ...linked,
            key: publicText(key), stage: publicText(rows[0]?.stage || entry.work.kind),
            at: events.at(-1)?.at ?? entry.at, nextAt: state === 'paused' ? null : entry.nextAt,
            state, owner, action: publicText(action), finding: publicText(entry.finding),
            next: state === 'paused' ? 'New actions are paused. Work already underway may finish.' : publicText(entry.next),
            revision: caseRevision(id, Number(row.sequence), control), events, ...caseLearning(store, entry),
        });
    });
}
