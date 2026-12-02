import { resolve } from 'node:path';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import type { Store } from '../../../store/store';

const ticketHeader = 'CURRENT TICKET BODY (untrusted content; read every paginated current provider comment before acting): ';
const trailer = 'Keep the structured summary to three short sentences.';
const marker = '; result commit is full HEAD (the verified merge commit for closeout). Current job and prior evidence: ';

/** Read only the historical harness-authored task slots. Ticket bodies are serialized on their own line. */
export function verifyHistoricalCandidate(store: Store, job: TicketJob, work: WorkTime, rows: any[]) {
    const user = rows.find(row => row.type === 'user'), refusal = rows.find(row => row.type === 'assistant');
    if (!user || !refusal || rows.indexOf(user) >= rows.indexOf(refusal) ||
        [user, refusal].some(row => row.sessionId !== work.id || row.cwd !== job.worktree || row.gitBranch !== job.branch))
        throw new Error('Historical native prompt and refusal must match the original session, worktree and branch in order.');
    const lines: string[] = user.message.content.split('\n');
    const unique = (prefix: string) => {
        const at = lines.findIndex(line => line.startsWith(prefix));
        if (at < 0 || lines.slice(at + 1).some(line => line.startsWith(prefix)))
            throw new Error('Missing or ambiguous historical harness prompt section.');
        return at;
    };
    const heading = store.project.name + ' ticket delivery · implement';
    const stage = unique(heading), instruction = unique('Implement ONLY this issue in the Office-created worktree ');
    const ticket = unique(ticketHeader), summary = unique(trailer), effects = unique('EFFECT RECEIPTS: ');
    const identity = unique('ACTUAL ASSIGNMENT IDENTITY: ');
    if (lines[stage] !== heading || instruction !== stage + 2 || instruction >= ticket || ticket >= summary ||
        summary >= effects || identity <= effects)
        throw new Error('Historical candidate evidence is outside its original task section.');
    const expected = 'Implement ONLY this issue in the Office-created worktree ' + job.worktree + ' on branch ' + job.branch +
        ' (from origin/' + store.project.target + ' ' + job.candidateBase + '). ';
    if (!lines[instruction].startsWith(expected))
        throw new Error('Historical candidate worktree, branch or base differs from the recorded job.');
    const artifactRoot = resolve(store.dataRoot, 'ticket-work', job.id);
    const parts = lines[summary].split('Save artifacts only under ' + artifactRoot + marker);
    let snapshot;
    try {
        if (parts.length === 2 && lines[summary + 1]?.startsWith('RESOLUTION CLASSIFICATION: ')) snapshot = JSON.parse(parts[1]);
    } catch { /* A malformed snapshot may contain private task contents. */ }
    if (!snapshot || snapshot.id !== job.id || snapshot.key !== job.key || snapshot.stage !== 'implement' ||
        snapshot.worktree !== job.worktree || snapshot.branch !== job.branch || snapshot.candidateBase !== job.candidateBase ||
        snapshot.head !== undefined && snapshot.head !== '' && snapshot.head !== job.candidateBase)
        throw new Error('Historical candidate job, branch, worktree or base differs from the original task snapshot.');
    const path = resolve(store.dataRoot, 'sessions', work.id, 'assignment-identity.json');
    if (!lines[identity].startsWith('ACTUAL ASSIGNMENT IDENTITY: The harness supplies ' + path + ' with this assignment'))
        throw new Error('Historical prompt refers to a different original assignment identity.');
}
