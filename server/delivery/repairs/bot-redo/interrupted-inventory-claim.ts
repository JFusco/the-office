import { createHash } from 'node:crypto';
import { workKey, type TicketJob, type WikiInventoryWait, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';

const subject = (store: Store, job: TicketJob) => workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });

/** Historical verified writes belong to the job. Recovery requires the same settled ledger as at admission. */
export function inventoryEffectSnapshot(store: Store, job: TicketJob): string | undefined {
    const rows = store.db.prepare('SELECT body,status FROM effects WHERE work_key=? ORDER BY id').all(subject(store, job)) as { body: string; status: string }[];
    if (rows.some(row => row.status !== 'verified' && row.status !== 'rejected')) return;
    return createHash('sha256').update(JSON.stringify(rows.map(row => row.body))).digest('hex');
}

/** An interrupted proof can return to watching. A proof stopped by a hold must have completed its own claim. */
export function recoverableInventoryClaim(store: Store, job: TicketJob, wait: WikiInventoryWait) {
    const admitted = wait.admitted;
    const held = job.status === 'blocked' && job.stop?.kind === 'hold' && !!admitted?.hold && admitted.hold === job.detail;
    if (!(held || job.status === 'interrupted') || !admitted?.claim || !/^[a-f0-9]{40}$/.test(admitted.aligned) ||
        admitted.effects !== inventoryEffectSnapshot(store, job)) return false;
    const row = store.db.prepare('SELECT body FROM work_claims WHERE work_key=? ORDER BY rowid DESC LIMIT 1').get(subject(store, job)) as { body: string } | undefined;
    const claim: WorkClaim | undefined = row && JSON.parse(row.body);
    return claim?.id === admitted.claim && claim.stage === 'merge' && claim.status === (held ? 'completed' : 'interrupted');
}
