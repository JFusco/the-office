/** Historical packets may use the CMS label or end on a read-back stage. Match the recorded work. */
export function brainMaintenance(stage: string, steps: readonly unknown[] = []) {
    return stage === 'brain-maintenance' || stage === 'brain-completed' ||
        ['skipped: completed', 'skipped: backoff', 'skipped: daily-retry-limit'].includes(stage) ||
        steps.some(step => step && typeof step === 'object' && 'stage' in step && step.stage === 'brain-maintenance');
}

/** Shared by the retrospective and the next maintenance assignment. This never grants a retry. */
export const PUBLICATION_EVIDENCE = 'A failed lookup after publication leaves the outcome unknown. Check the original run and publication IDs, merged PRs and native completion receipt separately. A merge alone cannot prove completion. Report capture decisions and cleanup separately. Preserve missing evidence and escalate an unfinished published run to the Office. Never repeat publication or mark that run failed to clear a hold.';
