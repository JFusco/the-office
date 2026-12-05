import { isDeepStrictEqual } from 'node:util';
import { acceptedConflictUpdate } from './accepted-conflict-update';
import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import { publishedStep } from './published-step';
import type { Store } from '../../store/store';
import type { EffectIntent, TicketJob } from '../../../src/shared';
import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';

/** A saved publication and readiness are distinct. Prove the Office moved the same PR past the old publication. */
export function supersededMetadataPublication(store: Store, job: TicketJob, prior: PRMetadataRepair, publication: EffectIntent, successor: string): boolean {
    const start = prior.publishedAfterStep;
    if (prior.origin !== 'lead-pr' || prior.phase !== 'review' || prior.review || prior.reviewedAfterStep !== undefined || !prior.assessment?.selected ||
        !Number.isSafeInteger(start) || start === undefined || start < 0 || prior.binding.head === successor ||
        !/^[a-f0-9]{40}$/.test(successor) || job.stoppedBaseUpdate ||
        publication.status !== 'verified' || publication.authorization !== 'office-harness' || !publication.dispatchedAt || !publication.verifiedAt ||
        !isDeepStrictEqual(publication.receipt, { head: prior.binding.head, ...prior.assessment.selected,
            issueUrl: `https://github.com/${store.project.repository}/issues/${Number(job.key.slice(3))}` })) return false;
    const earlier = job.steps[start];
    if (earlier?.stage !== 'prepare-pr' || earlier.result.outcome !== 'passed' || earlier.result.commit !== prior.binding.head ||
        earlier.result.prId !== job.pr || earlier.result.branch !== job.branch || earlier.result.worktree !== job.worktree ||
        hasUncertainEffects(earlier.stage, earlier.result)) return false;

    const index = job.steps.findIndex((step, index) => index > start && ['implement', 'scope-repair', 'update-base'].includes(step.stage));
    const update = job.steps[index];
    if (update?.stage !== 'update-base' || update.result.outcome !== 'passed' || update.result.commit !== successor ||
        update.result.prId !== job.pr || update.result.branch !== job.branch || update.result.worktree !== job.worktree ||
        !update.result.evidence.some(evidence => evidence.kind === 'checks' && evidence.commit === successor) ||
        hasUncertainEffects(update.stage, update.result) ||
        job.steps.filter(step => step.stage === 'update-base' && step.result.commit === successor).length !== 1) return false;
    const decision = job.decisions?.filter(entry => entry.stage === 'update-base' && entry.role === 'pm' &&
        entry.approach.plan === 'none' && entry.approach.review === 'none' && entry.approach.validation === 'developer-checks' &&
        Date.parse(entry.at) >= Date.parse(publication.verifiedAt) && acceptedConflictUpdate(store, job, index, entry.at));
    if (decision?.length !== 1) return false;

    const key = `push:${successor}`, work = { projectId: store.project.id, kind: 'delivery', id: job.id };
    const push = store.getEffect<Record<string, unknown>>(`harness:${job.id}:${key}`);
    if (!push || push.status !== 'verified' || !push.dispatchedAt || !push.verifiedAt ||
        !(Date.parse(push.dispatchedAt) >= Date.parse(decision[0].at)) ||
        push.operation !== 'git-push' || push.authorization !== 'office-harness' || push.attemptId !== job.id ||
        push.target !== `${store.project.repository}:${job.branch}` || !isDeepStrictEqual(push.work, work) ||
        !isDeepStrictEqual(push.expectedState, { key }) || push.payload?.head !== successor || push.payload?.branch !== job.branch ||
        push.payload.expectedOld !== undefined && push.payload.expectedOld !== prior.binding.head ||
        (push.receipt as { head?: string } | null)?.head !== successor) return false;
    const subsequentWriter = job.steps.findIndex((step, i) => i > index && ['implement', 'scope-repair', 'update-base'].includes(step.stage));
    const handoff = job.steps.slice(index + 1, subsequentWriter < 0 ? undefined : subsequentWriter);
    const published = handoff.findIndex(step => publishedStep(job, step, successor));
    return published >= 0 && handoff.slice(published + 1).some(step => step.stage === 'prepare-pr' && step.result.outcome === 'passed' &&
        step.result.commit === successor && step.result.prId === job.pr && !hasUncertainEffects(step.stage, step.result));
}
