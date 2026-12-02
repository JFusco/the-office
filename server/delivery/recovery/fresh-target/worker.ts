import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, StageResult } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { artifact, digest } from '../../../store/readback-evidence';
import { completedExecution, offlineNativeEvidence } from '../../../workers/worker-completion';
import { ResultSchema } from '../../../workers/agents';
import { continuationWorkerProof, assertContinuationWorker } from '../implementation/continuation-evidence';
import { retiredStageClaim } from '../published-target/retired-claim';
import { findingsBlock } from '../../findings/advisory';
import { snapshotArtifacts } from '../stale-draft/evidence';
import { terminalCheckCount } from '../superseded-base/historical-checks';
import { checkFreshTarget, verifyFreshTarget } from './verify';

export async function freshWorker(delivery: GitHubDelivery, job: TicketJob, claim: string, first: boolean) {
    const { store } = delivery, episode = job.freshTarget!, writer = episode.phase === 'writer', role = writer ? 'developer' : 'lead';
    const original = writer ? episode.writerClaim! : episode.reviewClaim!;
    const root = resolve(store.dataRoot, 'ticket-work', job.id);
    let returned: StageResult | undefined;
    if (first) {
        await verifyFreshTarget(delivery, job);
        const checks = JSON.stringify(episode.checks);
        const task = writer
            ? 'Merge exactly ' + episode.input.target + ' into the clean retained HEAD ' + episode.input.retained + ' on ' + job.branch + '. Preserve the two ordered parents. Run each exact command ' + checks + ' through exec_command in this checkout. For each distinct bound output file run git rev-parse HEAD && COMMAND > \'FILE\' 2>&1 && shasum -a 256 < \'FILE\' && git rev-parse HEAD. Return checks evidence whose summary is the literal command and path is the full output path. Leave provider and board writes to the harness.'
            : 'Independently review the integrated head ' + episode.integrated + ' with parents ' + episode.input.retained + ' and ' + episode.input.target + '. Inspect its changes and every sealed exact-head check. Cite the same literal commands, SHA and output paths in your verdict: ' + JSON.stringify(job.steps[episode.writer!.index].result.evidence);
        returned = await delivery.engine.agents.run(role, task, ResultSchema, {
            ticket: job.key, requestId: job.id, stage: 'github-' + job.stage,
            cwd: job.worktree, artifactsRoot: root, readOnly: !writer, timeout: 3600000
        });
    } else {
        retiredStageClaim(store, job, job.stage, original);
    }
    const workers = store.state.workLog?.filter(w => w.claimId === original) || [], work = workers[0];
    if (workers.length !== 1 || work.role !== role || work.stage !== 'github-' + job.stage || work.status !== 'completed' ||
        work.executionStatus !== 'completed' || !completedExecution(store, work) || work.id === episode.input.worker || work.claimId === episode.input.claim)
        throw new Error('An exact unique completed fresh worker is required');
    const proof = continuationWorkerProof(store, job, work, !writer, job.worktree, 'delivery', 'fresh-target');
    const result: StageResult = ResultSchema.parse(proof.result);
    if (!isDeepStrictEqual(result, proof.result) || returned && !isDeepStrictEqual(result, returned) || result.outcome !== 'passed' ||
        !result.summary.trim() || result.prId !== job.pr || result.branch !== job.branch || result.worktree !== job.worktree || result.paidRuns ||
        result.prerequisites?.length || result.resolution || result.receipts.some(r => !r.verified || r.uncertain) ||
        findingsBlock(store, result.findings, f => f.status === 'open') || !/^[a-f0-9]{40}$/.test(result.commit) ||
        (writer ? [episode.input.published, episode.input.retained, episode.input.target].includes(result.commit) : result.commit !== episode.integrated))
        throw new Error('A passing native verdict on the exact fresh integration is required');
    if (!writer) proof.files.push(artifact(store, resolve(store.dataRoot, 'sessions', work.id, 'execution-completion.json')));
    const native = writer ? offlineNativeEvidence(store, work, job.worktree, undefined, true) : undefined;
    const files = episode.checks.map(command => {
        const hits = result.evidence.filter(v => v.kind === 'checks' && v.summary === command && v.commit === result.commit);
        if (hits.length !== 1) throw new Error('A unique sealed output is required for ' + command);
        const file = artifact(store, hits[0].path);
        if (native && terminalCheckCount(native, job.worktree, result.commit, [file], [command.split(' ')], true) !== 1)
            throw new Error('Missing native exact-head command execution for ' + command);
        const admitted = !writer && job.steps[episode.writer!.index].result.evidence.find(item =>
            item.kind === 'checks' && item.summary === command && item.commit === result.commit);
        if (!writer && (!admitted || admitted.path !== file.path ||
            !episode.writer!.files.some(f => isDeepStrictEqual(f, snapshotArtifacts([file])[0]))))
            throw new Error('Review must cite the original sealed writer output');
        return file;
    });
    if (new Set(files.map(f => f.path)).size !== files.length) throw new Error('Each command requires a distinct sealed file');
    await verifyFreshTarget(delivery, job, result.commit);
    store.transaction(() => {
        checkFreshTarget(delivery, job);
        if (episode.currentClaim !== claim || (writer ? episode.writer : episode.review)) throw new Error('Fresh worker claim changed');
        assertContinuationWorker(store, proof, job);
        if (native && digest(native.file) !== digest(offlineNativeEvidence(store, work, job.worktree).file))
            throw new Error('Native command evidence changed during acceptance');
        if (files.some(f => !isDeepStrictEqual(f, artifact(store, f.path)))) throw new Error('Check output changed during acceptance');
        const nativeResultSha256 = digest(result);
        const receipt = { index: job.steps.length, worker: work.id, workerDigest: digest(work), digest: nativeResultSha256, files: snapshotArtifacts([...proof.files, ...files]), ...(native ? { native: digest(native.file) } : {}) };
        job.steps.push({ stage: job.stage, result, workerId: work.id, nativeResultSha256 });
        if (writer) {
            episode.integrated = result.commit;
            episode.writer = receipt;
            job.head = result.commit;
            job.stage = 'review';
            episode.phase = 'review';
        } else {
            episode.review = receipt;
            const validate = job.approach?.validation !== 'developer-checks';
            episode.phase = validate ? 'validate' : 'publish';
            job.stage = validate ? 'validate' : 'draft';
        }
        delete episode.currentClaim;
        store.emit('fresh-target-stage-accepted', 'Accepted ' + role + ' evidence for the exact fresh integration.', role, job.key);
    });
}
