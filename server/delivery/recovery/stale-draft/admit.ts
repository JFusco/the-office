import { refreshRequirements } from './stage';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Store } from '../../../store/store';
import type { ReleaseIdentity } from '../../../office/release-identity';
import { digest } from '../../../store/readback-evidence';
import type { Execute } from '../../publication/original-git';
import { UnsentDraftInput, assertUnsentDraft } from '../unsent-draft/admission';
import { assertDraftLane } from '../unsent-draft/facts';
import { resumeUnsentDraft } from '../unsent-draft/resume';
import { checkRefreshRefs } from './facts';

const Refresh = UnsentDraftInput.extend({ previousTarget: z.string().regex(/^[a-f0-9]{40}$/) }).strict();

export async function admitStaleDraft(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity) {
    const { previousTarget, ...input } = Refresh.parse(value);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
    const job = jobs[0];
    if (jobs.length !== 1 || job.id !== input.job) throw new Error('One original delivery is required');
    const prior = () => {
        const saved = job.staleDraftRefresh;
        if (saved && (!isDeepStrictEqual(input, saved.input) || previousTarget !== saved.previousTarget))
            throw new Error('This job already has a different refresh disposition');
        return saved;
    };
    const saved = prior();
    if (saved) {
        if (saved.completedAt && job.unsentDraftRecovery && !job.unsentDraftRecovery.completedAt)
            await resumeUnsentDraft(store, key, job.unsentDraftRecovery.input, execute, release, true);
        return saved;
    }
    const check = () => {
        const identity = release();
        if (identity.status !== 'verified' || identity.commit !== input.release) throw new Error('Verified serving release changed');
        if (job.unsentDraftRecovery || job.implementationContinuation || job.stoppedBaseUpdate ||
            job.savedPrerequisiteHandoff || job.featureBinding || job.boardUpdates?.some(u => u.status !== 'verified') ||
            job.approach?.review !== 'none' || job.approach.validation !== 'developer-checks' || !job.approach.checks.length ||
            job.mergeAttempt || job.mergeApprovalRequired ||
            store.state.coordination?.requests?.some(r => r.key === key && ['queued','working'].includes(r.status)))
            throw new Error('Existing recovery or outstanding authority prevents admission');
        assertUnsentDraft(store, job, input);
        const updates = job.steps.filter(s => s.stage === 'update-base');
        if (updates.length !== 3 || updates.some(s => s.result.outcome !== 'passed'))
            throw new Error('Three spent, successful base updates are required');
        return identity;
    };
    check();
    const before = digest(job);
    await checkRefreshRefs(store, job, input, previousTarget, execute);
    await assertDraftLane(store, job, execute, false);
    return store.transaction(() => {
        if (prior()) return prior();
        const identity = check();
        if (digest(job) !== before) throw new Error('The stopped delivery changed during read-back');
        job.staleDraftRefresh = { input, previousTarget, history: digest(job.steps), requirements: refreshRequirements(store, job), accepted: digest(job.steps.at(-1)),
            originalStop: structuredClone(job.stop!), card: structuredClone(job.stoppedCard!),
            project: store.project.id, repository: store.project.repository, branch: job.branch,
            targetBranch: store.project.target, worktree: job.worktree, loadedHash: identity.hash,
            admittedAt: store.clock.now().toISOString() };
        job.stage = 'update-base';
        job.status = 'resuming-draft';
        job.detail = 'Morgan admitted one integration of the retained draft. The original card return precedes Alex’s claim.';
        store.emit('stale-draft-refresh-admitted', job.detail, 'pm', key);
        return job.staleDraftRefresh;
    });
}
