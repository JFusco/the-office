import { z } from 'zod';
import type { AuditEvidence, WorkflowRecoveryAudit } from '../../../../src/contracts/workflow-recovery-audit';
import type { WorkflowAuditTransport } from './transport';

export const graphifyPath = '.github/workflows/graphify-refresh.yml';
export const shaPattern = /^[a-f0-9]{40}$/;
const id = z.number().int().positive(), sha = z.string().regex(shaPattern);
const repository = z.object({ full_name: z.string() });
const runSchema = z.object({
    id, workflow_id: id, check_suite_id: id, run_attempt: id, path: z.literal(graphifyPath),
    repository, head_repository: repository, head_sha: sha, head_branch: z.string(), event: z.literal('push'),
    status: z.string().regex(/^[a-z_]{1,32}$/), conclusion: z.string().regex(/^[a-z_]{1,32}$/).nullable(),
    run_started_at: z.string().nullish(), created_at: z.string(),
});
export type Run = z.infer<typeof runSchema>;
export type RunBinding = { repository: string; target: string; merge: string; run: number };
export function bindRun(value: unknown, binding: RunBinding, attempt?: number, base?: Run) {
    const parsed = runSchema.safeParse(value);
    if (!parsed.success) return undefined;
    const run = parsed.data;
    if (run.id !== binding.run || run.repository.full_name !== binding.repository || run.head_repository.full_name !== binding.repository ||
        run.head_sha !== binding.merge || run.head_branch !== binding.target || attempt !== undefined && run.run_attempt !== attempt ||
        base && (run.workflow_id !== base.workflow_id || run.check_suite_id !== base.check_suite_id)) return undefined;
    return run;
}

export async function pullEvidence(transport: WorkflowAuditTransport, binding: RunBinding, pr: number): Promise<WorkflowRecoveryAudit['mergedPr']> {
    const read = await transport.json('pulls/' + pr);
    if ('reason' in read) return read;
    const parsed = z.object({ number: id, html_url: z.string(), state: z.literal('closed'), merged: z.literal(true),
        merged_at: z.string().datetime(), merge_commit_sha: sha, base: z.object({ repo: repository, ref: z.string() }) }).safeParse(read.value);
    const url = 'https://github.com/' + binding.repository + '/pull/' + pr;
    if (!parsed.success || parsed.data.number !== pr || parsed.data.html_url !== url || parsed.data.merge_commit_sha !== binding.merge ||
        parsed.data.base.repo.full_name !== binding.repository || parsed.data.base.ref !== binding.target)
        return { reason: 'pr-identity-mismatch' as const };
    return { value: { number: pr, url, merge: binding.merge, mergedAt: parsed.data.merged_at } };
}

const step = z.object({ name: z.string(), number: id, conclusion: z.string().nullable(), started_at: z.string().nullish(), completed_at: z.string().nullish() });
const job = z.object({ id, run_id: id, run_attempt: id, head_sha: sha, name: z.string(), status: z.string(), steps: z.array(step).max(256) });
const pageSchema = z.object({ total_count: z.number().int().min(0).max(300), jobs: z.array(job).max(100) });
export type WorkflowJob = z.infer<typeof job>;

export async function attemptJobs(transport: WorkflowAuditTransport, run: Run): Promise<AuditEvidence<WorkflowJob[]>> {
    const jobs: WorkflowJob[] = [], ids = new Set<number>();
    let total: number | undefined;
    for (let page = 1; page <= 3; page++) {
        const read = await transport.json('actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/jobs?per_page=100&page=' + page);
        if ('reason' in read) return read;
        const parsed = pageSchema.safeParse(read.value);
        if (!parsed.success || total !== undefined && parsed.data.total_count !== total) break;
        total = parsed.data.total_count;
        if (parsed.data.jobs.length !== Math.min(100, total - jobs.length)) break;
        for (const item of parsed.data.jobs) {
            if (ids.has(item.id) || item.run_id !== run.id || item.run_attempt !== run.run_attempt || item.head_sha !== run.head_sha)
                return { reason: 'job-identity-mismatch' as const };
            ids.add(item.id);
            jobs.push(item);
        }
        if (jobs.length === total) return { value: jobs };
    }
    return { reason: 'job-inventory-incomplete' as const };
}

export function attemptTimestamp(run: Run) {
    const start = run.run_started_at;
    const milliseconds = Date.parse(start && start !== '0001-01-01T00:00:00Z' ? start : run.created_at);
    return Number.isFinite(milliseconds) ? Math.floor(milliseconds / 1000) : undefined;
}
