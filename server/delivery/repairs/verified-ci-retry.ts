import { projectPolicy } from '../../office/project-policy';
import { qualityEntry } from './quality-script';
import { assertQualitySourceBound, qualityBytes, qualityScriptEvidence, verifyQualityListeners } from './quality-script-evidence';
import { unsettledEffects } from '../../operations/unsettled-effects';
import { unsettledFor } from '../attempts/draft-retry';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'yaml';
import { z } from 'zod';
import { holdReason } from '../../office/project-holds';
import { assertAutomationEffects } from '../readiness/automation-effects';
import { graphifyPath, shaPattern } from '../recovery/workflow-audit/provider-evidence';
import { exactMergePushRuns } from './workflow-log/select-attempt';
import { retryPublication } from './retry-publication';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

const qualityPath = '.github/workflows/quality.yml';
const supportedFailures = ['failure', 'cancelled', 'timed_out', 'action_required', 'startup_failure', 'stale'];
const id = z.number().int().positive(), repository = z.object({ full_name: z.string() });
const run = z.object({ id, workflow_id: id, check_suite_id: id, run_attempt: id, path: z.string(),
    repository, head_repository: repository, head_sha: z.string().regex(shaPattern), head_branch: z.string(),
    event: z.literal('push'), status: z.literal('completed'), conclusion: z.string(),
    run_started_at: z.string().datetime(), updated_at: z.string().datetime() });

// Limit shell steps to the test builtin with literal operands. Repository scripts can publish.
const qualityJob = z.object({
    name: z.string().optional(),
    'runs-on': z.literal('ubuntu-latest'),
    'timeout-minutes': z.number().int().positive().optional(),
    steps: z.array(z.union([
        z.object({ name: z.string().optional(), run: z.string().regex(/^test(?: -[defrsx] [a-zA-Z0-9_./-]+)?$/) }).strict(),
        z.object({ name: z.string().optional(), uses: z.literal('actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1'),
            with: z.object({ 'persist-credentials': z.literal(false) }).strict() }).strict(),
    ])).nonempty(),
}).strict();

