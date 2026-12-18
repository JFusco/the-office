import { reselectCorrection } from './reselect-correction';
import { activeEffectId } from '../harness/effect';
import { queueConflictCorrection } from './refresh-correction';
import { z } from 'zod';
import type { TicketJob } from '../../../src/shared';
import { digest } from '../../store/readback-evidence';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { deliveryEffectsSettled } from '../recovery/delivery-effects-settled';
import { savedMetadataAssessment } from './metadata-assessment';
import { metadataClaim } from './metadata-claim';
import { metadataOwnership, metadataProvider, metadataScope } from './metadata-provider';
import { metadataWorkspace } from './metadata-workspace';
import { lintPRContent, PRContentRejected } from './pr-body';
import { CLOSING_LINK_QUERY } from './closing-link-query';

const sha = z.string().regex(/^[a-f0-9]{64}$/);
const selection = z.strictObject({ jobId: z.string().min(1), repairId: z.string().min(1), contentSha256: sha, scopeSha256: sha });

function unpublished(delivery: GitHubDelivery, job: TicketJob, input: z.infer<typeof selection>) {
    const { store } = delivery, r = job.prMetadataRepair, last = job.steps.at(-1);
    if (!r || r.id !== input.repairId || job.id !== input.jobId || job.stage !== 'prepare-pr' ||
        r.origin !== 'lead-pr' || r.phase !== 'assessment' || r.original || r.binding.attestation || r.binding.publishedPark ||
        job.parked || r.review || r.publishedAfterStep !== undefined || last?.stage !== 'lead-pr' ||
        last.result.commit !== job.head || last.result.prId !== job.pr || !['blocked', 'failed'].includes(last.result.outcome) ||
        job.releasedParks?.some(p => p.metadata?.step === job.steps.length - 1 && p.metadata.resultSha256 === digest(last.result)) ||
        !r.binding.findingIds.length || !r.binding.findingIds.every(id => last.result.findings.some(f => f.id === id && f.status === 'open')) ||
        delivery.jobs.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        !assessDeliveryEligibility(store, job).eligible || !deliveryEffectsSettled(store, job.id) ||
        store.getEffect('harness:' + job.id + ':pr-metadata:' + r.id))
        throw Error('Only one stopped unpublished Lead assessment with settled delivery effects can be corrected');
    const saved = savedMetadataAssessment(delivery, job);
    if (saved.outcome !== 'repair' || [r.binding.beforeSha256, saved.proposalSha256].includes(input.contentSha256))
        throw Error('The correction must differ from the old metadata and the rejected proposal');
    return saved;
}

/** Pin what the operator inspected, including comments added since the failed assessment. No provider mutation. */
export function queueCorrectedMetadata(delivery: GitHubDelivery, key: string, head: string, value: unknown) {
    const input = selection.parse(value);
    const job = delivery.jobs.find(j => j.id === input.jobId && j.key === key && j.head === head);
    if (!job || job.status !== 'blocked') throw Error('Exact blocked preparation required');
    if (job.stage === 'lead-pr') return reselectCorrection(delivery, job, input);
    if (job.stage === 'draft') return queueConflictCorrection(delivery, job, input);
    unpublished(delivery, job, input);
    delivery.store.transaction(() => {
        job.prMetadataRepair!.correction = input;
        job.status = 'queued';
        job.detail = 'Verify operator-selected PR metadata against the original rejected assessment before fresh Lead review.';
        delivery.store.emit('pr-correction-requested', job.detail, 'pm', key);
    });
}

