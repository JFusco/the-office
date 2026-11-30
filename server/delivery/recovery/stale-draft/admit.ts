import { refreshRequirements } from './stage';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Store } from '../../../store/store';
import type { ReleaseIdentity } from '../../../office/release-identity';
import { digest } from '../../../store/readback-evidence';
import type { Execute } from '../../publication/original-git';
import { UnsentDraftInput, assertUnsentDraft, candidatePushes } from '../unsent-draft/admission';
import { assertDraftLane } from '../unsent-draft/facts';
import { settleRecoveryPush } from '../unsent-draft/receipt';
import { assertRefreshEvidence } from './evidence';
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
        const draft = job.unsentDraftRecovery;
        if (saved.completedAt && draft && !draft.completedAt) {
            if (draft.push && ['blocked','interrupted'].includes(job.status)) {
                if (saved.project !== store.project.id || saved.repository !== store.project.repository ||
                    draft.branch !== saved.branch || draft.repository !== saved.repository || draft.input.job !== job.id ||
                    !isDeepStrictEqual(draft.input, { ...saved.input, head: saved.integrated }))
                    throw new Error('The registered publication identity changed');
                // A settled receipt proves only what GitHub received. A changed requirement or artifact
                // can still prevent the draft from advancing or moving its issue card.
                await settleRecoveryPush(store, job, execute, async () => {
                    const ref = 'heads/' + saved.branch.split('/').map(encodeURIComponent).join('/');
                    const live = JSON.parse(await execute('gh', ['api', 'repos/' + saved.repository + '/git/ref/' + ref],
                        { cwd: store.project.repo, readOnly: true }));
                    return live.ref === 'refs/heads/' + saved.branch && live.object?.type === 'commit' ? live.object.sha : '';
                });
            }
            assertRefreshEvidence(store, job, true);
            await resumeUnsentDraft(store, key, draft.input, execute, release, true);
        }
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
        if (updates.length !== 3 || new Set(updates.map(s => s.result.commit)).size !== 3 ||
            updates[1].result.commit !== input.published || updates.some(s => s.result.outcome !== 'passed' ||
                s.result.branch !== job.branch || s.result.worktree !== job.worktree || s.result.prId !== job.pr))
            throw new Error('Three spent base updates on this PR and branch are required');
        for (const step of updates.slice(0, 2)) {
            const head = step.result.commit;
            const pushes = candidatePushes(store, job, head).map(row => store.getEffect(row.id));
            if (!pushes.some(push => push?.status === 'verified' && push.dispatchedAt && push.operation === 'git-push' &&
                push.work.kind === 'delivery' && push.work.id === job.id && push.work.projectId === store.project.id &&
                push.attemptId === job.id && push.target === store.project.repository + ':' + job.branch &&
                isDeepStrictEqual(push.payload, { head, branch: job.branch }) && isDeepStrictEqual(push.receipt, { head })))
                throw new Error('The original verified publication of each earlier base update is required');
        }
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
