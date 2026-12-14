import type { Store } from '../store/store';
import { recoverReadOnly } from '../conversations/recover-read-only';
import { eligibleSourceStop, recoverSourceScan, sourceScanBusy } from '../maintenance/recover-source-scan';
import { recoverNative } from '../maintenance/recover-native';
import { planningHold } from './planning-recovery';
import type { RecoveryCase } from './recovery-cases';
import { due, finishCases, priorCase, recheckCase, reserveCases, type Outcome } from './recovery-journal';

type Commit = (receipt: Outcome) => void;
export interface RecoveryActions {
    reader(store: Store, id: string, commit: Commit): Outcome;
    source(store: Store, ids: string[], current: () => boolean, commit: Commit): Promise<Outcome>;
    native(store: Store, id: string, current: () => boolean, commit: Commit): Promise<Outcome>;
    planning?(id: string, reservation: string, current: () => boolean, commit: Commit): Promise<Outcome>;
    eligible?(store: Store, id: string): boolean;
}
export const actions: RecoveryActions = {
    reader: recoverReadOnly, eligible: (store, id) => !sourceScanBusy(store) && eligibleSourceStop(store, id),
    source: (store, ids, current, commit) => recoverSourceScan(store, ids, current, undefined, commit),
    native: (store, id, current, commit) => recoverNative(store, id, current, undefined, commit),
};

/** One in-flight claim per project. Re-read after provider waits. Original writes are never run here. */
export async function advanceRecovery(store: Store, release: string, read: () => RecoveryCase[], handlers = actions,
    admit: () => boolean = () => true) {
    const items = read();
    const eligible = (item: RecoveryCase) => handlers.eligible?.(store, item.id) ?? true;
    const pending = items.filter(item => due(recheckCase(store, item), item, store.clock.now()) &&
        (item.route !== 'source' || eligible(item)));
    const shared = pending.filter(item => item.route === 'source').sort((a, b) => a.key.localeCompare(b.key));
    const groups = pending.filter(item => item.route !== 'source').map(item => [item]);
    if (shared.length) groups.push(shared);
    for (const group of groups) {
        const live = read();
        const batch = group[0].route === 'source' ? group.filter(eligible) : group;
        const matches = (cases: RecoveryCase[]) =>
            batch.every(item => cases.some(other => item.key === other.key && item.evidence === other.evidence));
        if (!batch.length || !matches(live) || !admit()) continue;
        const current = () => matches(read());
        const reserved = reserveCases(store, batch, release);
        if (!reserved.length) continue;
        const first = batch[0];
        const commit = (receipt: Outcome) => {
            if (receipt.state !== 'verified' || !store.db.isTransaction) throw Error('Recovery proof must commit with the domain record');
            finishCases(store, reserved, receipt);
        };
        let result: Outcome;
        try {
            if (!current()) result = { state: 'waiting', reason: 'Ownership or evidence changed. Recheck before admission.' };
            else if (first.route === 'planningWorker' || first.route === 'planningHarness') result = planningHold(first.route);
            else if (first.route === 'planningRestart') result = handlers.planning
                ? await handlers.planning(first.id, reserved[0].claim, current, commit)
                : { state: 'held', reason: 'Planning recovery is unavailable.' };
            else if (first.route === 'reader') result = handlers.reader(store, first.id, commit);
            else if (first.route === 'source') result = await handlers.source(store, batch.map(item => item.id), current, commit);
            else result = await handlers.native(store, first.id, current, commit);
        } catch {
            result = { state: 'waiting', reason: 'Evidence read unavailable. Check the original receipt and the existing owner.' };
        }
        if (priorCase(store, first.key)?.state === 'verified') continue;
        if (result.state === 'verified') result = { state: 'held', reason: 'The domain supplied no atomic receipt. Reconcile the existing operation.' };
        try { finishCases(store, reserved, result); }
        catch (error) {
            store.finishClaim(reserved[0].claim, 'interrupted');
            throw error;
        }
    }
    return items.flatMap(item => {
        const saved = priorCase(store, item.key);
        return saved && (saved.withdrawn || saved.evidence === item.evidence) ?
            [{ key: saved.key, state: saved.state, reason: saved.reason }] : [];
    });
}
