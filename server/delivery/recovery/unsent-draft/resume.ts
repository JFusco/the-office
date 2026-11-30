import { recordedRecoveryPush } from './receipt';
import { isDeepStrictEqual } from 'node:util';
import { DATA, ROOT } from '../../../office/config';
import { releaseIdentity, type ReleaseIdentity } from '../../../office/release-identity';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { Execute } from '../../publication/original-git';
import { assertUnsentDraft, UnsentDraftInput } from './admission';
import { assertDraftFacts, assertDraftLane } from './facts';

export const resumingDraft = (job: TicketJob) => job.status === 'resuming-draft' && job.stage === 'draft' && !!job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt;

export function assertBoundDraft(store: Store, job: TicketJob) {
    const binding = job.unsentDraftRecovery;
    if (!binding || binding.completedAt) return;
    const input = binding.input;
    if (job.parked || job.prMetadataRepair || job.repairCycle || input.job !== job.id || input.head !== job.head || input.pr !== job.pr || job.stage !== 'draft' ||
        store.project.id !== binding.project || store.project.repository !== binding.repository || store.project.target !== binding.targetBranch ||
        job.branch !== binding.branch || job.worktree !== binding.worktree || input.stop !== job.stoppedCard?.id ||
        job.stoppedCard?.humanMoved || !isDeepStrictEqual(job.stoppedCard?.route, binding.card.route) ||
        digest(job.steps.at(-1)) !== binding.accepted)
        throw new Error('The admitted draft recovery no longer matches the job');
    const release = releaseIdentity({ root: ROOT, dataRoot: DATA, loadedHash: binding.loadedHash });
    if (release.status !== 'verified' || release.commit !== input.release) throw new Error('The admitted Office release is no longer serving');
    return binding;
}

/** Admit on the stopped original record; older schedulers cannot dispatch the new status. */
export async function resumeUnsentDraft(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity) {
    const input = UnsentDraftInput.parse(value);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
    const job = jobs[0];
    if (jobs.length !== 1 || job.id !== input.job) throw new Error('One original delivery job is required');
    const prior = () => {
        const saved = job.unsentDraftRecovery;
        if (saved && !isDeepStrictEqual(saved.input, input)) throw new Error('An authorization already exists for this job');
        return saved;
    };
    const saved = prior();
    if (saved) {
        if (!saved.completedAt && saved.push && job.status === 'interrupted' && recordedRecoveryPush(store, job)) {
            assertBoundDraft(store, job);
            if (store.activeClaims().some(c => c.work.id === job.id)) throw new Error('The original delivery claim is still active');
            store.transaction(() => {
                job.status = 'resuming-draft';
                store.emit('unsent-draft-readback', 'The interrupted draft may settle only its original push receipt.', 'pm', key);
            });
        }
        return saved;
    }
    const check = () => {
        const identity = release();
        if (identity.status !== 'verified' || identity.commit !== input.release) throw new Error('A verified serving release matching the operator packet is required');
        if (store.state.coordination?.requests?.some(r => r.key === key && ['queued', 'working'].includes(r.status))) throw new Error('Another request owns this ticket');
        assertUnsentDraft(store, job, input);
        return identity;
    };
    check();
    const history = digest(job);
    await assertDraftFacts(store, job, input, execute);
    await assertDraftLane(store, job, execute, false);
    return store.transaction(() => {
        const existing = prior();
        if (existing) return existing;
        const identity = check();
        if (history !== digest(job)) throw new Error('The stopped job changed during admission');
        job.unsentDraftRecovery = { input, project: store.project.id, repository: store.project.repository, branch: job.branch,
            targetBranch: store.project.target, worktree: job.worktree, loadedHash: identity.hash, card: structuredClone(job.stoppedCard!),
            originalStop: structuredClone(job.stop!), accepted: digest(job.steps.at(-1)), admittedAt: store.clock.now().toISOString() };
        job.status = 'resuming-draft';
        job.detail = 'Operator authorized the original stopped-card return and one guarded publication of the accepted base update.';
        store.emit('unsent-draft-admitted', job.detail, 'pm', job.key);
        return job.unsentDraftRecovery;
    });
}
