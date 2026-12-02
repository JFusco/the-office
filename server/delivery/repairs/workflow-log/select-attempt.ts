import type { WorkflowLogGap } from '../../../../src/contracts/workflow-log-input';
type Selection = { run: number; attempt: number } | { reason: WorkflowLogGap };

export function exactMergePushRuns(page: any, branch: string, merge: string): any[] | undefined {
    if (!Array.isArray(page?.workflow_runs) || page.total_count !== page.workflow_runs.length || page.total_count > 100)
        return;
    return page.workflow_runs.filter((r: any) => r?.event === 'push' && r.head_sha === merge && r.head_branch === branch);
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
