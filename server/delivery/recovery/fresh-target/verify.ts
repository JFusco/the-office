import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { historicalEffects } from '../attributed-writer/effect-history';
import { original } from '../attributed-writer/original';
import { artifact, digest } from '../../../store/readback-evidence';
import { retiredStageClaim } from '../published-target/retired-claim';
import { snapshotArtifacts } from '../stale-draft/evidence';
import { releaseIdentity } from '../../../office/release-identity';
import { DATA, ROOT } from '../../../office/config';
import { offlineNativeEvidence } from '../../../workers/worker-completion';
import { requireDeliveryAuthority } from '../../harness/delivery-authority';
import { hasStatusWriteReceipt } from '../../board/status-write-receipt';
import { currentAssignment } from '../../../workers/assignment-context';
import { originalGit } from '../../publication/original-git';
import { FreshTargetPRPending, publicationRuntimeHash } from '../../publication/read-command';
import { remoteRefs } from '../../publication/marker-publication';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { publishedOwnership } from '../published-target/ownership';
import { assertDraftLane, draftLaneReceipt } from '../unsent-draft/facts';
import { clearSessions, freshRequirements, localAuthority, originalEvidence, requiredChecks } from './guards';
import { originalPush, verifiedFreshPush } from './push';
import { freshSubject } from './eligibility';
import { claimedFreshTarget } from './stage';

export function checkFreshTarget(delivery: GitHubDelivery, job: TicketJob, allowedEffect?: string) {
    const { store } = delivery, episode = job.freshTarget!, { input } = episode;
    const claim = currentAssignment()?.claim;
    if (claim?.work.kind === 'delivery') {
        requireDeliveryAuthority(store, job);
        if (!claimedFreshTarget(job, claim.id)) throw new Error('The claimed fresh target disposition changed');
    }
    localAuthority(store, job, allowedEffect);
    clearSessions(store, job, delivery.sessionBridge);
    const live = releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: publicationRuntimeHash() });
    if (live.status !== 'verified' || live.commit !== input.release || live.hash !== episode.loadedHash)
        throw new Error('The serving release no longer matches the fresh target grant');
    const history = originalEvidence(store, job, input.worker, input.published);
    if (episode.id !== digest(input) || freshSubject(store, job, input) !== 'accessibility' ||
        episode.project !== store.project.id || episode.repository !== store.project.repository || episode.targetBranch !== store.project.target ||
        episode.branch !== job.branch || episode.worktree !== job.worktree || job.head !== (episode.integrated || input.published))
        throw new Error('The original fresh target subject, branch or worktree changed');
    if (episode.history !== digest(job.steps.slice(0, episode.historyLength)) ||
        digest({admission:job.admission,assignees:job.admittedAssignees,decisions:job.decisions,skipped:job.skippedStages}) !== original.admission)
        throw new Error('Original admission, decisions or stage history changed');
    if (episode.requirements !== freshRequirements(store, job) || digest(episode.checks) !== digest(requiredChecks(store, job)))
        throw new Error('Original approach or effective repository checks changed');
    if (history.worker !== episode.originalWorker || history.checks !== episode.originalChecks)
        throw new Error('Original completed worker or historical check seals changed');
    if (digest(job.writerRestarts) !== original.restarts || digest(job.repairRelease) !== original.grant)
        throw new Error('Historical restarts or the original grant changed');
    if (digest(job.stop) !== digest(episode.originalStop) || digest([job.stop,job.detail]) !== input.stopSha256)
        throw new Error('Original stopped-update disposition changed');
    if (job.stoppedCard?.id !== episode.card.id || digest(job.stoppedCard.route) !== digest(episode.card.route) ||
        job.stoppedCard.humanMoved || (!episode.returned && digest(job.stoppedCard) !== digest(episode.card)))
        throw new Error('Original stopped card changed');
    if (episode.returned) {
        const route=episode.card.route!, id='harness:'+job.id+':stopped-card:'+episode.card.id+':return';
        const effect=store.getEffect(id);
        if (episode.returned!==id || effect?.status!=='verified' || !effect.dispatchedAt ||
            !hasStatusWriteReceipt(effect.receipt,{project:route.project,item:route.item,field:route.field,option:route.source},id))
            throw new Error('The verified original card return changed');
    }
    if (episode.push) originalPush(store,job);
    const subsequent = new Set<string>();
    if (episode.push && episode.integrated) subsequent.add('harness:' + job.id + ':push:' + episode.integrated);
    if (episode.verifiedPush) subsequent.add('harness:' + job.id + ':stopped-card:' + episode.card.id + ':return');
    if (episode.returned) subsequent.add('harness:' + job.id + ':draft:' + episode.integrated + ':in-review:lane:' + episode.card.route!.item);
    historicalEffects(store, job, subsequent);
    const accepted = [episode.writer, episode.review, episode.validation].filter(x => !!x);
    if (job.steps.length !== episode.historyLength + accepted.length) throw new Error('Unexpected stage on the original delivery');
    for (const [offset, receipt] of accepted.entries()) {
        const step = job.steps[receipt.index];
        const stage = receipt === episode.writer ? 'update-base' : receipt === episode.review ? 'review' : 'validate';
        const claim = receipt === episode.writer ? episode.writerClaim : receipt === episode.review ? episode.reviewClaim : episode.validationClaim;
        const workers = store.state.workLog?.filter(w => w.id === receipt.worker) || [];
        const work = workers[0];
        if (!step || step.stage !== stage || step.result.commit !== episode.integrated || workers.length !== 1 ||
            work.claimId !== claim || !receipt.workerDigest || receipt.workerDigest !== digest(work))
            throw new Error('The accepted stage or its original completed worker changed');
        retiredStageClaim(store,job,stage,claim);
        if (receipt === episode.writer) {
            if (!receipt.native || receipt.native !== digest(offlineNativeEvidence(store, work, job.worktree).file))
                throw new Error('Fresh native execution evidence changed');
        }
        if (!step || receipt.index !== episode.historyLength + offset || receipt.worker !== step.workerId || receipt.digest !== step.nativeResultSha256 ||
            receipt.digest !== digest(step.result) || !receipt.files.length ||
            digest(receipt.files) !== digest(snapshotArtifacts(receipt.files.map(f => artifact(store, f.path)))))
            throw new Error('The accepted native step or its check evidence changed');
    }
}

