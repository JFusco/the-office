import { positive, repo, requireProof, sha, type TrialGitHub } from './trial-github';

interface Candidate {
    pr: number; branch: string; head: string; base: string; botAuthor: boolean;
}

const workflows = {
    'quality.yml': ['verification scope', 'build', 'unit tests (macOS)', 'quality'],
    'wiki-check.yml': ['check'],
    'commitlint.yml': ['commitlint'],
};

function testedRevision(steps: unknown, name: string, pr: number) {
    requireProof(Array.isArray(steps));
    const prefix = name + ' for PR ' + pr + ' at ';
    const matches = steps.filter(step => typeof step?.name === 'string' &&
        (step.name === name || step.name.startsWith(name + ' for PR ')));
    const step = matches[0];
    requireProof(matches.length === 1 && step.conclusion === 'success' && step.name.startsWith(prefix));
    const revision = step.name.slice(prefix.length);
    requireProof(sha(revision));
    return revision;
}

/** Only the newest matching PR execution counts. Quality's final green job alone can mean the full gate was skipped. */
async function requiredRuns(github: TrialGitHub, candidate: Candidate) {
    const { head, base, branch, pr } = candidate;
    const inventory = await github.get('actions/runs?event=pull_request&head_sha=' + head + '&per_page=100');
    const runs = inventory.workflow_runs;
    requireProof(Array.isArray(runs) && runs.length === inventory.total_count && runs.length <= 100 &&
        runs.every(run => positive(run.id) && positive(run.run_number) && positive(run.run_attempt) &&
            run.event === 'pull_request' && run.head_sha === head && run.repository?.id === github.bot.repositoryId));
    let quality: { qualityRun: number; attempt: number; testedCommit: string; testedTree: string } | undefined;
    for (const [path, names] of Object.entries(workflows)) {
        const matches = runs.filter(r => r.path === '.github/workflows/' + path)
            .sort((a, b) => b.run_number - a.run_number);
        const run = matches[0], pull = run?.pull_requests?.[0];
        const skipLint = path === 'commitlint.yml' && candidate.botAuthor;
        requireProof(run && run.run_number !== matches[1]?.run_number && run.status === 'completed' &&
            (run.conclusion === 'success' || skipLint && run.conclusion === 'skipped') &&
            run.head_repository?.id === github.bot.repositoryId && run.head_branch === branch &&
            run.pull_requests.length === 1 && pull.number === pr && pull.head?.ref === branch && pull.head.sha === head &&
            pull.head.repo?.id === github.bot.repositoryId && pull.base?.repo?.id === github.bot.repositoryId &&
            pull.base.ref === 'main' && pull.base.sha === base);
        const result = await github.get('actions/runs/' + run.id + '/attempts/' + run.run_attempt + '/jobs?per_page=100');
        requireProof(Array.isArray(result.jobs) && result.jobs.length === result.total_count && result.total_count === names.length &&
            names.every(name => result.jobs.filter((job: any) => job.name === name && job.run_id === run.id &&
                job.run_attempt === run.run_attempt && job.head_sha === head && job.status === 'completed' &&
                (job.conclusion === 'success' || skipLint && job.conclusion === 'skipped')).length === 1));
        if (path === 'quality.yml') {
            const steps = (name: string) => result.jobs.find((job: { name: string }) => job.name === name).steps;
            const revision = testedRevision(steps('build'), 'Run pnpm build', pr);
            requireProof(testedRevision(steps('unit tests (macOS)'), 'Run pnpm test', pr) === revision);
            const commit = await github.get('commits/' + revision);
            requireProof(commit.sha === revision && revision !== base && revision !== head && sha(commit.commit?.tree?.sha) &&
                Array.isArray(commit.parents) && commit.parents.length === 2 &&
                commit.parents[0]?.sha === base && commit.parents[1]?.sha === head);
            quality = { qualityRun: run.id, attempt: run.run_attempt, testedCommit: revision, testedTree: commit.commit.tree.sha };
        }
    }
    requireProof(quality);
    return quality;
}

const query = `query($owner:String!, $name:String!, $number:Int!) {
    repository(owner:$owner,name:$name) {
        databaseId pullRequest(number:$number) {
            headRefOid headRefName baseRefOid baseRefName state isDraft mergeable mergeStateStatus autoMergeRequest { enabledAt }
            reviewDecision latestReviews(first:100) { nodes { state } pageInfo { hasNextPage } }
            reviewThreads(first:100) { nodes { isResolved } pageInfo { hasNextPage } }
            commits(last:1) { nodes { commit { oid statusCheckRollup { state } } } }
        }
    }
}`;

/** The supervised review is pinned separately. Also enforce the provider's live review, check and merge constraints. */
export async function beforeMerge(github: TrialGitHub, candidate: Candidate) {
    const quality = await requiredRuns(github, candidate);
    const [owner, name] = repo.split('/');
    const graph = await github.read('graphql', ['-f', 'query=' + query, '-f', 'owner=' + owner, '-f', 'name=' + name,
        '-F', 'number=' + candidate.pr]);
    const repository = graph.data?.repository, pull = repository?.pullRequest;
    const commit = pull?.commits?.nodes?.[0]?.commit;
    requireProof(!graph.errors?.length && repository?.databaseId === github.bot.repositoryId &&
        pull?.headRefOid === candidate.head && pull.headRefName === candidate.branch && pull.baseRefOid === candidate.base &&
        pull.baseRefName === 'main' && pull.state === 'OPEN' && pull.isDraft === false && pull.autoMergeRequest === null &&
        pull.mergeable === 'MERGEABLE' && pull.mergeStateStatus === 'CLEAN' &&
        (pull.reviewDecision === null || pull.reviewDecision === 'APPROVED') &&
        pull.latestReviews?.pageInfo?.hasNextPage === false && Array.isArray(pull.latestReviews.nodes) &&
        pull.latestReviews.nodes.every((r: any) => ['APPROVED', 'COMMENTED', 'DISMISSED'].includes(r.state)) &&
        pull.reviewThreads?.pageInfo?.hasNextPage === false && Array.isArray(pull.reviewThreads.nodes) &&
        pull.reviewThreads.nodes.every((thread: any) => thread.isResolved === true) &&
        commit?.oid === candidate.head && commit.statusCheckRollup?.state === 'SUCCESS');
    return quality;
}
