import { actionContext } from './outbox-evidence';
import type { Store } from '../../store/store';
import { requestedTools } from './read-plan';
import type { Entry } from './journal';
import type { EvidenceLog, Note } from './saved-evidence';
import type { sourceFacts } from './sources';

/** Give the investigator whole source records. Oversized fields get one private,
 * recoverable reference each. Source identity and revision precede optional details. */
export function caseContext(store: Store, entry: Entry, facts: ReturnType<typeof sourceFacts>, log: EvidenceLog, includeInbox = false) {
    const { job, run, ticket, candidateCommit, guidance, hold, recoveries, diagnosis, nudge, handoff, reply, history } = facts;
    const { receipts, ...answer } = reply || {};
    const fields = log.sanitize({
        repository: store.project.repository, work: entry.work, owner: entry.owner, release: entry.release,
        outbox: includeInbox ? actionContext(store, entry.work.id, entry.actionBinding) : undefined,
        evidence: entry.evidence, hold, revision: job?.head || candidateCommit, merge: job?.mergeCommit,
        job: job && { key: job.key, stage: job.stage, pr: job.pr, branch: job.branch, stop: job.stop },
        maintenance: run && { stage: run.stage, checkpoint: entry.checkpointId },
        ticket: ticket && { run: entry.ticketRunId, stage: ticket.stage, parked: ticket.parked, candidateCommit },
        ...history, replyReceipts: receipts, guidance, pendingAdvice: entry.pendingAdvice, handoff: handoff?.status,
        reply: reply && answer, nudge: nudge?.status, diagnosis, recoveries, signals: entry.signals,
        previous: entry.finding, next: entry.next, intervention: entry.intervention,
        priorRequest: entry.intervention && store.state.coordination?.requests?.filter(r => r.id === entry.intervention?.receipt)
            .map(({ status, detail }) => ({ status, detail })),
        rows: entry.rows, detail: job?.detail || run?.error,
        failedCheckDiagnosis: job?.failedCheckDiagnosis, steps: job?.steps?.slice(-2) || run?.steps?.slice(-1),
    });
    const context: Note = {};
    // Reserve space for all remaining field references before admitting a field in full.
    let remaining = 12000 - Object.keys(fields).length * 128;
    for (const [key, value] of Object.entries(fields)) {
        const size = Buffer.byteLength(JSON.stringify({ [key]: value }));
        const projected = size <= Math.min(remaining, 2600) ? value : { saved: log.save({ kind: 'source', key, value }) };
        context[key] = projected;
        remaining += 128 - Buffer.byteLength(JSON.stringify({ [key]: projected }));
    }
    return JSON.stringify(context);
}

/** Keep each request together with its results. A missing result is never evidence
 * that a command did not run, including after a process died between the two writes. */
export function turnHistory(log: EvidenceLog) {
    const turns: { request: Note; results: Note[] }[] = [];
    const current = new Map<unknown, typeof turns[number]>();
    for (const note of log.notes) {
        if (note.name) continue;
        const request = note.legacy ? turns.at(-1) : current.get(note.id);
        if (note.tool && request && (!note.legacy || request.request.legacy)) {
            request.results.push(note);
            continue;
        }
        const turn = { request: note, results: [] };
        turns.push(turn);
        if (note.kind === 'request') current.set(note.id, turn);
    }
    const unresolved = turns.flatMap(({ request, results }) => {
        const unknown = requestedTools(request).filter(tool => !results.some(r => r.tool === tool));
        return unknown.length ? [{ request, unknown }] : [];
    });
    const missing = unresolved.map(({ request, unknown }) => ({ id: request.id, unknown }));
    const missingRequests = unresolved.flatMap(({ request }) => {
        const saved = log.requestReference(request);
        return saved ? [{ id: request.id, saved }] : [];
    });
    const query = turns.at(-1)?.results.find(r => r.page)?.page;
    const pages = typeof query === 'string' ? [JSON.stringify({ page: log.read(query) })] : [];
    const bounded = (key: string, value: unknown[]) => Buffer.byteLength(JSON.stringify(value)) < 2400 ? value :
        { count: value.length, saved: log.save({ kind: 'source', key, value }) };
    const summary = { snapshots: log.snapshots, missing: bounded('missing', missing),
        missingRequests: missingRequests.length ? bounded('missingRequests', missingRequests) : undefined,
        priorMissing: log.priorMissing.length ? bounded('priorMissing', log.priorMissing) : undefined,
        largeResults: log.resultDirectory() };
    const selected: string[] = [];
    let remaining = 24000 - Buffer.byteLength(JSON.stringify(summary)) - Buffer.byteLength(pages.join('')) - 64;
    for (const turn of turns.reverse()) {
        const line = JSON.stringify(turn);
        const size = Buffer.byteLength(line) + 1;
        if (size > remaining) break;
        selected.push(line);
        remaining -= size;
    }
    return [JSON.stringify({ ...summary, omittedTurns: turns.length - selected.length }),
        ...selected.reverse(), ...pages].join('\n');
}
