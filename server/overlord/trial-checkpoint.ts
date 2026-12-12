import { lstatSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, join } from 'node:path';
import { backup, DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { acquireDeployLock, deployLockPath } from '../release/deploy-lock';
import { deployPaths } from '../release/deploy-paths';
import { observerProof } from '../release/observer-proof';
import { Store } from '../store/store';
import { paused } from './observe';
import { database, project } from './read-checkpoint';

const stat = (path: string) => lstatSync(path, { throwIfNoEntry: false });
export type TrialSession = { dir: string; store: Store; owns(): boolean; enabled(): boolean };
export type TrialMode = 'preview' | 'inspect' | 'qualify' | 'promote' | 'reconcile' | 'revoke';

function verifyCheckpoint(dir: string) {
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
        const file = stat(database(dir) + suffix);
        if ((!suffix || file) && (!file?.isFile() || file.nlink !== 1)) throw Error('Invalid trial checkpoint');
    }
    const db = new DatabaseSync(database(dir), { readOnly: true });
    try { return observerProof(db); }
    finally { db.close(); }
}

/** Keep previews and receipt inspection off the live Store's startup and migration path. */
async function cloneCheckpoint(dir: string, destination: string, expected: string) {
    const db = new DatabaseSync(database(dir), { readOnly: true });
    try { await backup(db, database(destination)); }
    finally { db.close(); }
    if (verifyCheckpoint(destination) !== expected) throw Error('Checkpoint changed during preview');
}

function claimTrial(store: Store, mode: TrialMode, id: string) {
    const work = { projectId: project.id, kind: 'reconciliation' as const, id: 'one-repair' };
    return store.transaction(() => {
        const stage = 'app-trial/' + id;
        const previous = store.activeClaims();
        const pending = store.db.prepare("SELECT id,status FROM effects WHERE status IN ('prepared','dispatching','uncertain')").all();
        // Under the exclusive lock only the same request can recover its own interrupted claim.
        if (previous.length > 1 || previous.some(c => c.owner !== 'overlord' || c.stage !== stage ||
            c.status !== 'running' || !isDeepStrictEqual(c.work, work)) ||
            pending.some(row => row.id !== id ||
                (row.status === 'prepared' ? mode !== 'qualify' && mode !== 'revoke' : mode !== 'reconcile')))
            throw Error('Reconcile the earlier checkpoint operation first');
        for (const claim of previous) store.finishClaim(claim.id, 'interrupted');
        const claim = store.claimWork(work, 'overlord', stage, 'operations');
        if (!claim) throw Error('Busy checkpoint');
        return claim;
    });
}

/** No trial runs from a wake. The observer, export and operator use the same private mutex. */
export async function withTrialCheckpoint<T>(data: string, mode: TrialMode, id: string, run: (session: TrialSession) => Promise<T>) {
    const dir = join(data, 'overlord'), lockPath = deployLockPath(dir), deploy = deployLockPath(data);
    if (!isAbsolute(data) || !stat(data)?.isDirectory() || !stat(dir)?.isDirectory()) throw Error('Missing observer');
    const lock = acquireDeployLock(dir, 'app-trial');
    let scratch: string | undefined, store: Store | undefined;
    try {
        const owner = readFileSync(lockPath, 'utf8');
        const proof = verifyCheckpoint(dir);
        const enabled = () => !paused(dir) && !stat(deployPaths(data).stop) && !stat(deploy) && !stat(deploy + '.reclaim');
        if (mode === 'preview' || mode === 'inspect') {
            scratch = mkdtempSync(join(tmpdir(), 'overlord-inspect-'));
            await cloneCheckpoint(dir, scratch, proof);
            store = new Store(database(scratch), project, scratch);
            return await run({ store, dir: scratch, enabled: () => false, owns: () => false });
        }
        if ((mode === 'qualify' || mode === 'promote') && !enabled()) throw Error('App trial paused');
        const live = store = new Store(database(dir), project, dir);
        if (observerProof(live.db) !== proof) throw Error('Checkpoint changed at startup');
        const claim = claimTrial(live, mode, id);
        const owns = () => readFileSync(lockPath, 'utf8') === owner && isDeepStrictEqual(live.activeClaims(), [claim]);
        let completed = false;
        try {
            if (!owns()) throw Error('Lost checkpoint claim');
            const result = await run({ store: live, dir, owns, enabled });
            completed = true;
            return result;
        } finally {
            if (owns()) live.finishClaim(claim.id, completed ? 'completed' : 'interrupted');
        }
    } finally {
        try { store?.db.close(); if (scratch) rmSync(scratch, { recursive: true, force: true }); }
        finally { lock.release(); }
    }
}
