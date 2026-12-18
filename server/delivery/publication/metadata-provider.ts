import { assertMetadataRecheckCardsCurrent } from '../parking/metadata-recheck-cards';
import { verifyPublishedMetadataComment } from '../parking/published-metadata-comment';
import { matchingOwner } from '../intake/admitted-assignees';
import { assertMetadataBinding } from './metadata-context';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';
import { requireDeliveryAuthority } from '../harness/delivery-authority';
import { digest } from '../../store/readback-evidence';
import { checkPatchReadGuard, type PatchReadSink } from './observe-metadata-patch';

/** Current human/provider context is preserved separately from the PR body being repaired. */
export async function readMetadataScope(delivery: GitHubDelivery, job: TicketJob) {
    const repository = delivery.store.project.repository, number = Number(job.key.slice(3));
    const issue = await delivery.api(`issues/${number}`), pr = await delivery.api(`pulls/${job.pr}`);
    const comments = async (id: number) => {
        const pages = JSON.parse(await delivery.execute('gh', ['api', `repos/${repository}/issues/${id}/comments?per_page=100`, '--paginate', '--slurp'], { cwd: delivery.store.project.repo, timeout: 60000, readOnly: true }));
        if (!Array.isArray(pages) || !pages.length || pages.length > 100 || pages.some(p => !Array.isArray(p) || p.length > 100)) throw new Error('Complete bounded metadata comment scope is required');
        return pages.flat();
    };
    return { issue: { number: issue.number, title: issue.title, body: issue.body || '', labels: issue.labels || [], assignees: issue.assignees || [] },
        prLabels: pr.labels || [], issueComments: await comments(number), prComments: await comments(job.pr) };
}

export async function metadataScope(delivery: GitHubDelivery, job: TicketJob) {
    const context = await readMetadataScope(delivery, job);
    assertMetadataBinding(delivery, job);
    return context;
}

/** The bound PR and its open issue. As in delivery, a job admitted from an existing PR needs no assignee on the issue. */
export async function metadataProvider(delivery: GitHubDelivery, job: TicketJob, sink?: PatchReadSink, beforePush = false): Promise<any> {
    const checkBinding = () => assertMetadataBinding(delivery, job);
    checkPatchReadGuard(sink, checkBinding);
    const b = job.prMetadataRepair!.binding, p = await delivery.verifyPR(job, true, undefined, sink?.response), issue = await delivery.api(`issues/${Number(job.key.slice(3))}`);
    checkPatchReadGuard(sink, checkBinding);
    if (p.number !== b.pr || p.html_url !== b.url || p.state !== 'open' || p.merged_at || p.head?.sha !== (beforePush ? job.prMetadataRepair!.refresh?.previous.head : b.head) || p.head?.ref !== b.branch ||
        p.head?.repo?.full_name !== b.repository || p.base?.ref !== b.base || issue.number !== Number(b.key.slice(3)) || issue.pull_request ||
        issue.state !== 'open' || issue.html_url !== `https://github.com/${b.repository}/issues/${issue.number}` || (!job.existingPR || !!job.admittedAssignees) && !matchingOwner(job, issue.assignees))
        throw new Error('Original native metadata PR or issue changed');
    if (b.publishedPark?.suggestion && p.base?.sha !== b.publishedPark.suggestion.base)
        throw new Error('The target head changed after the supervised description was proposed');
    return p;
}

export async function metadataOwnership(delivery: GitHubDelivery, job: TicketJob, checkScope = true): Promise<void> {
    assertMetadataBinding(delivery, job);
    requireDeliveryAuthority(delivery.store, job);
    if (checkScope && job.prMetadataRepair!.scopeSha256 && digest(await metadataScope(delivery, job)) !== job.prMetadataRepair!.scopeSha256)
        throw new Error('Current metadata scope, labels or comments changed; fresh human/provider review is required');
    const published = job.prMetadataRepair!.binding.publishedPark;
    if (checkScope && published) {
        const parks = job.releasedParks?.filter(park => park.published && park.at === published.at && park.metadata?.step === published.step);
        const park = parks?.[0];
        if (parks?.length !== 1 || !park || park.metadata!.resultSha256 !== digest(job.steps[published.step]?.result))
            throw new Error('Original published metadata park and review are unavailable');
        await verifyPublishedMetadataComment(delivery, { ...job, parked: park }, published.issueUpdatedAt);
        if (published.suggestion) await assertMetadataRecheckCardsCurrent(delivery, park.metadata!.route, published.suggestion.cards);
    }
    assertMetadataBinding(delivery, job);
    requireDeliveryAuthority(delivery.store, job);
}
