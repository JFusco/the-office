import type { WorkflowLogGap } from '../../../../src/contracts/workflow-log-input';
type Selection = { run: number; attempt: number } | { reason: WorkflowLogGap };

export function exactMergePushRuns(page: any, branch: string, merge: string): any[] | undefined {
    if (!Array.isArray(page?.workflow_runs) || page.total_count !== page.workflow_runs.length || page.total_count > 100)
        return;
    const matches = [];
    for (const run of page.workflow_runs) {
        const { event, head_sha: sha, head_branch: headBranch } = run ?? {};
        const knownEvent = typeof event === 'string' && event.trim().length > 0;
        const knownSha = typeof sha === 'string' && /^[a-f0-9]{40}$/.test(sha);
        const knownBranch = typeof headBranch === 'string' && headBranch.trim().length > 0;
        if ((knownEvent && event !== 'push') || (knownSha && sha !== merge) || (knownBranch && headBranch !== branch))
            continue;
        if (!knownEvent || !knownSha || !knownBranch) return;
        matches.push(run);
    }
    return matches;
}

export function selectLogAttempt(page: any, repository: string, branch: string, merge: string): Selection {
    const push = exactMergePushRuns(page, branch, merge);
    if (!push) return { reason: 'incomplete-inventory' };
    const failed = push.filter((r: any) => !['success', 'skipped', 'neutral'].includes(r.conclusion));
    if (failed.length !== 1) return { reason: 'ambiguous-failure' };
    const [run] = failed;
    if (run.status !== 'completed' || !['failure', 'cancelled', 'timed_out', 'action_required', 'startup_failure', 'stale'].includes(run.conclusion) ||
        run.repository?.full_name !== repository || run.head_repository?.full_name !== repository ||
        !Number.isSafeInteger(run.id) || run.id <= 0 || !Number.isSafeInteger(run.run_attempt) || run.run_attempt <= 0)
        return { reason: 'missing-run-identity' };
    return { run: run.id, attempt: run.run_attempt };
}
export type LogSelection = ReturnType<typeof selectLogAttempt>;
