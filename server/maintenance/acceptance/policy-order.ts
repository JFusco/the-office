import { lstatSync, mkdirSync, realpathSync, rmdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Store } from '../../store/store';
import { acceptanceHold } from './attempt';

/**
 * Policy issuance/withdrawal and ref dispatch must use the same exclusive directory. A crashed holder
 * leaves the fence closed until reconciliation reads the actual ref. Reading history never needs this lock.
 */
export async function withMaintenancePolicyLock<T>(store: Store, action: () => Promise<T>): Promise<T> {
    const parent = resolve(realpathSync(store.dataRoot), 'maintenance-v2'), info = lstatSync(parent);
    if (realpathSync(parent) !== parent || !info.isDirectory() || info.uid !== process.getuid?.() || (info.mode & 0o077))
        return acceptanceHold('The maintenance policy fence has no private owner');
    const path = resolve(parent, 'policy.lock');
    try { mkdirSync(path, { mode: 0o700 }); }
    catch { return acceptanceHold('Maintenance policy publication or an unfinished ref decision holds the fence'); }
    const token = lstatSync(path);
    try { return await action(); }
    finally {
        const held = lstatSync(path);
        if (held.dev !== token.dev || held.ino !== token.ino || !held.isDirectory()) throw new Error('Maintenance policy lock ownership changed; reconcile the actual ref');
        rmdirSync(path);
    }
}