export async function verifyFreshTarget(delivery: GitHubDelivery, job: TicketJob, candidate?: string,
    publication: 'original' | 'sent' | 'published' = 'original', allowedEffect?: string) {
    const { store, execute } = delivery, episode = job.freshTarget!, { input } = episode;
    await delivery.sessionBridge?.refresh();
    checkFreshTarget(delivery, job, allowedEffect);
    const { pr, fingerprint } = await publishedOwnership(store, job, execute, input.owner);
    const allowed = publication === 'original' ? [input.published] : publication === 'published' ? [episode.integrated] : [input.published, episode.integrated];
    const stalePublication = publication === 'published' && episode.phase === 'publish' && pr.head.sha === input.published;
    if (fingerprint !== episode.ownership || !(allowed.includes(pr.head.sha) || stalePublication) || ![input.snapshot, input.target].includes(pr.base.sha))
        throw new Error('Original PR, target or human ownership changed');
    const head = candidate || episode.integrated || input.retained, git = originalGit(execute, job.worktree);
    await verifyRepairCandidate(store.project, { ...job, head }, execute);
    if ((await git(['show', '-s', '--format=%P', input.retained, '--'])).trim() !== input.published + ' ' + input.checkedTarget)
        throw new Error('The retained merge parents changed');
    if (head !== input.retained && (await git(['show', '-s', '--format=%P', head, '--'])).trim() !== input.retained + ' ' + input.target)
        throw new Error('The new integration must have the exact retained and fresh target parents');
    await git(['cat-file', '-e', input.target + '^{commit}']);
    const refs = await remoteRefs(execute, job, store.project.target);
    if (refs.target !== input.target || refs.candidate !== (publication === 'original' ? input.published : episode.integrated)) throw new Error('Live source or target moved');
    if (!episode.verifiedPush) {
        if (draftLaneReceipt(store, job, false).revision !== episode.revision) throw new Error('Original Block receipt changed');
        await assertDraftLane(store, job, execute, false);
    }
    checkFreshTarget(delivery, job, allowedEffect);
    if (!currentAssignment()?.claim) throw new Error('Original scheduled authority is required');
    if (stalePublication) {
        verifiedFreshPush(store, job);
        throw new FreshTargetPRPending(`PR #${job.pr} still reports its original head after the verified push`);
    }
}
