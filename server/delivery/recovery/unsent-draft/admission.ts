import { z } from 'zod';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { releaseMarkerApplies } from '../../publication/release-marker-check';
import { stoppedAt } from '../../stopped-card/eligible';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
export const UnsentDraftInput = z.object({
    job: z.string().uuid(), stop: z.string().uuid(), at: z.string().datetime(), worker: z.string().uuid(),
    head: sha, published: sha, target: sha, snapshot: sha, pr: z.number().int().positive(), release: sha,
}).strict();
export type UnsentDraftInput = z.infer<typeof UnsentDraftInput>;

const STALE_REFS = 'incomplete coverage: the remote refs moved after they were observed; nothing was pushed';

/** Only the original failed episode, on the passed base update the harness accepted, can be admitted. */
export function assertUnsentDraft(store: Store, job: TicketJob, input: UnsentDraftInput): void {
    const card = job.stoppedCard, stop = job.stop, last = job.steps.at(-1);
    if (!releaseMarkerApplies(store) || job.id !== input.job || job.stage !== 'draft' || job.status !== 'blocked' ||
        !job.existingPR || job.repairReason !== 'conflicts' || job.pr !== input.pr || job.head !== input.head ||
        job.parked || job.prMetadataRepair || job.repairCycle || job.retry?.binding ||
        stop?.kind !== 'release-marker' || stop.at !== input.at || stop.releaseMarker?.disposition !== 'refusal' ||
        stop.releaseMarker.reason !== 'indeterminate' || stop.releaseMarker.diagnostic !== STALE_REFS ||
        card?.id !== input.stop || card.phase !== 'commented' || !card.route || card.humanMoved || card.stop !== stoppedAt(job))
        throw new Error('The original pre-dispatch draft stop is required');
    if (last?.stage !== 'update-base' || last.result.outcome !== 'passed' || last.result.prId !== input.pr ||
        last.result.commit !== job.head || last.result.branch !== job.branch || last.result.worktree !== job.worktree)
        throw new Error('The last accepted base-update result changed');
    const workers = (store.state.workLog || []).filter(work => work.requestId === job.id && work.stage === 'github-update-base');
    const worker = workers.at(-1);
    if (!worker || worker.id !== input.worker || worker.ticket !== job.key || worker.role !== 'developer' ||
        worker.status !== 'completed' || worker.executionStatus !== 'completed' || !worker.claimId ||
        !worker.endedAt || Date.parse(worker.endedAt) > Date.parse(input.at))
        throw new Error('The original completed base-update worker is required');
    const row = store.db.prepare("SELECT body FROM work_claims WHERE id=? AND status='completed'").get(worker.claimId) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (claim?.work.projectId !== store.project.id || claim.work.kind !== 'delivery' || claim.work.id !== job.id || claim.stage !== 'update-base')
        throw new Error('The completed base-update claim does not match this job');
    const eligibility = assessDeliveryEligibility(store, job);
    if (!eligibility.eligible || unsettledFor(store, job, unsettledEffects(store)))
        throw new Error('The original delivery has competing ownership, a hold or unsettled work');
    if (candidatePushes(store, job, input.head).length) throw new Error('A push intent already exists for this candidate; its original receipt owns read-back');
}

/** All attempts including retry IDs and other attempts targeting the same candidate. */
export function candidatePushes(store: Store, job: TicketJob, head: string) {
    const key = `harness:${job.id}:push:${head}`;
    return store.db.prepare(`SELECT id FROM effects WHERE id=? OR instr(id,?)=1 OR
        (json_extract(body,'$.operation')='git-push' AND json_extract(body,'$.target')=?
        AND json_extract(body,'$.payload.head')=?)`)
        .all(key, key + ':', store.project.repository + ':' + job.branch, head) as { id: string }[];
}
