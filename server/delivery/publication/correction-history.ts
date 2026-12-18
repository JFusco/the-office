import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';
import type { TicketJob } from '../../../src/shared';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { activeEffectId } from '../harness/effect';

export function correctionHeads(repair: PRMetadataRepair) {
    return [repair.binding.head, ...(repair.refresh ? [repair.refresh.previous.head] : []),
        ...(repair.refreshHistory ?? []).map(r => r.previous.head)];
}

/** A later conflict needs the intervening publication and preparation, not just a new local commit. */
function published(store: Store, job: TicketJob, head: string, index: number) {
    const effect = store.getEffect<{ head: string; branch: string }>(activeEffectId(store, `harness:${job.id}:push:${head}`));
    const passed = (i: number, stage: string) => {
        const step = job.steps[i];
        return step?.stage === stage && step.result.outcome === 'passed' && step.result.commit === head && step.result.prId === job.pr;
    };
    return passed(index + 1, 'draft') && passed(index + 2, 'prepare-pr') && effect?.status === 'verified' &&
        effect.operation === 'git-push' && effect.work.kind === 'delivery' && effect.work.id === job.id &&
        effect.work.projectId === store.project.id && effect.attemptId === job.id && effect.dispatchedAt &&
        effect.target === store.project.repository + ':' + job.branch && effect.payload.head === head &&
        effect.payload.branch === job.branch && (effect.receipt as { head?: string } | null)?.head === head;
}

/** The first published preparation anchors every update, draft and preparation in order. */
export function validCorrectionHistory(store: Store, job: TicketJob, repair: PRMetadataRepair) {
    const { refresh, refreshHistory: prior = [], publishedAfterStep: first } = repair;
    if (!refresh) return !prior.length;
    if (!repair.correction || first === undefined || !Number.isSafeInteger(first) || first < 0) return false;
    const heads = correctionHeads(repair);
    if (new Set(heads).size !== heads.length) return false;
    const chain = [...prior, refresh];
    return chain.every(({ previous, previousSha256, updateSha256, selection }, i) => {
        const successor = chain[i + 1]?.previous ?? repair.binding;
        const index = first + 1 + i * 3;
        const update = job.steps[index];
        return /^[a-f0-9]{40}$/.test(previous.head) && digest(previous) === previousSha256 &&
            digest({ ...previous, head: successor.head }) === digest(successor) &&
            selection.jobId === job.id && selection.repairId === repair.id &&
            update?.stage === 'update-base' && update.result.commit === successor.head &&
            digest(update) === updateSha256 && (i === prior.length || published(store, job, successor.head, index));
    });
}
