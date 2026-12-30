import type { Receipt, TicketJob, WorkTime } from '../../../../src/shared';
import { approvedRefusalResolution } from '../../../it/investigations/approved-refusal-resolution';
import { effectEvidenceRef, workerEvidenceRef } from '../../../it/investigations/evidence';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { missedBoardSettlement } from '../missed-board-settlement';

/** Only exact references emitted by the IT evidence packet or the original Effect identify a citation. */
export function citedSettlement(store: Store, job: TicketJob, reviewer: WorkTime, receipt: Receipt) {
    if (receipt.verified !== false || typeof receipt.uncertain !== 'boolean') return;
    const original = job.writerRestarts?.find(r => r.quotaDecision && workerEvidenceRef(r.workId) === receipt.id);
    if (original) {
        if (!receipt.uncertain) return;
        const entries = store.state.it?.investigations?.filter(i => i.id === receipt.target || i.source.id === original.workId) ?? [];
        const [entry] = entries;
        if (entries.length !== 1 || entry.id !== receipt.target || receipt.action !== 'github-' + original.stage ||
            entry.status !== 'resolved' || entry.source.id !== original.workId || entry.source.requestId !== job.id ||
            entry.source.ticket !== job.key || !(Date.parse(original.at) <= Date.parse(reviewer.startedAt))) return;
        const proof = approvedRefusalResolution(store, entry);
        if (!proof || proof.receipt !== entry.resolution?.receipt || proof.sourceId !== entry.resolution.sourceId ||
            proof.kind !== entry.resolution.kind) return;
        return { kind: 'approved-refusal' as const, source: original.workId, reconciliation: entry.id, proof: proof.receipt };
    }
    const board = job.baseBoardPreflight, id = board?.missed?.update.uncertainEffect;
    if (!board || !id || ![id, effectEvidenceRef(id)].includes(receipt.id) || board.acceptedHead !== job.head ||
        board.branch !== job.branch || board.worktree !== job.worktree || board.targetRef !== store.project.target) return;
    const effect = store.getEffect(id);
    if (!effect || effect.operation !== receipt.action || effect.target !== receipt.target || effect.receipt !== null ||
        !effect.dispatchedAt || !effect.notLandedAt || !(Date.parse(effect.notLandedAt) <= Date.parse(reviewer.startedAt))) return;
    const settlement = missedBoardSettlement(store, job, effect);
    if (!settlement?.writer) return;
    const writer = retiredStageClaim(store, job, 'update-base', settlement.writer);
    if (writer.status !== 'completed' || !(Date.parse(writer.endedAt) <= Date.parse(reviewer.startedAt))) return;
    return { kind: 'missed-board' as const, source: id, reconciliation: board.requestId, proof: digest(settlement) };
}
