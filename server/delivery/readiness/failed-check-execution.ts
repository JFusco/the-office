import { actionsRunId, checkJobAgreement } from './check-job-agreement';
import { runIdentity } from './github-check-selection';
import { currentAttemptMatches } from '../repairs/ci-evidence';
import type { FailedCheckIdentity } from '../../../src/contracts/failed-check-diagnosis';
import type { InstallStep } from './pnpm-age-violation';

const positive = (value: unknown) => Number.isSafeInteger(value) && Number(value) > 0;

export function qualityRunId(check: any, repository: string) {
    if (check.app?.slug !== 'github-actions' || !positive(check.app.id) || !positive(check.id) ||
        !positive(check.check_suite?.id) || typeof check.started_at !== 'string' || typeof check.completed_at !== 'string' ||
        !(Date.parse(check.started_at) <= Date.parse(check.completed_at))) return;
    return actionsRunId(check, repository);
}

export function bindFailedCheck(check: any, job: any, run: any, pr: any, expected: Omit<FailedCheckIdentity, 'attempt'>) {
    const agreement = checkJobAgreement(check, job, expected);
    if (!agreement.identity || agreement.differing.length || !currentAttemptMatches(job, run) ||
        run.check_suite_id !== check.check_suite.id || run.event !== 'pull_request' || run.status !== 'completed' || run.conclusion !== 'failure' ||
        !/^\.github\/workflows\/[a-zA-Z0-9_.-]+\.ya?ml$/.test(run.path) ||
        Date.parse(run.created_at) > Date.parse(job.started_at)) return;
    const context = runIdentity(run, expected.repository, expected.head, pr);
    if (context.prId !== pr.id || context.repositoryId !== pr.base.repo.id || context.headRepositoryId !== pr.head.repo?.id) return;

    const steps = Array.isArray(job.steps) ? job.steps.filter((step: any) => step?.name === 'Install dependencies') : [];
    const [step] = steps;
    const install: InstallStep | undefined = steps.length === 1 && positive(step.number) &&
        job.steps.filter((entry: any) => entry?.number === step.number).length === 1 &&
        step.status === 'completed' && step.conclusion === 'failure' &&
        Date.parse(job.started_at) <= Date.parse(step.started_at) &&
        Date.parse(step.started_at) <= Date.parse(step.completed_at) &&
        Date.parse(step.completed_at) <= Date.parse(job.completed_at) ? step : undefined;
    return { identity: { ...expected, attempt: job.run_attempt } as FailedCheckIdentity, path: run.path as string, install };
}
