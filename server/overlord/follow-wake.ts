import { lstatSync, mkdirSync, readdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { acquireDeployLock, type DeployLock } from '../release/deploy-lock';
import { holdReason } from './repair-stop';
import { repairPairWait } from './authorize-repair';
import { withFollowCheckpoint, withFollowClaim, type FollowSession } from './follow-checkpoint';
import { isDisplayRecovery } from '../incidents/display-check';
import { displayPolicy, permittedDisplay } from './display-authority';
import { activatedFollow, deployFollow } from './follow-deploy';
import { followOffice } from './follow-office';
import { repairPairReady } from './repair-pair';
import { operations, permitsRepair } from './follow-operations';
import type { Follow } from './follow-repair';
import type { Observation } from './read-office';
import { repairCase } from './repair-case';
import { requireProof } from './trial-github';

type Wake = { status?: string; mode?: string; observation?: Observation };
const live = { operations, deployFollow, followOffice };

function caseDirectory(session: FollowSession, key: string) {
    requireProof(/^[0-9a-f]{64}$/.test(key));
    const dir = join(session.dir, key);
    if (!lstatSync(dir, { throwIfNoEntry: false })) mkdirSync(dir, { mode: 0o700 });
    const file = lstatSync(dir);
    requireProof(realpathSync(dir) === dir && file.isDirectory() && file.uid === process.getuid?.() && !(file.mode & 0o077));
    return dir;
}

async function choose(data: string, session: FollowSession, observed: Observation | undefined, office: ReturnType<typeof followOffice>) {
    const active = session.journal.active();
    if (active) return { row: active };
    if (!observed || session.store.activeClaims().length) return;
    let waiting: string | undefined;
    for (const item of observed.rows.filter(r => r.candidate)) {
        const entry = await office.active(item.id);
        if (!entry || entry.instance !== observed.instance || entry.source !== observed.commit ||
            entry.incident.fingerprint !== item.cause) continue;
        const { key, subjects } = repairCase(entry.incident);
        // Do not consume a real probe in diagnosis mode or borrow its authority for an ordinary ticket.
        if (isDisplayRecovery(entry.incident) || session.policy.pilot) {
            const bound = displayPolicy(session.policy, { source: entry.source, id: item.id, key });
            if (!bound || !permittedDisplay(bound, entry.incident, entry.source)) continue;
            session.policy = bound;
        }
        if (!isDeepStrictEqual(subjects.map(s => s.digest).sort(), [...item.digests].sort())) continue;
        if (session.journal.find(key)) continue;
        const row: Follow = { id: item.id, instance: entry.instance, source: entry.source, key,
            policy: session.hash, stage: 'diagnose', reason: 'Check the current episode and owner.', verified: {} };
        // A diagnosis-only hold permanently consumes a case. Keep an unready delivery eligible for a later wake.
        if (session.policy.mode === 'deliver') {
            if (!permitsRepair(row, entry.incident, session)) continue;
            if (!await repairPairReady(session.policy, data, session.current)) {
                waiting = row.id;
                continue;
            }
        }
        requireProof(session.current());
        session.journal.save(row);
        return { row };
    }
    if (waiting && session.current()) return { wait: { incident: waiting, reason: repairPairWait } };
}

/** One step per wake. A prior claim survives observation backoff and an interrupted App response.
 * Only its original action can reconcile it. No open selection is required to observe a fix. */
export async function followWake(data: string, port: number, result: Wake, wiring = live) {
    const observed = result.mode === 'drive' && result.status === 'checked' &&
        result.observation?.reason === 'observed' ? result.observation : undefined;
    if (!observed && result.status !== 'reconcile') return;
    let controller: DeployLock | undefined;
    try {
        return await progress(data, port, observed, wiring, dir => { controller = acquireDeployLock(dir, 'controller'); });
    } finally { controller?.release(); }
}

async function progress(data: string, port: number, observed: Observation | undefined, wiring: typeof live,
    reserve: (dir: string) => void) {
    const office = wiring.followOffice(data, port);
    const confirmation = observed?.commit ? { commit: observed.commit, office } : observed ? undefined : { office };
    const outcome = await withFollowCheckpoint(data, !!observed?.selected, async session => {
        const selection = await choose(data, session, observed, office);
        if (!selection?.row) return selection?.wait;
        const { row } = selection;
        if (row.policy !== session.hash) {
            row.reason = 'Reconcile the original policy and case before proceeding.';
            session.journal.save(row);
            return { reason: row.reason };
        }
        const dir = caseDirectory(session, row.key);
        if (row.launch === 'reserved') {
            // The first wake owns this independent PID lock through controller return. A later
            // owner can only acknowledge the active release or surface the interrupted operation.
            try { reserve(dir); } catch { return { reason: 'Wait for the reserved controller.' }; }
            const landed = activatedFollow(data, row);
            if (!session.current()) return;
            row.stage = landed ? 'observe' : 'held';
            if (landed) row.launch = 'returned';
            row.reason = landed ? 'Read the Office outcomes for the active release.' : 'Inspect the original controller journal. Launch already reserved.';
            session.journal.save(row);
            return { reason: row.reason };
        }
        return withFollowClaim(session, row.key, row.pending?.intent, async (claim, current) => {
            let launch: Follow | undefined;
            try {
                const run = wiring.operations({ session, row, current, dir, data, office });
                const progress = await run.step(claim, value => { reserve(dir); launch = value; });
                return { progress, launch, dir, policy: session.policy };
            } catch (error) {
                const saved = session.journal.find(row.key)!;
                const uncertain = saved.pending || saved.binding || saved.launch;
                if (current()) {
                    const attempts = readdirSync(dir).filter(n => /^[a-f0-9]{64}\.attempts\.json$/.test(n));
                    if (!uncertain && (saved.stage === 'diagnose' || saved.stage === 'prepare') &&
                        attempts.length > (saved.diagnosis ? 1 : 0) && !saved.candidate && !saved.merge && !saved.verified.merge) {
                        saved.stage = 'held';
                        saved.reason = holdReason(error);
                    } else saved.reason = uncertain ? 'Read back the original action before proceeding.'
                        : 'Recheck Office ownership, the exact head and provider evidence.';
                    session.journal.save(saved);
                }
                return { reason: saved.reason };
            }
        });
    }, confirmation);
    if (!outcome || !('progress' in outcome)) return outcome;
    if (!outcome.launch) return outcome.progress;
    const { launch: row, policy, dir } = outcome;
    // The deployment controller takes the private lock for a verified snapshot. Do not hold it
    // while the controller runs. Reacquire briefly to check the original reservation and ownership.
    let reservation = row;
    const check = async (manifestDigest?: string, expectedMain?: string) => !!await withFollowCheckpoint(data, false, async session => {
        if (row.launch !== 'reserved' || !row.fixEvent || row.manifestDigest !== undefined ||
            !isDeepStrictEqual(session.journal.active(), row) || session.hash !== row.policy ||
            session.store.activeClaims().length || session.store.db.prepare(
                "SELECT 1 FROM effects WHERE status IN ('prepared','dispatching','uncertain')").get()) return false;
        const input = { data, dir, row, office, session, current: session.current };
        if (!await wiring.operations(input).idle(expectedMain) || !session.current()) return false;
        if (manifestDigest !== undefined) {
            if (!/^[a-f0-9]{64}$/.test(manifestDigest)) return false;
            reservation = { ...row, manifestDigest };
            session.journal.save(reservation);
        }
        return true;
    });
    const ok = await wiring.deployFollow({ data, dir, row, policy, current: tip => check(undefined, tip), recordBuild: check });
    return withFollowCheckpoint(data, false, async session => {
        const saved = session.journal.active();
        if (!saved || !isDeepStrictEqual(saved, reservation) || session.hash !== row.policy) return;
        const landed = ok && activatedFollow(data, saved);
        if (!session.current()) return;
        saved.stage = landed ? 'observe' : 'held';
        saved.launch = 'returned';
        saved.reason = landed ? 'Verify the active release and each Office outcome.' : 'Inspect the controller journal before proceeding.';
        session.journal.save(saved);
        return { stage: saved.stage, reason: saved.reason, incident: saved.id };
    });
}
