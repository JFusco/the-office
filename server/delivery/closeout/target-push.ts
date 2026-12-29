import type { GitHubDelivery } from '../pipeline/github-delivery';
import { isSha } from '../publication/original-git';

const passing = ['success', 'neutral', 'skipped'];
const failing = ['failure', 'cancelled', 'timed_out', 'action_required', 'startup_failure', 'stale'];
export type PushResult = 'passed' | 'pending' | 'failed' | 'missing' | 'incomplete';
export interface PushEvidence {
    status: PushResult;
    runs: { id?: number; attempt?: number; name: string; conclusion?: string | null; status: string }[];
}

export const failedTargetRun = (run: PushEvidence['runs'][number]) =>
    run.status === 'completed' && failing.includes(run.conclusion ?? '');

/** Only complete results for the exact landing and configured target can prove this push. */
export async function targetPush(delivery: Pick<GitHubDelivery, 'api' | 'store'>, commit: string): Promise<PushEvidence> {
    const { target, repository } = delivery.store.project;
    const page = await delivery.api(`actions/runs?head_sha=${encodeURIComponent(commit)}&per_page=100`);
    if (!Array.isArray(page?.workflow_runs)) return { status: 'incomplete', runs: [] };
    let complete = page.total_count === page.workflow_runs.length && page.total_count <= 100;
    const seen = new Set<string>();
    const runs: PushEvidence['runs'] = [];
    for (const run of page.workflow_runs) {
        if (Number.isSafeInteger(run?.id)) {
            const identity = `${run.id}:${run.run_attempt ?? ''}`;
            if (seen.has(identity)) complete = false;
            seen.add(identity);
        }
        if (!isSha(run?.head_sha) || typeof run.event !== 'string' || !/^[a-z][a-z0-9_]*$/.test(run.event) ||
            run.repository && run.repository.full_name !== repository) {
            complete = false;
            continue;
        }
        if (run.head_sha !== commit || run.event !== 'push') continue;
        if (typeof run.head_branch !== 'string' || !run.head_branch.trim()) complete = false;
        if (run.head_branch !== target) continue;
        if (run.status === 'completed' && !passing.includes(run.conclusion) && !failedTargetRun(run)) complete = false;
        runs.push({ id: run.id, attempt: run.run_attempt, name: run.name, status: run.status, conclusion: run.conclusion });
    }
    if (!complete) return { status: 'incomplete', runs };
    const status = !runs.length ? 'missing' :
        runs.some(failedTargetRun) ? 'failed' :
        runs.some(r => r.status !== 'completed') ? 'pending' : 'passed';
    return { status, runs };
}