async function readOnlyQuality(read: (path: string) => Promise<any>, binding: Parameters<typeof qualityScriptEvidence>[1]) {
    const file = await read('contents/' + qualityPath + '?ref=' + binding.merge);
    const source = qualityBytes(file, qualityPath);
    const workflow = parse(source, { maxAliasCount: 0 });
    if (isDeepStrictEqual(workflow?.permissions, { contents: 'read' }) && !/\bsecrets\b/i.test(source) && !/\bsecrets\b/i.test(JSON.stringify(workflow)) &&
        !['env', 'defaults'].some(k => k in workflow) &&
        isDeepStrictEqual(Object.keys(workflow.jobs ?? {}), ['quality']) &&
        qualityJob.safeParse(workflow.jobs.quality).success)
        return { readOnlyBlob: file.sha as string };
    assertQualitySourceBound(file.content, qualityPath);
    // Allow YAML comments. The script profile excludes tags, anchors, expressions, escapes and directives.
    if (/[^a-zA-Z0-9_ .@#\/:\n\[\]{},-]/.test(source))
        throw Error('Quality retry requires a read-only workflow. Verify unsupported syntax and credentials.');
    return qualityScriptEvidence(read, binding, file.sha, qualityEntry(workflow));
}

/** Read-only recovery. No scanner dispatch, repair admission or successor release can use this proof. */
export async function verifiedCIRetry(delivery: GitHubDelivery, job: TicketJob) {
    const { store } = delivery, { repository: repo, target } = store.project;
    const { head, pr, ciDiagnosticInput: ref } = job;
    if (ref?.state !== 'complete' || !pr || !shaPattern.test(head)) throw Error('Retry owner missing');
    const owner = structuredClone(ref.owner), { merge } = owner;
    const read = (path: string) => delivery.api(path);
    const inventory = async () => {
        const page = await read('actions/runs?head_sha=' + merge + '&per_page=100');
        const runs = z.array(run).nonempty().parse(exactMergePushRuns(page, target, merge));
        if (runs.some(r => r.repository.full_name !== repo || r.head_repository.full_name !== repo) ||
            (['id', 'workflow_id', 'check_suite_id', 'path'] as const).some(k => new Set(runs.map(r => r[k])).size !== runs.length))
            throw Error('Ambiguous or unsuccessful merge Actions');
        return { runs: runs.sort((a, b) => a.id - b.id), count: page.total_count as number };
    };
    const initial = await inventory(), { runs } = initial, current = runs.find(r => r.id === owner.run);
    // A known original failure with no retry keeps the PM's read-back-only route.
    if (current?.run_attempt === owner.attempt && supportedFailures.includes(current.conclusion)) return;
    if (runs.some(r => r.conclusion !== 'success')) throw Error('Unsuccessful merge Actions');
    if (!current || current.run_attempt !== owner.attempt + 1 || ![qualityPath, graphifyPath].includes(current.path))
        throw Error('Original run lacks a supported successful retry');
    const path = 'actions/runs/' + owner.run + '/attempts/';
    const failure = run.parse(await read(path + owner.attempt));
    const retry = run.parse(await read(path + current.run_attempt));
    const { run_attempt, conclusion, updated_at, run_started_at, ...identity } = failure;
    if (run_attempt !== owner.attempt || conclusion !== 'failure' || !isDeepStrictEqual(current, retry) ||
        !isDeepStrictEqual({ ...identity, run_attempt: current.run_attempt, conclusion: 'success',
            updated_at: current.updated_at, run_started_at: current.run_started_at }, current) ||
        Date.parse(run_started_at) > Date.parse(updated_at) || Date.parse(updated_at) > Date.parse(current.run_started_at) ||
        Date.parse(current.run_started_at) > Date.parse(current.updated_at))
        throw Error('Failed attempt and observed retry do not match');
    if (current.path === qualityPath && projectPolicy(store.project).npmPublisher === 'quality')
        throw Error('Quality-triggered publication needs independent reconciliation');
    const publication = current.path === graphifyPath ? await retryPublication(read, repo, target, current) :
        await readOnlyQuality(read, { repository: repo, target, merge, workflow: current.workflow_id });
    const scriptOnly = 'scriptBlob' in publication;
    if (scriptOnly && initial.count !== 1) throw Error('Verify additional merge workflows before closeout');
    const p = await delivery.verifyPR(job, true);
    if (!p.merged_at || p.merged !== true || p.state !== 'closed' || p.number !== pr || p.merge_commit_sha !== merge ||
        p.head.sha !== head || p.head.repo.full_name !== repo || p.base.ref !== target || p.base.repo.full_name !== repo)
        throw Error('Merged PR or retry coverage changed');
    const latest = await inventory();
    if (!isDeepStrictEqual(latest.runs, runs)) throw Error('Merged PR or retry coverage changed');
    if (scriptOnly) {
        if (latest.count !== 1) throw Error('Verify additional merge workflows before closeout');
        await verifyQualityListeners(read, { repository: repo, target, merge, workflow: current.workflow_id });
        if (projectPolicy(store.project).npmPublisher === 'quality')
            throw Error('Quality-triggered publication needs independent reconciliation');
    }
    if (store.project.repository !== repo || store.project.target !== target || owner.repository !== repo || owner.project !== store.project.id ||
        owner.job !== job.id || merge !== job.mergeCommit || job.pr !== pr || job.head !== head || job.ciPublisherRecovery ||
        job.mergeScannerRetry || holdReason(store.project, 'GH-' + pr)) throw Error('CI retry scope changed or held');
    if (unsettledFor(store, job, unsettledEffects(store))) throw Error('Unsettled CI retry effects');
    assertAutomationEffects(store, job);
    return { pr, head, failure, runs, publication };
}
