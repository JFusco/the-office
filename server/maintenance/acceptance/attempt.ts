import { randomUUID } from 'node:crypto';
import type { MaintenanceAcceptanceAttempt } from '../../../src/contracts/maintenance-acceptance';
import type { MaintenancePublicationCandidate as Candidate, MaintenanceRun } from '../../../src/shared';
import type { Store } from '../../store/store';
import { MaintenanceStop } from '../publication/maintenance-stop';

const immutableHead = /^[a-f0-9]{40}$/;
const policyDigest = /^[a-f0-9]{64}$/;
export function acceptanceHold(detail: string): never {
    throw new MaintenanceStop('authority', detail);
}

function identity(store: Store, run: MaintenanceRun, candidate: Candidate, step: number) {
    const { editor, issue, candidate: owned } = candidate;
    if (run.publicationVersion !== 2 || !policyDigest.test(run.acceptancePolicy || '') ||
        !editor?.verified || !owned || !issue || editor.base !== owned.base || editor.branch !== owned.branch ||
        editor.source.worktree !== owned.worktree || editor.source.gitCommonDir !== owned.gitCommonDir)
        return acceptanceHold('The v2 attempt lacks its admitted run, issue, policy or owned clone');
    return { runId: run.id, project: store.project.id, candidateKey: candidate.key, index: candidate.index,
        issue: issue.number, branch: owned.branch, base: owned.base, cloneId: editor.identity, step, policyDigest: run.acceptancePolicy!,
        watchVersion: editor.watchVersion === 2 ? 2 as const : undefined };
}

/** Re-entry after a saved admission reuses that assignment. A new clone creates a distinct historical record. */
export function openEditorAttempt(store: Store, run: MaintenanceRun, candidate: Candidate, step: number) {
    const binding = identity(store, run, candidate, step);
    const saved = candidate.acceptance, current = saved?.attempts.find(a => a.id === saved.currentAttempt);
    if (saved && (!current || saved.version !== 2)) return acceptanceHold('The v2 attempt ledger cannot identify its current assignment');
    if (current?.cloneId === binding.cloneId) return currentEditorAttempt(store, run, candidate, step);
    const attempt: MaintenanceAcceptanceAttempt = { ...binding, id: randomUUID(), openedAt: store.clock.now().toISOString() };
    const editor = candidate.editor!;
    if (editor.sampledWatch) return acceptanceHold('The editor clone already has a sampled watch assignment');
    if (attempt.watchVersion === 2) editor.sampledWatch = { attemptId: attempt.id, cloneId: editor.identity, policyDigest: attempt.policyDigest };
    candidate.acceptance = { version: 2, currentAttempt: attempt.id, attempts: [...(saved?.attempts || []), attempt] };
    try { store.save(); } catch (error) { candidate.acceptance = saved; delete editor.sampledWatch; throw error; }
    return attempt;
}

export function currentEditorAttempt(store: Store, run: MaintenanceRun, candidate: Candidate, step: number) {
    const binding = identity(store, run, candidate, step), ledger = candidate.acceptance;
    const matching = ledger?.attempts.filter(a => a.id === ledger.currentAttempt);
    if (ledger?.version !== 2 || matching?.length !== 1) return acceptanceHold('The exact current v2 editor attempt is unavailable');
    const [attempt] = matching;
    for (const key of Object.keys(binding) as (keyof typeof binding)[])
        if (attempt[key] !== binding[key]) return acceptanceHold('The editor attempt no longer matches its admitted assignment');
    const watch = candidate.editor?.sampledWatch;
    if (attempt.watchVersion === 2 ? !watch || watch.attemptId !== attempt.id || watch.cloneId !== binding.cloneId ||
        watch.policyDigest !== binding.policyDigest : watch !== undefined)
        return acceptanceHold('The editor watch no longer matches its admitted assignment');
    return attempt;
}

/** A late worker can record its own result, but can never select itself as current or borrow another head. */
export function bindEditorOutput(store: Store, attempt: MaintenanceAcceptanceAttempt, workerId: string, head: string) {
    if (!workerId || !immutableHead.test(head) || (attempt.workerId && (attempt.workerId !== workerId || attempt.head !== head)))
        return acceptanceHold('The v2 worker output does not match its original assignment and commit');
    if (attempt.workerId) return;
    attempt.workerId = workerId;
    attempt.head = head;
    try { store.save(); } catch (error) { delete attempt.workerId; delete attempt.head; throw error; }
}
