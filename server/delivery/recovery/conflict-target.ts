import type { TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';

const query = `query($owner:String!,$name:String!,$number:Int!,$ref:String!){
  repository(owner:$owner,name:$name){
    ref(qualifiedName:$ref){target{oid}}
    pullRequest(number:$number){
      number url state isDraft headRefOid headRefName baseRefOid baseRefName mergeable mergeStateStatus
      baseRef{target{oid}} headRepository{nameWithOwner} baseRepository{nameWithOwner}
    }
  }
}`;
type Pull = { number: number; html_url: string; state: string; merged_at: string | null; draft: boolean;
    mergeable: boolean | null; mergeable_state: string;
    head: { sha: string; ref: string; repo?: { full_name: string } };
    base: { sha: string; ref: string; repo?: { full_name: string } } };

/** Only for local salvage. A conflicted PR can retain its historical base after the branch advances. */
export async function verifyConflictTarget(delivery: GitHubDelivery, job: TicketJob, pr: Pull, target: string) {
    const { project } = delivery.store, repo = project.repository, recorded = pr.base.sha;
    if (recorded === target) return;
    if (!/^[a-f0-9]{40}$/.test(recorded) || !/^[a-f0-9]{40}$/.test(target) || pr.number !== job.pr ||
        pr.html_url !== job.prUrl || pr.html_url !== 'https://github.com/' + repo + '/pull/' + job.pr ||
        pr.state !== 'open' || pr.merged_at !== null || pr.draft !== false || pr.mergeable !== false || pr.mergeable_state !== 'dirty' ||
        pr.head.repo?.full_name !== repo || pr.base.repo?.full_name !== repo || pr.head.ref !== job.branch ||
        pr.head.sha !== job.head || pr.base.ref !== project.target) throw Error('Exact open conflict required');
    const comparison = await delivery.api('compare/' + recorded + '...' + target);
    if (comparison.status !== 'ahead' || comparison.behind_by !== 0 || !Number.isSafeInteger(comparison.ahead_by) ||
        comparison.ahead_by < 1 || comparison.base_commit?.sha !== recorded || comparison.merge_base_commit?.sha !== recorded)
        throw Error('The recorded base must be an ancestor of the target');
    const [owner, name] = repo.split('/');
    const raw = JSON.parse(await delivery.execute('gh', ['api','graphql','--input','-'], {
        cwd: project.repo, timeout: 60000, readOnly: true,
        input: JSON.stringify({ query, variables: { owner, name, number: job.pr, ref: 'refs/heads/' + project.target } }),
    }));
    const repository = raw.data?.repository, pull = repository?.pullRequest;
    if (raw.errors || repository?.ref?.target?.oid !== target || pull?.baseRef?.target?.oid !== target ||
        pull.number !== job.pr || pull.url !== job.prUrl || pull.state !== 'OPEN' || pull.isDraft !== false ||
        pull.headRefOid !== job.head || pull.headRefName !== job.branch || pull.baseRefOid !== recorded ||
        pull.baseRefName !== project.target || pull.headRepository?.nameWithOwner !== repo || pull.baseRepository?.nameWithOwner !== repo ||
        pull.mergeable !== 'CONFLICTING' || pull.mergeStateStatus !== 'DIRTY')
        throw Error('The live target or conflict changed during read-back');
}
