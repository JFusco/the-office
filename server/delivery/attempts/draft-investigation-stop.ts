import { workKey, type TicketJob, type WorkClaim } from '../../../src/shared';
import type { Store } from '../../store/store';

const investigationStage = 'overlord-investigation';
const investigationOwner = 'Overlord';

/** Only recognize the exact historical read-only claim. Active claims still block delivery. */
function isInvestigationClaim(claim: WorkClaim, projectId: string): boolean {
    return claim.work.projectId === projectId && claim.work.kind === 'reconciliation' &&
        claim.work.id === investigationStage && claim.stage === investigationStage &&
        claim.owner === investigationOwner && claim.lane === 'operations';
}

/** Match a historical draft refusal to the persisted read-only claim named as its only blocker. */
export function draftStoppedByInvestigation(store: Pick<Store, 'project' | 'db'>, job: TicketJob, detail: string): boolean {
    if (job.stop?.kind !== 'unclassified') return false;
    const id = /^Error: Delivery authority unavailable: ([a-f0-9-]{36}): Unidentified delivery or reconciliation claim$/.exec(detail)?.[1];
    if (!id) return false;
    const row = store.db.prepare('SELECT status, body, work_key FROM work_claims WHERE id = ?').get(id) as
        { status: string; body: string; work_key: string } | undefined;
    if (!row) return false;
    try {
        const claim: WorkClaim = JSON.parse(row.body);
        const stop = Date.parse(job.stop.at);
        return claim.id === id && claim.status === row.status && isInvestigationClaim(claim, store.project.id) &&
            row.work_key === workKey(claim.work) && Date.parse(claim.claimedAt) <= stop &&
            !!claim.endedAt && stop <= Date.parse(claim.endedAt);
    } catch {
        return false;
    }
}
