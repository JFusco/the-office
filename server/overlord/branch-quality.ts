import { isDeepStrictEqual } from 'node:util';
import { positive, repo, sha, type TrialGitHub } from './trial-github';

type Candidate = { head: string; source: string; branch: string; tree: string };
export type BranchQuality = Candidate & { run: number; attempt: number };
export type PublicationWindow = { dispatchedAt: string; observedAt: string };
type QualityResult = { state: 'proven'; proof: BranchQuality; pushedAt: number } |
    { state: 'pending' } | { state: 'refused'; reason: string };

const zero = '0'.repeat(40);
const successful = (entry: any) => entry.status === 'completed' && entry.conclusion === 'success';
class QualityRefusal extends Error {}
function requireQuality(condition: unknown, reason: string): asserts condition {
    if (!condition) throw new QualityRefusal('Repair branch Quality ' + reason);
}

/** Provider creation timestamps can be rounded down to the dispatch second. */
export function observedCreation(at: unknown, { dispatchedAt, observedAt }: PublicationWindow) {
    const time = typeof at === 'string' ? Date.parse(at) : NaN;
    return time >= Math.floor(Date.parse(dispatchedAt) / 1000) * 1000 && time <= Date.parse(observedAt) ? time : undefined;
}

/** Query by branch, without a success or head filter. A newer failed, pending or different push wins. */
async function latest(github: TrialGitHub, branch: string, head: string) {
    const { bot } = github;
    const page = await github.get('actions/workflows/quality.yml/runs?event=push&branch=' + encodeURIComponent(branch) + '&per_page=100');
    const runs = page.workflow_runs;
    const official = (r: any) => r?.id === bot.repositoryId && r.full_name === repo && r.fork === false;
    const actor = (a: any) => a?.type === 'Bot' && a.id === bot.botId && a.login === bot.botLogin;
    requireQuality(Array.isArray(runs) && page.total_count === runs.length && runs.length <= 100 &&
        runs.every(r => positive(r?.id) && positive(r.run_number) && positive(r.run_attempt) && positive(r.workflow_id) &&
            r.workflow_id === runs[0].workflow_id && r.path === '.github/workflows/quality.yml' && r.event === 'push' &&
            r.head_branch === branch && sha(r.head_sha) && official(r.repository) && official(r.head_repository)) &&
        new Set(runs.map(r => r.id)).size === runs.length && new Set(runs.map(r => r.run_number)).size === runs.length,
        'has conflicting run inventory. Inspect the runs for the repair branch.');
    const [run] = runs.sort((a, b) => b.run_number - a.run_number);
    if (!run) return;
    requireQuality(run.head_sha === head && actor(run.actor) && actor(run.triggering_actor),
        'is not from the Office App at the reviewed head. Inspect the push and run actor.');
    if (['requested', 'queued', 'pending', 'waiting', 'in_progress'].includes(run.status)) return;
    requireQuality(successful(run), 'did not complete successfully. Inspect the latest run.');
    return run;
}

/** A skipped gate can still report a green aggregate. Require the named steps on this attempt's actual runners. */
async function completedJobs(github: TrialGitHub, proof: BranchQuality) {
    const { run, attempt, head, branch } = proof;
    const expected = new Map([
        ['verification scope', ['Classify changed paths']],
        ['build', ['Install frozen dependencies', 'Run pnpm build for repair at ' + head]],
        ['unit tests (macOS)', ['Install frozen dependencies', 'Build the startup test UI', 'Run pnpm test for repair at ' + head]],
        ['quality', ['Require the selected verification']],
    ]);
    const page = await github.get('actions/runs/' + run + '/attempts/' + attempt + '/jobs?per_page=100');
    const jobs = page.jobs;
    const jobReason = 'does not prove the required build and macOS test jobs. Inspect the selected attempt.';
    requireQuality(Array.isArray(jobs) && jobs.length === expected.size && page.total_count === jobs.length &&
        new Set(jobs.map(j => j?.id)).size === jobs.length, jobReason);
    for (const job of jobs) {
        const steps = expected.get(job?.name);
        requireQuality(steps && positive(job.id) && job.run_id === run && job.run_attempt === attempt && job.head_sha === head &&
            job.head_branch === branch && successful(job) && Array.isArray(job.steps) &&
            isDeepStrictEqual(job.labels, [job.name === 'unit tests (macOS)' ? 'macos-15' : 'ubuntu-latest']), jobReason);
        expected.delete(job.name);
        for (const name of steps) {
            const prefix = name.split(' for repair at ')[0];
            const matching = job.steps.filter((s: any) => typeof s?.name === 'string' && (s.name === prefix || s.name.startsWith(prefix + ' ')));
            requireQuality(matching.length === 1 && matching[0].name === name && successful(matching[0]), jobReason);
        }
    }
}

/** The caller owns the verified push Effect. Re-read the exact leased ref and App activity before trusting CI. */
export async function branchQuality(github: TrialGitHub, candidate: Candidate, push: PublicationWindow): Promise<QualityResult> {
    try {
        const { head, source, branch, tree } = candidate;
        const match = typeof branch === 'string' && /^codex\/([1-9]\d{0,15})-repair-[0-9a-f]{12}$/.exec(branch);
        requireQuality(match && positive(Number(match[1])) && [head, source, tree].every(s => sha(s) && s !== zero) &&
            head !== source && positive(github.bot.repositoryId) && positive(github.bot.botId) && github.bot.botLogin &&
            github.store.project.provider === 'github' && github.store.project.repository === repo,
            'has an invalid candidate or repository identity. Verify the reviewed branch.');
        const run = await latest(github, branch, head);
        if (!run) return { state: 'pending' };
        const proof = { head, source, branch, tree, run: run.id, attempt: run.run_attempt };
        const commit = await github.get('commits/' + head);
        requireQuality(commit?.sha === head && commit.commit?.tree?.sha === tree &&
            Array.isArray(commit.parents) && commit.parents.length === 1 && commit.parents[0]?.sha === source,
            'does not match the reviewed tree and source. Verify the branch commit.');
        await completedJobs(github, proof);
        const ref = 'refs/heads/' + branch;
        const events = await github.pages('activity?ref=' + encodeURIComponent(ref) + '&per_page=100');
        const [event] = events;
        const pushedAt = observedCreation(event?.timestamp, push);
        requireQuality(events.length === 1 && event?.ref === ref && positive(event.id) &&
            ['branch_creation', 'push'].includes(event.activity_type) && event.before === zero && event.after === head &&
            pushedAt !== undefined &&
            event.actor?.id === github.bot.botId && event.actor.login === github.bot.botLogin &&
            await github.branchHead(branch) === head, 'does not match the original App push. Inspect the branch activity.');
        requireQuality(isDeepStrictEqual(await latest(github, branch, head), run),
            'changed during inspection. Verify the current run and attempt.');
        return { state: 'proven', proof, pushedAt };
    } catch (error) {
        return error instanceof QualityRefusal ? { state: 'refused', reason: error.message } : { state: 'pending' };
    }
}
