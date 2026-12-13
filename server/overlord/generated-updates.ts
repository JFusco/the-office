import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import type { RepairUpdate } from '../release/repair-tip';
import { positive, repo, requireProof, sha, type TrialGitHub } from './trial-github';

type GitHub = Pick<TrialGitHub, 'get' | 'bot'>;
type Parent = { head: string; merge: string; branch: string; pr: number };

/** Only an original completed workflow in this repository qualifies. A fork, a partial
 * inventory, a newer failed attempt or an ambiguous result cannot attest this update. */
async function workflow(github: GitHub, head: string, branch: string, event: string, pr?: number) {
    const owner = (r: any) => r?.id === github.bot.repositoryId && r.full_name === repo && r.fork === false;
    const page = await github.get('actions/runs?head_sha=' + head + '&per_page=100');
    const runs = page.workflow_runs;
    requireProof(Array.isArray(runs) && runs.length > 0 && runs.length <= 100 && page.total_count === runs.length);
    // Deleted branches lose the PR list on Actions runs. Prove a unique merged association by commit too.
    if (event === 'pull_request') {
        const linked = await github.get('commits/' + head + '/pulls?per_page=100');
        requireProof(positive(pr) && Array.isArray(linked) && linked.length === 1);
        const [thisPull] = linked;
        requireProof(thisPull.number === pr && thisPull.state === 'closed' && !!thisPull.merged_at &&
            thisPull.head?.sha === head && thisPull.head.ref === branch && owner(thisPull.head.repo) &&
            thisPull.base?.ref === 'main' && owner(thisPull.base.repo));
    }
    return (file: string) => {
        const applicable = runs.filter(r => r.path === '.github/workflows/' + file + '.yml' && r.event === event &&
            r.head_branch === branch && r.head_sha === head);
        requireProof(applicable.length && applicable.every(r => positive(r.run_number) && positive(r.id) && positive(r.run_attempt) &&
            owner(r.repository) && owner(r.head_repository)) && new Set(applicable.map(r => r.run_number)).size === applicable.length);
        const [latest] = applicable.sort((a, b) => b.run_number - a.run_number);
        requireProof(latest.status === 'completed' && latest.conclusion === 'success' && latest.run_attempt === 1);
        if (event === 'pull_request') {
            const links = latest.pull_requests;
            requireProof(Array.isArray(links) && (links.length === 0 || links.length === 1 && links[0].number === pr &&
                links[0].head?.ref === branch && links[0].head.sha === head && links[0].head.repo?.id === github.bot.repositoryId &&
                links[0].base?.ref === 'main' && links[0].base.repo?.id === github.bot.repositoryId));
        }
        return latest;
    };
}

/** Git supplies the whole delta. Independently verify the App's original PR and each generated
 * successor against the merge signatures, producer workflows and the successors' PR checks. */
export async function generatedUpdates(github: GitHub, root: Parent, updates: RepairUpdate[]) {
    const same = (r: any) => r?.id === github.bot.repositoryId && r.full_name === repo;
    const origins = new Map([[root.pr, root]]);
    const operator = (u: any) => u?.login === OPERATOR_LOGIN && u.type === 'User' && positive(u.id);
    let base = root.merge;
    for (const update of updates) {
        const { merge, head, pr, branch } = update;
        const wiki = /^bot\/wiki-sync\/([1-9]\d*)$/.exec(branch);
        const source = wiki ? origins.get(Number(wiki[1])) : root;
        requireProof(source && (wiki || branch === 'bot/graphify-refresh') && sha(merge) && sha(head) && positive(pr));
        const pull = await github.get('pulls/' + pr);
        requireProof(pull.number === pr && pull.state === 'closed' && pull.merged === true && pull.merge_commit_sha === merge &&
            pull.base?.sha === base && pull.base.ref === 'main' && same(pull.base.repo) &&
            pull.head?.sha === head && pull.head.ref === branch && same(pull.head.repo) &&
            operator(pull.user) && operator(pull.merged_by) && pull.user.id === pull.merged_by.id &&
            pull.body === (wiki ? 'Automated, reviewable wiki reconciliation for merged PR #' + source.pr + '.' :
                'Automated Graphify refresh from merged Office source. The graph report identifies the source revision.'));
        const receipt = await github.get('commits/' + merge);
        requireProof(receipt.sha === merge && receipt.commit?.verification?.verified === true &&
            receipt.commit.verification.reason === 'valid' && receipt.committer?.login === 'web-flow' &&
            receipt.author?.id === pull.merged_by.id && receipt.parents?.length === 2 &&
            receipt.parents[0]?.sha === base && receipt.parents[1]?.sha === head);
        const checks = await workflow(github, head, branch, 'pull_request', pr);
        for (const file of ['commitlint', 'quality', 'wiki-check']) checks(file);
        const producer = wiki ? (await workflow(github, source.head, source.branch, 'pull_request', source.pr))('wiki-sync') :
            (await workflow(github, root.merge, 'main', 'push'))('graphify-refresh');
        const opened = Date.parse(pull.created_at), completed = Date.parse(producer.updated_at);
        requireProof(Date.parse(producer.created_at) <= opened && opened <= completed && update.committedAt <= completed);
        if (!wiki) origins.set(pr, update);
        base = merge;
    }
}
