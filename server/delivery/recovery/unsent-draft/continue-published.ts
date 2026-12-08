import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { digest } from '../../../store/readback-evidence';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { assertIssueOwner } from '../../stopped-card/issue-owner';
import { assertRefreshEvidence } from '../stale-draft/evidence';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { checkPublishedRefs, verifiedDraftPush } from './published-refs';
import { boundDraftRecord, resumeUnsentDraft } from './resume';
import type { Store } from '../../../store/store';
import type { Execute } from '../../publication/original-git';
import type { ReleaseIdentity } from '../../../office/release-identity';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const packet = z.object({
    job: z.string().uuid(), stop: z.string().uuid(), failureAt: z.string().datetime(), claim: z.string().uuid(),
    push: z.string().min(1), head: sha, target: sha, pr: z.number().int().positive(), revision: z.string().min(1),
    fromRelease: sha, release: sha,
}).strict();

/** Continue only the already-receipted push stopped by the old PR base comparison. */
export async function continuePublishedDraft(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity) {
    const input = packet.parse(value);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
    const job = jobs[0];
    if (jobs.length !== 1 || job.id !== input.job) throw new Error('One original delivery is required');
    if (job.publishedTargets?.length) throw new Error('The published-target disposition owns this job');
    const saved = job.unsentDraftRecovery;
    if (!saved) throw new Error('The original recovered draft is required');
    const prior = () => {
        if (saved.continuation && !isDeepStrictEqual(saved.continuation.input, input))
            throw new Error('A different continuation already owns this draft');
        return saved.continuation;
    };
    if (prior()) {
        // Only an interrupted stage or a known uncertain write can resume through the ordinary route.
        await resumeUnsentDraft(store, key, saved.input, execute, release, true);
        return saved.continuation;
    }
    const check = () => {
        const serving = release();
        const refresh = job.staleDraftRefresh;
        if (serving.status !== 'verified' || serving.commit !== input.release || input.release === input.fromRelease ||
            serving.hash === saved.loadedHash || !refresh || saved.loadedHash !== refresh.loadedHash ||
            saved.input.release !== input.fromRelease || saved.input.target !== input.target ||
            saved.input.snapshot === input.target || saved.input.pr !== input.pr || job.head !== input.head ||
            saved.input.stop !== input.stop || boundDraftRecord(store, job) !== saved || job.status !== 'blocked' ||
            !isDeepStrictEqual(saved.failure, { at: input.failureAt, detail: 'Error: The authorized PR or target changed during publication' }) ||
            !isDeepStrictEqual(job.stop, saved.originalStop) || saved.claim !== input.claim ||
            !isDeepStrictEqual(saved.push, { claim: input.claim, id: input.push }) || verifiedDraftPush(store, job).id !== input.push)
            throw new Error('The original publication failure, push and replacement release are required');
        const lane = draftLaneReceipt(store, job, true);
        assertFieldSettled(store, lane.route, '');
        const boardPrefix = 'harness:' + job.id + ':draft:' + job.head + ':in-review:lane:';
        if (lane.revision !== input.revision || job.boardUpdates?.some(row => row.status !== 'verified' || row.stage === 'draft' && row.head === job.head) ||
            store.db.prepare("SELECT 1 FROM effects WHERE instr(id,?)=1 LIMIT 1").get(boardPrefix) ||
            !store.db.prepare("SELECT 1 FROM work_claims WHERE id=? AND status='completed'").get(input.claim) ||
            store.activeClaims().some(claim => claim.work.kind === 'delivery' && claim.work.id === job.id) ||
            store.state.paused || store.state.draining || !assessDeliveryEligibility(store, job).eligible ||
            job.mergeAttempt || job.mergeApprovalRequired || unsettledFor(store, job, unsettledEffects(store)) ||
            store.state.coordination?.requests?.some(r => r.key === key && ['queued', 'working'].includes(r.status)))
            throw new Error('The stopped job has different card evidence, authority or competing work');
        assertRefreshEvidence(store, job, true);
        return serving;
    };
    check();
    const before = digest(job);
    await verifyRepairCandidate(store.project, job, execute);
    await checkPublishedRefs(store, job, execute, { requireRefreshedBase: true });
    await assertIssueOwner(store, execute, job);
    await assertDraftLane(store, job, execute, true);
    return store.transaction(() => {
        if (prior()) return saved.continuation;
        const serving = check();
        if (before !== digest(job) || store.state.coordination?.jobs?.find(j => j.id === input.job) !== job)
            throw new Error('The original delivery changed during admission');
        saved.continuation = { input, previousHash: saved.loadedHash, failure: { ...saved.failure! }, admittedAt: store.clock.now().toISOString() };
        // Old binaries compare this hash against the original release's manifest. Rollback stays closed.
        saved.loadedHash = serving.hash;
        job.status = 'resuming-draft';
        job.detail = 'Continue the verified publication on the approved release; the original claim owns its card receipt.';
        store.emit('published-draft-continued', job.detail, 'pm', key);
        return saved.continuation;
    });
}
