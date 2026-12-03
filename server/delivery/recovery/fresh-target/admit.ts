import { basename } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { requireFreshTargetWriterRoute } from '../../../workers/bound-writer';
import { WriterAttribution } from '../../../telemetry/writer-attribution';
import { assertContinuationWorker, continuationWorkerProof } from '../implementation/continuation-evidence';
import { z } from 'zod';
import type { Store } from '../../../store/store';
import type { ReleaseIdentity } from '../../../office/release-identity';
import type { FreshTargetEpisode } from '../../../../src/contracts/fresh-target';
import { digest } from '../../../store/readback-evidence';
import { assertDraftLane, draftLaneReceipt } from '../unsent-draft/facts';
import { publishedOwnership } from '../published-target/ownership';
import { descendantTarget } from '../published-target/refs';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import type { Execute } from '../../publication/original-git';
import { remoteRefs } from '../../publication/marker-publication';
import { inspectSupersededBase } from '../superseded-base/assess';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import { stoppedOriginalWriter } from '../attributed-writer/subject';
import { original } from '../attributed-writer/original';
import { clearSessions, freshRequirements, localAuthority, originalEvidence, requiredChecks, type FreshSessionBridge } from './guards';
import { freshSubject, freshTargetReasons } from './eligibility';

const sha = z.string().regex(/^[0-9a-f]{40}$/);
const packet = z.object({
    kind: z.literal('original-stopped-update'), job: z.uuid(), worker: z.uuid(), claim: z.uuid(), pr: z.number().int().positive(),
    stopAt: z.string().datetime(), stopSha256: z.string().regex(/^[0-9a-f]{64}$/), published: sha, retained: sha, checkedTarget: sha, target: sha, snapshot: sha,
    owner: z.string().trim().min(1), release: sha
}).strict();

export async function admitFreshTarget(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity, bridge?: FreshSessionBridge) {
    const input = packet.parse(value), id = digest(input);
    const currentJob = () => store.state.coordination?.jobs?.find(j => j.id === input.job && j.key === key);
    const job = currentJob();
    const subject = job && freshSubject(store, job, input);
    if (!job || !subject) throw new Error('The named original stopped update is required');
    const prior = () => {
        const grant = currentJob()?.freshTarget;
        if (grant && (grant.id !== id || digest(grant.input) !== id))
            throw new Error('This stopped writer already has a different grant');
        return grant;
    };
    const existing = prior();
    if (existing) return existing;
    let reasons: string[] = [];
    try {
        const assessment = await inspectSupersededBase(store, key, { job: job.id, worker: input.worker }, execute);
        const admitted = prior();
        if (admitted) return admitted;
        reasons = freshTargetReasons(input, assessment, job, subject);
        if (conflictRefreshesUsed(job) >= MAX_BASE_UPDATES && !reasons.includes('Ordinary conflict refresh allowance exhausted'))
            reasons.push('Ordinary conflict refresh allowance exhausted');
        if (reasons.length) throw new Error(reasons.join('. '));
        if (subject !== 'accessibility' || assessment.kind !== 'stopped-base-assessment' || assessment.adoption?.state !== 'superseded-target' ||
            assessment.adoption.target !== input.checkedTarget || input.retained !== original.head || input.published !== original.oldHead ||
            input.checkedTarget !== original.targetHead) throw new Error('Original attribution fence and retained update must match');
        const before = digest(job);
        const check = () => {
            stoppedOriginalWriter(store, job);
            localAuthority(store, job);
            clearSessions(store, job, bridge);
            const serving = release();
            requireFreshTargetWriterRoute(store, job, input.published);
            if (serving.status !== 'verified' || serving.commit !== input.release || job.stop?.at !== input.stopAt ||
                digest([job.stop, job.detail]) !== input.stopSha256 || conflictRefreshesUsed(job) >= MAX_BASE_UPDATES)
                throw new Error('Original stop, release or ordinary budget changed');
            return serving;
        };
        await bridge?.refresh();
        check();
        const worker = stoppedOriginalWriter(store, job);
        const attribution = await WriterAttribution.read(worker, original);
        const proof = continuationWorkerProof(store, job, worker, false, job.worktree, 'delivery', 'accessibility', attribution);
        if (digest(proof.result) !== original.resultSha256 ||
            !isDeepStrictEqual(Object.fromEntries(proof.files.map(f => [basename(f.path), f.sha256])), original.files))
            throw new Error('Original completed writer assignment, native result or sealed files changed');
        const evidence = originalEvidence(store, job, input.worker, input.published);
        const { pr, fingerprint } = await publishedOwnership(store, job, execute, input.owner);
        if (pr.head.sha !== input.published || pr.base.sha !== input.snapshot) throw new Error('Original PR snapshot changed');
        await descendantTarget(store, input.snapshot, input.target, execute);
        await assertDraftLane(store, job, execute, false);
        const refs = await remoteRefs(execute, job, store.project.target);
        if (refs.candidate !== input.published || refs.target !== input.target) throw new Error('Original source or target moved');
        await bridge?.refresh();
        await verifyRepairCandidate(store.project, { ...job, head: input.retained }, execute, true);
        return store.transaction(() => {
            const admitted = prior();
            if (admitted) return admitted;
            assertContinuationWorker(store, proof, job);
            if (!attribution.matches(worker, worker.requestedModel!, worker.requestedEffort!)) throw new Error('Historical native writer changed during admission');
            const serving = check(), again = originalEvidence(store, job, input.worker, input.published);
            if (before !== digest(job) || digest(evidence) !== digest(again)) throw new Error('Original history changed during admission');
            const episode: FreshTargetEpisode = {
                id, input, project: store.project.id, repository: store.project.repository, branch: job.branch,
                targetBranch: store.project.target, worktree: job.worktree, loadedHash: serving.hash, admittedAt: store.clock.now().toISOString(),
                originalStatus: job.status as 'blocked' | 'interrupted', originalStop: structuredClone(job.stop!), originalDetail: job.detail,
                card: structuredClone(job.stoppedCard!), revision: draftLaneReceipt(store, job, false).revision, history: digest(job.steps),
                historyLength: job.steps.length, originalWorker: evidence.worker, originalChecks: evidence.checks, requirements: freshRequirements(store, job),
                checks: requiredChecks(store, job), ownership: fingerprint, phase: 'writer'
            };
            job.freshTarget = episode;
            delete job.freshTargetHold;
            store.emit('fresh-target-admitted', 'Reserved one ordinary conflict refresh for the retained writer and exact target.', 'pm', key);
            return episode;
        });
    } catch (error) {
        const admitted = prior();
        if (admitted) return admitted;
        store.transaction(() => {
            const current = currentJob();
            if (!current || current.freshTarget || freshSubject(store, current, input) !== subject) return;
            current.freshTargetHold = { request: id, at: store.clock.now().toISOString(), reasons: reasons.length ? reasons : [String(error)] };
            store.emit('fresh-target-held', current.freshTargetHold.reasons.join('. '), 'pm', key);
        });
        throw error;
    }
}
