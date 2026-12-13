import { isDeepStrictEqual } from 'node:util';
import type { WorkClaim } from '../../src/contracts/work';
import type { Store } from '../store/store';
import type { Follow } from './follow-repair';
import { project } from './read-checkpoint';

/** Claims belong to one exact repair. A lock holder may not adopt an unrelated worker. */
export function ownsFollow(claim: WorkClaim, key: string) {
    return /^[a-f0-9]{64}$/.test(key) && claim.stage === 'follow' && claim.owner === 'Overlord' &&
        claim.status === 'running' && claim.lane === 'operations' && isDeepStrictEqual(claim.work,
            { projectId: project.id, kind: 'reconciliation', id: key });
}

/** A process may die between saving a terminal decision and finishing its claim. The caller holds the wake lock. */
export function retireFollow(store: Store, find: (key: string) => Follow | undefined, policy: string, current: () => boolean) {
    store.transaction(() => {
        const claims = store.activeClaims();
        if (claims.length !== 1 || !current()) return;
        const [claim] = claims;
        if (!ownsFollow(claim, claim.work.id)) return;
        const row = find(claim.work.id);
        if (!row || row.key !== claim.work.id || row.policy !== policy || !['held', 'done'].includes(row.stage) ||
            row.pending || row.binding || row.launch === 'reserved' ||
            store.db.prepare("SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain') LIMIT 1").get()) return;
        if (current()) store.finishClaim(claim.id, 'interrupted');
    });
}
