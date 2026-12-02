import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { digest, terminationObservation } from '../../../store/readback-evidence';
import { continuationArtifacts, continuationWorkerProof } from '../implementation/continuation-evidence';
import { permittedWriterRoute } from '../../../workers/writer-route-config';
import { retiredStageClaim } from '../published-target/retired-claim';
import type { Store } from '../../../store/store';
import type { TicketJob, WorkClaim } from '../../../../src/shared';

/** The session belongs to this claim. Files a writer left in its output directory cannot complete it. */
export function retainedWriter(store: Store, job: TicketJob, stage: 'implement' | 'update-base', claimId?: string) {
    const claim = retiredStageClaim(store, job, stage, claimId);
    return inspectClaimWriter(store, job, stage, claim);
}

/** The caller has verified this exact running or retired claim. */
export function inspectClaimWriter(store: Store, job: TicketJob, stage: 'implement' | 'update-base', claim: WorkClaim) {
    const workers = store.state.workLog?.filter(w => w.claimId === claim.id) || [];
    const [work] = workers;
    if (workers.length !== 1 || work.requestId !== job.id || work.ticket !== job.key || work.role !== 'developer' ||
        work.stage !== 'github-' + stage || work.lane !== 'delivery' || !work.endedAt || !work.sessionId ||
        !['completed', 'failed', 'interrupted'].includes(work.status) ||
        store.state.workLog!.some(other => other !== work && (other.id === work.id || other.sessionId === work.sessionId)))
        throw new Error('The retired claim has no unique original writer session.');
    terminationObservation(store, work);
    const info = { id: work.id, claim: claim.id, claimStatus: claim.status, session: work.sessionId, provider: work.provider,
        status: work.status, requestedModel: work.requestedModel ?? null, requestedEffort: work.requestedEffort ?? null,
        observedModel: work.observedModel ?? null, observedEffort: work.observedEffort ?? null };
    if (work.status === 'completed' && work.executionStatus === 'completed') {
        const proof = continuationWorkerProof(store, job, work, false, job.worktree);
        return { info, result: proof.result, fingerprint: digest([work, claim, proof.files]), failure: null };
    }
    const files = continuationArtifacts(store, work.id, ['assignment.json', 'assignment-identity.json', 'provider.json', 'error.json']);
    const [assignment, identity, provider, error] = files.map(f => f.value);
    const binding = assignment.writerBinding, episode = job.publishedTargets?.at(-1);
    const dir = resolve(store.dataRoot, 'sessions', work.id);
    if (work.executionStatus || assignment.id !== work.id || assignment.claimId !== claim.id ||
        !isDeepStrictEqual(assignment.work, claim.work) || assignment.role !== work.role || assignment.lane !== work.lane ||
        assignment.stage !== work.stage || assignment.scope?.worktree !== job.worktree || assignment.scope?.repository !== store.project.repository ||
        assignment.scope?.artifacts !== dir || identity.attemptId !== work.id || identity.threadId !== work.sessionId ||
        identity.repository !== store.project.repository || identity.projectId !== store.project.id || identity.role !== work.role ||
        identity.requestId !== job.id || provider.repository !== store.project.repository || provider.project !== store.project.id ||
        provider.role !== work.role || provider.readOnly !== false || provider.provider !== work.provider ||
        error.session !== work.sessionId || error.provider !== work.provider || typeof error.error !== 'string' ||
        !binding || digest(binding) !== work.writerRouteSha256 || provider.writerRouteSha256 !== work.writerRouteSha256 ||
        binding.claim !== claim.id || binding.episode !== (episode?.id ?? null) || binding.cwd !== job.worktree || binding.branch !== job.branch ||
        binding.head !== (episode?.input.baseline ?? job.candidateBase) || binding.route?.job !== job.id ||
        binding.route.project !== store.project.id || binding.route.repository !== store.project.repository || binding.route.ticket !== job.key ||
        binding.route.stage !== stage || binding.route.provider !== work.provider || binding.route.model !== work.requestedModel ||
        binding.route.effort !== work.requestedEffort || provider.model !== work.requestedModel || provider.effort !== work.requestedEffort ||
        ['execution-completion.json','result.json','completed-output.json','unaccepted-result.json'].some(name => existsSync(resolve(dir,name))))
        throw new Error('The original failed writer, assignment, or completion evidence needs its own read-back.');
    const turn = error.nativeFailure;
    const native = turn?.kind === 'failed-native-turn' && turn.session === work.sessionId &&
        Number.isSafeInteger(turn.nativeExitCode) && turn.nativeExitCode > 0 && turn.nativeExitCode <= 255 &&
        typeof turn.stdoutSha256 === 'string' && /^[a-f0-9]{64}$/.test(turn.stdoutSha256) &&
        stage === 'update-base' && binding.episode && permittedWriterRoute(binding.route) &&
        binding.route.stage === 'update-base' && binding.route.pr === undefined && binding.route.acceptedHead === undefined &&
        binding.outputs === resolve(store.dataRoot, 'ticket-work', job.id, 'published-target-' + binding.episode) &&
        typeof binding.outputIdentity === 'string' && /^[a-f0-9]{64}$/.test(binding.outputIdentity) &&
        !['output-error.json','provider-completion.json'].some(name => existsSync(resolve(dir, name))) ?
        { worker: work.id, session: work.sessionId, provider: work.provider, claim: claim.id,
            identity: digest([claim.work, claim.stage, claim.owner, claim.claimedAt, claim.lane,
                work.role, work.requestId, work.ticket, work.stage, work.lane, work.processId, work.startedAt, work.endedAt, work.status]),
            binding: digest(binding), artifacts: files.map(f => digest(f.file)) } : null;
    return { info, failure: error.error as string, native, result: null, fingerprint: digest([work, claim, files.map(f => f.file)]) };
}
