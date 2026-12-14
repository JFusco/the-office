import type { GitHubPR, GitHubState } from '../../../src/shared';
import type { Incident } from './contract';
import type { ResultsWindow } from './window';

type Checks = Incident['checks'];
type Observation = Pick<GitHubState, 'error' | 'observationFailure' | 'status' | 'observedAt' | 'checkProvenance'>;
type ChecksForHead = { sha: string; partial: boolean; limited: boolean; checks: Checks };

const maxAge = 15 * 60000;
const labels = ['build', 'test', 'lint'] as const;
const conclusions = ['success', 'failure', 'cancelled', 'neutral', 'skipped', 'timed_out', 'pending', 'error'] as const;

export function observations(state: Observation | undefined, prs: readonly GitHubPR[] | undefined, w: ResultsWindow) {
    const empty = (): Checks => [];
    if (!state || state.error || state.observationFailure || state.status !== 'idle' || !prs) return empty;
    const inventoryAt = w.date(state.observedAt, maxAge);
    if (!inventoryAt) { w.coverage.github = 'stale'; return empty; }
    w.coverage.github = 'fresh';

    const byNumber = new Map<number, GitHubPR | null>();
    for (const pr of prs) byNumber.set(pr.number, byNumber.has(pr.number) ? null : pr);
    const byPR = new Map<number, ChecksForHead>();
    for (const [number, pr] of byNumber) {
        if (!pr) continue;
        const proof = state.checkProvenance?.[number];
        const observedAt = w.date(proof?.observedAt, maxAge);
        if (!proof || proof.repository !== w.repository || !observedAt || observedAt > inventoryAt) continue;
        const entry: ChecksForHead = { sha: proof.sha, partial: false, limited: false, checks: [] };
        for (const check of pr.checks) {
            const { status } = check;
            if (check.sha !== proof.sha || (status !== 'completed' && status !== 'queued' && status !== 'in_progress' && status !== 'pending')) {
                entry.partial = true;
            } else if (entry.checks.length === 8) {
                entry.limited = true;
            } else {
                const label = labels.find(name => name === check.name) ?? 'other';
                const conclusion = conclusions.find(value => value === check.conclusion) ?? 'unknown';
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
