import { workKey, type EffectIntent } from '../../../src/shared';
import type { Store } from '../../store/store';

/** A dispatched rejection blocks requeue even after a never-landed read-back. */
export function deliveryEffectsSettled(store: Store, deliveryId: string, ownReadBack?: ReadonlySet<string>): boolean {
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: deliveryId });
    const rows = store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(key) as { body: string }[];
    const effects = rows.map(row => JSON.parse(row.body) as EffectIntent);
    return !effects.some(effect => !ownReadBack?.has(effect.id) && effect.status !== 'verified' && !(effect.status === 'rejected' && !effect.dispatchedAt));
}
