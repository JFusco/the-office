import { assertCandidateScope } from '../../initiative/candidate';
import { harnessStageResult, receipt } from '../harness/stage-result';
import { promoteReady } from './ready-pr';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { StageResult, TicketJob } from '../../../src/shared';
import { assertMetadataBinding, metadataAppliesToHead } from './metadata-context';
import { assessPRMetadata } from './metadata-assessment';
import { verifyCorrection } from './corrected-metadata';
import { publishMetadata } from './publish-metadata';
import { staleRefreshRefusal } from './stale-description-proof';

/**
 * Model-free `prepare-pr` for an open PR on the target branch with no dependent PRs.
 * Returns null for stacked/retarget/reopen cases, which keep the guarded metadata worker.
 */
export async function harnessPrepare(delivery: GitHubDelivery, job: TicketJob, root: string, readyChecks: boolean): Promise<StageResult | null> {
    const { store, execute } = delivery;
    const metadata = metadataAppliesToHead(store, job);
    assertCandidateScope(store,job);
    if (metadata) assertMetadataBinding(delivery, job);
    const p = await delivery.api(`pulls/${job.pr}`);
    if (p.state !== 'open' || p.base?.ref !== store.project.target) {
        if (metadata || job.improvementId?.startsWith('employee-')) throw new Error('Admitted recovery cannot fall through to an unsupported preparation worker');
        return null;
    }
    const pages = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/pulls?state=open&base=${encodeURIComponent(p.head.ref)}&per_page=100`, '--paginate', '--slurp'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
    if (!Array.isArray(pages) || pages.some(page => !Array.isArray(page)))
        throw new Error('Dependent PR coverage is incomplete');
    if (pages.flat().length) {
        if (metadata || job.improvementId?.startsWith('employee-')) throw new Error('Dependent PRs block the admitted preparation; no general worker');
        return null;
    }
    if (p.head?.sha !== job.head)
        throw new Error('PR head changed during preparation');
    let newlyVerifiedCorrection: TicketJob['prMetadataRepair'];
    if (metadata) {
        const r = job.prMetadataRepair!;
        if (r.origin === 'original-recovery' && (!r.assessment || r.phase === 'assessment'))
            throw new Error('Original metadata recovery requires its completed validated assessment; no new model');
        if (r.phase === 'blocked') throw new Error(r.assessment && r.assessment.outcome !== 'blocked' && staleRefreshRefusal(r.binding, r.assessment.selected) || r.assessment?.summary || 'Metadata assessment is blocked');
        if (r.correction) {
            if (p.draft !== false) throw Error('Corrected PR must already be ready');
            newlyVerifiedCorrection = await verifyCorrection(delivery, job);
        } else {
            if (r.phase === 'assessment') await assessPRMetadata(delivery, job, root);
            await publishMetadata(delivery, job);
        }
    }
    const action = !p.draft ? 'already-ready' : readyChecks ? await promoteReady(store, execute, delivery.jobs, job) : 'left-draft';
    const summary = action === 'promoted' ? `PR #${job.pr} marked ready for review.` : action === 'already-ready' ? `PR #${job.pr} already ready; no write.` : `PR #${job.pr} left as draft until current-head review and checks are recorded.`;
    const result = harnessStageResult(job, root, {
        stage: 'prepare-pr', commit: job.head, summary,
        receipts: action === 'promoted' ? [receipt('pr-ready', 'github-pr-ready', p.html_url, 'Ready state read back')] : [],
        evidence: { pr: job.pr, action, base: p.base.ref, dependents: 0, ...(metadata ? { metadataAttempt: job.prMetadataRepair!.id, metadataPhase: newlyVerifiedCorrection ? 'review' : job.prMetadataRepair!.phase } : {}) },
    });
    if (newlyVerifiedCorrection) {
        newlyVerifiedCorrection.phase = 'review';
        newlyVerifiedCorrection.publishedAfterStep = job.steps.length;
        delete job.reviewContext;
        delete job.reviewInputSha256;
        delete job.lastPRFingerprint;
    }
    return result;
}
