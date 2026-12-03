import { resolve } from 'node:path';
import { harnessValidate } from '../../harness/validate-stage';
import { officeQAEvidenceGap } from '../../../qa/report-evidence';
import { ResultSchema } from '../../../workers/agents';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { snapshotArtifacts } from '../stale-draft/evidence';
import { artifact, digest } from '../../../store/readback-evidence';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import { checkFreshTarget, verifyFreshTarget } from './verify';

export async function validateFreshTarget(delivery: GitHubDelivery, job: TicketJob, claim: string) {
    const { store } = delivery, episode = job.freshTarget!, root = resolve(store.dataRoot, 'ticket-work', job.id);
    await verifyFreshTarget(delivery, job);
    const harness = await harnessValidate(delivery, job, root);
    const result = harness ?? await delivery.engine.agents.run('qa', 'Validate the reviewed head ' + job.head + ' under the approved approach ' + JSON.stringify(job.approach),
        ResultSchema, { ticket: job.key, requestId: job.id, stage: 'github-validate', cwd: job.worktree, artifactsRoot: root, officeQA: true });
    const records = store.state.workLog?.filter(w => w.claimId === claim && w.stage === (harness ? 'harness-validate' : 'github-validate')) || [];
    const worker = records[0];
    if (records.length !== 1 || worker.status !== 'completed' || result.outcome !== 'passed' || result.commit !== job.head ||
        result.worktree !== job.worktree || result.branch !== job.branch || result.prId !== job.pr ||
        result.receipts.some(r => !r.verified || r.uncertain) ||
        !harness && officeQAEvidenceGap(result, { key: job.key, head: job.head, stage: 'github-validate', approach: job.approach }, root))
        throw new Error('Independent validation did not verify the integrated head');
    const proof = harness ? undefined : continuationWorkerProof(store, job, worker, false, job.worktree);
    if (proof && digest(proof.result) !== digest(result)) throw new Error('Native validation result changed');
    const files = snapshotArtifacts([...(proof?.files || []), ...result.evidence.map(item => artifact(store, item.path))]);
    await verifyFreshTarget(delivery, job);
    store.transaction(() => {
        checkFreshTarget(delivery, job);
        if (claim !== episode.currentClaim || episode.phase !== 'validate' || !files.length ||
            digest(files) !== digest(snapshotArtifacts(files.map(f => artifact(store, f.path))))) throw new Error('Validation claim or evidence changed');
        const nativeResultSha256 = digest(result);
        episode.validation = { index: job.steps.length, worker: worker.id, workerDigest: digest(worker), digest: nativeResultSha256, files };
        job.steps.push({ stage: job.stage, result, workerId: worker.id, nativeResultSha256 });
        job.stage = 'draft';
        episode.phase = 'publish';
        delete episode.currentClaim;
    });
}