/** Re-read the exact selection for preparation, independent review and guarded merge. */
export async function readCorrection(delivery: GitHubDelivery, job: TicketJob, beforePush = false) {
    const r = job.prMetadataRepair!, input = selection.parse(r.correction), b = r.binding;
    if (beforePush && (!r.refresh || job.stage !== 'draft' || r.phase !== 'review')) throw Error('Expected a corrected conflict draft');
    const expected = beforePush ? r.refresh!.previous.head : b.head;
    if (input.jobId !== job.id || input.repairId !== r.id)
        throw Error('Corrected PR scope or selection changed');
    const [owner, name] = b.repository.split('/');
    const result = JSON.parse(await delivery.execute('gh', ['api', 'graphql', '--input', '-'], {
        cwd: delivery.store.project.repo, input: JSON.stringify({ query: CLOSING_LINK_QUERY, variables: { owner, name, number: b.pr } }),
        readOnly: true, timeout: 60000,
    }));
    const native = result.data?.repository?.pullRequest, links = native?.closingIssuesReferences;
    if (result.errors?.length || native?.number !== b.pr || native.headRefOid !== expected || links?.pageInfo?.hasNextPage !== false ||
        !Array.isArray(links.nodes) || links.nodes.length !== 1 || links.nodes[0]?.url !== 'https://github.com/' + b.repository + '/issues/' + Number(job.key.slice(3)))
        throw Error('Corrected metadata needs the original native closing link');
    await metadataProvider(delivery, job, undefined, beforePush);
    if (digest(await metadataScope(delivery, job)) !== input.scopeSha256) throw Error('Corrected PR scope changed');
    const pr = await delivery.api(`pulls/${b.pr}`), content = { title: pr.title, body: pr.body };
    if (pr.number !== b.pr || pr.html_url !== b.url || pr.state !== 'open' || pr.merged_at || pr.draft !== false ||
        pr.head?.sha !== expected || pr.head?.ref !== b.branch || pr.head?.repo?.full_name !== b.repository ||
        pr.base?.ref !== b.base || pr.base?.repo?.full_name !== b.repository || !content.title || !content.body ||
        b.staleDescription && content.body === b.before.body || digest(content) !== input.contentSha256)
        throw Error('Corrected PR content or identity changed');
    await metadataOwnership(delivery, job, false);
    // assertMetadataBinding in metadataOwnership validates the current undispatched merge intent.
    const id = activeEffectId(delivery.store, 'harness:' + job.id + ':push:' + job.head);
    const push = beforePush && delivery.store.getEffect<{ head: string; branch: string }>(id);
    const own = push && push.operation === 'git-push' && push.status === 'prepared' && !push.dispatchedAt &&
        push.payload.head === job.head && push.payload.branch === job.branch ? id : job.mergeIntentId;
    if (delivery.jobs.filter(j => j.key === job.key && j.status !== 'cancelled').length !== 1 ||
        !deliveryEffectsSettled(delivery.store, job.id, own ? new Set([own]) : undefined))
        throw Error('Corrected delivery has competing work or unsettled effects');
    if (job.prMetadataRepair !== r || digest(r.correction) !== digest(input))
        throw Error('Corrected PR content or identity changed');
    return content;
}

/** Return a newly verified repair for preparation to advance after saving its evidence. */
export async function verifyCorrection(delivery: GitHubDelivery, job: TicketJob) {
    const r = job.prMetadataRepair!, input = selection.parse(r.correction), claim = structuredClone(metadataClaim(delivery, job));
    if (r.phase === 'review' || r.phase === 'done') {
        const original = digest(r);
        savedMetadataAssessment(delivery, job);
        await readCorrection(delivery, job);
        metadataClaim(delivery, job, claim);
        if (digest(r) !== original) throw Error('Correction changed during recheck');
        return;
    }
    const saved = unpublished(delivery, job, input), proof = digest(r);
    const cwd = await metadataWorkspace(delivery, job), issue = Number(job.key.slice(3));
    try {
        await lintPRContent(delivery.execute, cwd, { ...saved.selected!, source: 'developer' }, issue);
        throw Error('The selected assessment passed repository lint');
    } catch (err) {
        if (!(err instanceof PRContentRejected && err.source === 'repository-lint')) throw err;
    }
    const content = await readCorrection(delivery, job);
    await lintPRContent(delivery.execute, cwd, { ...content, source: 'developer' }, issue);
    await metadataWorkspace(delivery, job);
    await readCorrection(delivery, job);
    metadataClaim(delivery, job, claim);
    unpublished(delivery, job, input);
    if (job.prMetadataRepair !== r || digest(r) !== proof) throw Error('Original correction changed during verification');
    return r;
}
