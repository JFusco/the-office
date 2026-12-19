import type { TicketJob } from '../../../src/shared';
import type { Store } from '../../store/store';
import { draftHandoff } from '../../delivery/recovery/preparation/draft-handoff';
import { completedConflictDraftCandidate } from '../../delivery/recovery/preparation/post-conflict-preparation';
import { postConflictReadbackCandidate, preparationReadbackCandidate } from '../../delivery/recovery/preparation/preparation-readback';
import { publishedDraftConflictCandidate } from '../../delivery/recovery/preparation/published-draft-conflict';
import { validationReadbackCandidate } from '../../delivery/recovery/validation/validation-readback';

/** A published draft may have its original PR recorded only in the same-head result. */
export function relatedPR(job: TicketJob) {
    if (job.pr) return job.pr;
    const step = job.steps?.at(-1);
    if (job.stage === 'draft' && step?.stage === 'draft' && step.result.commit === job.head &&
        Number.isSafeInteger(step.result.prId) && step.result.prId > 0) return step.result.prId;
}

/** A target is the existing worker or card episode, never a key-only retry or a model-supplied identifier. */
export function readback(store: Store, job: TicketJob) {
    if (job.stage === 'draft') {
        const link = draftHandoff(store, job);
        if (link) return { action: 'reconcile-preparation', head: link.episode, evidence: link } as const;
        const draft = publishedDraftConflictCandidate(store, job) ?? completedConflictDraftCandidate(store, job);
        if (draft) return { action: 'reconcile-preparation', head: draft.work.id, evidence: draft } as const;
    }
    if (job.stage === 'prepare-pr') {
        const ready = postConflictReadbackCandidate(store, job) ?? preparationReadbackCandidate(store, job);
        if (ready) return { action: 'reconcile-preparation', head: ready.work.id, evidence: ready.files } as const;
    }
    if (job.stage === 'validate') {
        const qa = validationReadbackCandidate(store, job);
        if (qa) return { action: 'reconcile-validation', head: qa.work.id, evidence: qa.files } as const;
    }
}
