import type { Store } from '../../store/store';

/** A rejected preflight never dispatched, and an attempt read back as never landed is settled: a later attempt may use a fresh intent id. */
export function activeEffectId(store: Pick<Store, 'getEffect'>, base: string): string {
    for (let attempt = 0; ; attempt++) {
        const id = attempt ? `${base}:retry-${attempt}` : base;
        const intent = store.getEffect(id);
        if (!intent || intent.status !== 'rejected' || intent.dispatchedAt && !intent.notLandedAt)
            return id;
    }
}
