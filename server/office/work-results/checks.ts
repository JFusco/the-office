import type { GitHubState } from '../../../src/shared';
import { commit, type Incident } from './contract';
import type { ExaminedPR } from './scan';
import type { ResultsWindow } from './window';

type Checks = Incident['checks'];
type Observation = Pick<GitHubState, 'error' | 'observationFailure' | 'status' | 'observedAt' | 'checkProvenance'>;
type ChecksForHead = { sha: string; partial: boolean; limited: boolean; checks: Checks };

const maxAge = 15 * 60000;
const labels = ['build', 'test', 'lint'] as const;
const terminal = ['success', 'failure', 'cancelled', 'neutral', 'skipped', 'timed_out', 'error'] as const;

export function observations(state: Observation | undefined, prs: readonly ExaminedPR[] | undefined, w: ResultsWindow) {
    const empty = (): Checks => [];
    if (!state || state.error || state.observationFailure || state.status !== 'idle' || !prs) return empty;
    const inventoryAt = w.date(state.observedAt, maxAge);
    if (!inventoryAt) { w.coverage.github = 'stale'; return empty; }
    w.coverage.github = 'fresh';

    const byNumber = new Map<number, ExaminedPR | null>();
    for (const pr of prs) {
        if (!pr || !Number.isSafeInteger(pr.number) || pr.number <= 0) { w.coverage.github = 'partial'; continue; }
        byNumber.set(pr.number, byNumber.has(pr.number) ? null : pr);
    }
    const byPR = new Map<number, ChecksForHead>();
    for (const [number, pr] of byNumber) {
        if (!pr || !Array.isArray(pr.checks)) { w.coverage.github = 'partial'; continue; }
        const proof = state.checkProvenance?.[number];
        const observedAt = w.date(proof?.observedAt, maxAge);
        if (!proof || proof.repository !== w.repository || !observedAt || observedAt > inventoryAt) continue;
        if (pr.head !== undefined && pr.head !== proof.sha && commit.safeParse(pr.head).success) continue;
        const entry: ChecksForHead = { sha: proof.sha, partial: false, limited: false, checks: [] };
        for (const check of pr.checks) {
            if (!check || check.sha !== proof.sha) { entry.partial = true; continue; }
            const { status, conclusion: raw } = check;
            const conclusion = status === 'completed' ? terminal.find(value => value === raw)
                : raw === '' || raw == null ? 'pending' : undefined;
            if (!conclusion || (status !== 'completed' && status !== 'queued' && status !== 'in_progress' && status !== 'pending')) {
                entry.partial = true;
            } else if (entry.checks.length === 8) {
                entry.limited = true;
            } else {
                const label = labels.find(name => name === check.name) ?? 'other';
                entry.checks.push({ label, sha: check.sha, status, observedAt, conclusion });
            }
        }
        byPR.set(number, entry);
    }
    return (pr: number, head: string): Checks => {
        const current = byPR.get(pr);
        const entry = current?.sha === head ? current : undefined;
        if (!entry || entry.partial) w.coverage.github = 'partial';
        if (entry?.limited) w.coverage.limited = true;
        return entry?.checks ?? [];
    };
}
