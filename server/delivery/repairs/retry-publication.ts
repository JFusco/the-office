import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { shaPattern } from '../recovery/workflow-audit/provider-evidence';

const sha = z.string().regex(shaPattern), id = z.number().int().positive(), date = z.string().datetime();
const ref = z.object({ repo: z.object({ full_name: z.string() }), ref: z.string(), sha });
const pull = z.object({ number: id, created_at: date, merged_at: date, merge_commit_sha: sha,
    state: z.literal('closed'), head: ref, base: ref });
const commit = z.object({ sha, parents: z.array(z.object({ sha })), commit: z.object({ tree: z.object({ sha }) }) });
const success = { status: z.literal('completed'), conclusion: z.literal('success') };
const refresh = z.object({ id, run_id: id, run_attempt: id, head_sha: sha, name: z.literal('refresh'), ...success,
    steps: z.array(z.object({ name: z.string() }).passthrough()) });
const files = z.array(z.object({ filename: z.string().regex(/^graphify-out\/(graph\.json|graph\.html|GRAPH_REPORT\.md|\.graphify_analysis\.json|\.graphify_labels\.json(\.sig)?)$/),
    status: z.enum(['added', 'modified']) })).min(1).max(6);

type Attempt = { id: number; run_attempt: number; head_sha: string; run_started_at: string; updated_at: string };
/** Bind the refresh step to one map-only PR and to the tree actually merged on the source commit. */
export async function retryPublication(read: (path: string) => Promise<any>, repository: string, target: string, run: Attempt) {
    const path = 'actions/runs/' + run.id + '/attempts/' + run.run_attempt;
    const { jobs: [job] } = z.object({ total_count: z.literal(1), jobs: z.tuple([refresh]) }).parse(await read(path + '/jobs?per_page=100'));
    const steps = job.steps.filter(s => s.name === 'Publish and merge checked refresh');
    const step = z.object({ ...success, started_at: date, completed_at: date }).parse(steps[0]);
    const start = Date.parse(step.started_at), end = Date.parse(step.completed_at);
    if (job.run_id !== run.id || job.run_attempt !== run.run_attempt || job.head_sha !== run.head_sha || steps.length !== 1 ||
        !(Date.parse(run.run_started_at) <= start && start < end && end <= Date.parse(run.updated_at)))
        throw Error('Map publication step identity changed');
    const branch = 'bot/graphify-refresh';
    const list = z.array(z.object({ updated_at: date, merged_at: date.nullable() }).passthrough()).max(100)
        .parse(await read('pulls?head=' + encodeURIComponent(repository.split('/')[0] + ':' + branch) +
            '&state=all&base=' + encodeURIComponent(target) + '&per_page=100&sort=updated&direction=desc'));
    const updates = list.map(pr => Date.parse(pr.updated_at));
    const candidates = list.filter(pr => pr.merged_at !== null && Date.parse(pr.merged_at) >= start && Date.parse(pr.merged_at) <= end);
    if (list.some((pr, i) => i > 0 && updates[i] > updates[i - 1] || pr.merged_at !== null && Date.parse(pr.merged_at) > updates[i]) ||
        updates.length === 100 && updates[99] >= start || candidates.length !== 1)
        throw Error('Incomplete or ambiguous map publication');
    const pr = pull.parse(candidates[0]);
    const live = await read('pulls/' + pr.number);
    if (!isDeepStrictEqual(pr, pull.parse(live)) || live.merged !== true || Date.parse(pr.merged_at) < Date.parse(pr.created_at) ||
        pr.head.ref !== branch || pr.base.ref !== target || pr.base.sha !== run.head_sha ||
        pr.head.repo.full_name !== repository || pr.base.repo.full_name !== repository)
        throw Error('Map PR identity changed');
    const changed = files.parse(await read('pulls/' + pr.number + '/files?per_page=100'));
    const head = commit.parse(await read('commits/' + pr.head.sha));
    const landed = commit.parse(await read('commits/' + pr.merge_commit_sha));
    if (changed.length !== live.changed_files || new Set(changed.map(f => f.filename)).size !== changed.length ||
        head.sha !== pr.head.sha || landed.sha !== pr.merge_commit_sha || landed.commit.tree.sha !== head.commit.tree.sha ||
        !isDeepStrictEqual(head.parents, [{ sha: run.head_sha }]) ||
        !isDeepStrictEqual(landed.parents, [{ sha: run.head_sha }, { sha: head.sha }]))
        throw Error('Map publication tree or files changed');
    return { job: job.id, step, pr, changed, tree: landed.commit.tree.sha };
}
