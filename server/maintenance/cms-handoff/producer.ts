import { z } from 'zod';
import type { OfficeProject } from '../../../src/shared';
import { gitSha, positiveId, providerTime, type CmsGitHubReader } from './provider';
import type { CmsSourceHandoffPolicy } from './policy';

export const cmsWorkflowPath = '.github/workflows/vendor-doc-freshness.yml';
export const cmsCaptureJobName = 'CMS source capture';
export const cmsCaptureStepName = 'Capture CMS source pair';

export interface CmsCaptureSelection { run: number; attempt: number }

const repository = z.object({ id: positiveId, full_name: z.string() });
const completion = z.object({ status: z.literal('completed'), conclusion: z.literal('success') });
const attemptShape = completion.extend({
    id: positiveId, run_attempt: positiveId, workflow_id: positiveId, path: z.string(),
    repository, head_repository: repository, head_branch: z.string(), head_sha: gitSha,
    event: z.enum(['schedule', 'workflow_dispatch']), run_started_at: providerTime, updated_at: providerTime,
});
const jobList = z.object({
    total_count: z.number().int().nonnegative(),
    jobs: z.array(z.object({ name: z.string() }).passthrough()).max(100),
});
const jobShape = completion.extend({
    check_run_url: z.string(), run_id: positiveId, run_attempt: positiveId.optional(), head_sha: gitSha,
    started_at: providerTime, completed_at: providerTime, steps: z.array(z.object({ name: z.string() }).passthrough()),
});
const stepShape = completion.extend({ started_at: providerTime, completed_at: providerTime });

export function lastMillisecond(time: string) {
    const precision = time.match(/\.(\d+)(?:Z|[+-]\d\d:\d\d)$/)?.[1].length ?? 0;
    return Date.parse(time) + 10 ** Math.max(0, 3 - precision) - 1;
}

export async function readCmsProducer(project: OfficeProject, policy: CmsSourceHandoffPolicy, selection: CmsCaptureSelection, reader: CmsGitHubReader, now: number) {
    const attemptPath = 'actions/runs/' + selection.run + '/attempts/' + selection.attempt;
    const attempt = attemptShape.parse(await reader.json(attemptPath));
    const targetRef = 'refs/heads/' + project.target;
    if (attempt.id !== selection.run || attempt.run_attempt !== selection.attempt ||
        attempt.workflow_id !== policy.workflowId || attempt.head_sha !== policy.producerCommit ||
        attempt.head_branch !== project.target ||
        ![cmsWorkflowPath, cmsWorkflowPath + '@' + targetRef].includes(attempt.path) ||
        [attempt.repository, attempt.head_repository].some(repo => repo.id !== policy.repositoryId || repo.full_name !== project.repository) ||
        Date.parse(attempt.run_started_at) > Date.parse(attempt.updated_at) || Date.parse(attempt.updated_at) > now)
        throw new Error('Unverified CMS producer attempt');

    const list = jobList.parse(await reader.json(attemptPath + '/jobs?per_page=100'));
    const jobs = list.jobs.filter(job => job.name === cmsCaptureJobName);
    if (list.total_count !== list.jobs.length || jobs.length !== 1) throw new Error('Unverified CMS capture job listing');
    const job = jobShape.parse(jobs[0]);
    const prefix = 'https://api.github.com/repos/' + project.repository + '/check-runs/';
    const checkRunId = Number(job.check_run_url.slice(prefix.length));
    const attemptCompleted = lastMillisecond(attempt.updated_at);
    const jobCompleted = lastMillisecond(job.completed_at);
    if (!positiveId.safeParse(checkRunId).success || job.check_run_url !== prefix + checkRunId ||
        job.run_id !== selection.run || (job.run_attempt !== undefined && job.run_attempt !== selection.attempt) ||
        job.head_sha !== policy.producerCommit ||
        Date.parse(job.started_at) < Date.parse(attempt.run_started_at) || Date.parse(job.completed_at) < Date.parse(job.started_at) ||
        Date.parse(job.completed_at) > attemptCompleted || Date.parse(job.completed_at) > now)
        throw new Error('Unverified CMS capture job identity');

    const steps = job.steps.filter(step => step.name === cmsCaptureStepName);
    if (steps.length !== 1) throw new Error('Unverified CMS capture step listing');
    const step = stepShape.parse(steps[0]);
    if (Date.parse(step.started_at) < Date.parse(job.started_at) || Date.parse(step.completed_at) < Date.parse(step.started_at) ||
        Date.parse(step.completed_at) > jobCompleted)
        throw new Error('Unverified CMS capture step timing');

    const effectiveJobCompleted = Math.min(jobCompleted, attemptCompleted);
    return {
        origin: {
            repository: project.repository, repositoryId: policy.repositoryId, workflowId: policy.workflowId,
            workflowRef: project.repository + '/' + cmsWorkflowPath + '@' + targetRef, workflowSha: policy.producerCommit,
            scannerCheckout: policy.producerCommit, run: selection.run, attempt: selection.attempt, checkRunId,
        },
        jobStarted: Date.parse(job.started_at), jobCompleted: effectiveJobCompleted,
        stepStarted: Date.parse(step.started_at), stepCompleted: Math.min(lastMillisecond(step.completed_at), effectiveJobCompleted),
    };
}

export type CmsProducer = Awaited<ReturnType<typeof readCmsProducer>>;
