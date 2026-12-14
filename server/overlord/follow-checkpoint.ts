import { lstatSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { displayEnabled } from '../incidents/display-installation';
import { confirmDeliveredDisplay, type Confirmation, type DisplayResult } from './confirm-delivered-display';
import { displayPolicy, displayScope } from './display-authority';
import { acquireDeployLock, deployLockPath } from '../release/deploy-lock';
import { deployPaths } from '../release/deploy-paths';
import { observerProof } from '../release/observer-proof';
import { Store } from '../store/store';
import { followJournal } from './follow-journal';
import { ownsFollow, retireFollow } from './follow-ownership';
import { followPolicy } from './follow-policy';
import { paused } from './observe';
import { database, project } from './read-checkpoint';
import { digest } from './repair-case';
import { reviewedRepair } from './reviewed-repair';
import { positive, requireProof } from './trial-github';

const stat = (path: string) => lstatSync(path, { throwIfNoEntry: false });
type Policy = NonNullable<ReturnType<typeof followPolicy>>;
type Session = { dir: string; store: Store; current(): boolean; journal: ReturnType<typeof followJournal> } & Policy;

function closed(data: string, dir: string) {
    const lock = deployLockPath(data);
    return paused(dir) || !!stat(deployPaths(data).stop) || !!stat(lock) || !!stat(lock + '.reclaim');
}

function inspect<T>(dir: string, read: (db: DatabaseSync) => T) {
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
        const file = stat(database(dir) + suffix);
        if (!suffix || file) requireProof(file?.isFile() && file.nlink === 1);
    }
    const db = new DatabaseSync(database(dir), { readOnly: true });
    try { return read(db); } finally { db.close(); }
}

export function followStatus(dir: string) {
    if (!stat(database(dir))) return [];
    return inspect(dir, db => {
        if (!db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_follow'").get()) return [];
        return db.prepare(`SELECT id AS claim, json_extract(body,'$.source') source, json_extract(body,'$.id') incident, json_extract(body,'$.stage') stage,
            json_extract(body,'$.reason') reason, json_extract(body,'$.diagnosis.route') route,
            CASE WHEN json_extract(body,'$.reviews.preflight.outcome') IN ('approved','refused','scope','fingerprint','session')
                THEN json_extract(body,'$.reviews.preflight.outcome') END proposalReview,
            CASE WHEN json_extract(body,'$.reviews.approve.outcome') IN ('approved','refused','scope','fingerprint','session')
                THEN json_extract(body,'$.reviews.approve.outcome') END candidateReview,
            json_extract(body,'$.issue') issue, json_extract(body,'$.pr') pr, json_extract(body,'$.merge') commitId,
            json_extract(body,'$.independent.commit') independentRelease
            FROM overlord_follow ORDER BY rowid DESC LIMIT 20`).all();
    });
}

/** Hold the private lock only during local checks or a claimed step. Never through controller backup. */
export function withFollowCheckpoint<T>(data: string, selected: boolean, run: (session: Session) => Promise<T>): Promise<T | undefined>;
export function withFollowCheckpoint<T>(data: string, selected: boolean, run: (session: Session) => Promise<T>,
    check: Confirmation | undefined): Promise<T | DisplayResult | undefined>;
export async function withFollowCheckpoint<T>(data: string, selected: boolean, run: (session: Session) => Promise<T>, check?: Confirmation) {
    const dir = join(data, 'overlord');
    if (!stat(dir)?.isDirectory() || !stat(join(dir, 'repair-policy.json')) || closed(data, dir)) return;
    const lock = acquireDeployLock(dir, 'follow');
    let store: Store | undefined;
    try {
        const policy = followPolicy(dir), owner = readFileSync(deployLockPath(dir), 'utf8');
        if (!policy || closed(data, dir)) return;
        const proof = inspect(dir, db => {
            if (!selected && (!db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='overlord_follow'").get() ||
                !db.prepare("SELECT 1 FROM overlord_follow WHERE json_extract(body,'$.stage') NOT IN ('held','done') UNION ALL SELECT 1 FROM work_claims WHERE status='running' AND json_extract(body, '$.stage')='follow' LIMIT 1").get())) return;
            return observerProof(db);
        });
        if (!proof) return;
        const live = store = new Store(database(dir), project, dir);
        requireProof(observerProof(live.db) === proof);
        const scope = displayScope(policy.policy);
        if (!scope) return;
        const current = () => (!scope.probe || displayEnabled(data, scope.probe)) && !closed(data, dir) && !live.state.paused && !live.state.draining &&
            readFileSync(deployLockPath(dir), 'utf8') === owner && followPolicy(dir)?.hash === policy.hash;
        const journal = followJournal(live);
        const row = journal.active();
        if (!row) retireFollow(live, key => {
            const ended = journal.find(key);
            return ended && displayPolicy(policy.policy, ended) ? ended : undefined;
        }, policy.hash, current);
        else {
            // Reconstruct the original scope even after merge, during controller handoff and on restart.
            const bound = displayPolicy(policy.policy, row);
            if (check && (policy.policy.mode === 'diagnose' || bound && scope.probe && policy.hash === row.policy)) {
                const result = await confirmDeliveredDisplay(data, row, { dir, current, store: live, journal, ...policy }, check);
                if (result) return result;
            }
            if (!bound || scope.probe && policy.hash !== row.policy) return;
            if (scope.probe && row.merge) {
                const { key, source, issue, pr, candidate, review, verified } = row;
                if (!candidate || !review || !positive(issue) || !positive(pr)) return;
                const reviewed = reviewedRepair(candidate, review, key, source, 'codex/' + issue + '-repair-' + key.slice(0, 12));
                if (!reviewed || verified?.merge !== digest([key, 'merge', { pr, ...reviewed }])) return;
            }
            policy.policy = bound;
        }
        if (current()) return await run({ dir, current, store: live, journal, ...policy });
    } finally {
        try { store?.db.close(); } finally { lock.release(); }
    }
}

export async function withFollowClaim<T>(session: Session, key: string, pending: string | undefined,
    run: (claim: string, current: () => boolean) => Promise<T>) {
    const { store } = session;
    const scope = displayScope(session.policy);
    requireProof(scope && (!scope.probe || session.policy.grant?.claim === key));
    const work = { projectId: project.id, kind: 'reconciliation' as const, id: key };
    const claim = store.transaction(() => {
        const prior = store.activeClaims();
        requireProof(session.current() && prior.length <= 1 && prior.every(c => ownsFollow(c, key)));
        const waiting = store.db.prepare("SELECT id FROM effects WHERE status IN ('prepared','dispatching','uncertain')").all();
        requireProof(waiting.every(e => e.id === pending));
        for (const c of prior) store.finishClaim(c.id, 'interrupted');
        const fresh = store.claimWork(work, 'Overlord', 'follow', 'operations');
        requireProof(fresh);
        return fresh;
    });
    const owns = () => isDeepStrictEqual(store.activeClaims(), [claim]);
    let completed = false;
    try {
        const result = await run(claim.id, () => owns() && session.current());
        completed = true;
        return result;
    } finally {
        if (owns()) store.finishClaim(claim.id, completed ? 'completed' : 'interrupted');
    }
}
export type FollowSession = Session;
