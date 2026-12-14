import { captureLearning } from '../knowledge/learning-events';
import type { Store } from '../store/store';
import type { RecoveryCase } from './recovery-cases';
import { teachPlanning } from './planning-recovery';
import { sourceLearning } from './source-learning';

export type Outcome = { state: 'verified' | 'held' | 'waiting'; reason: string; proof?: string; competing?: true };
export type FollowUp = RecoveryCase & Outcome & {
    owner: 'Overlord'; withdrawn?: true; attempt: number; at: string; nextAt: string | null; claim: string; release: string;
};

export function caseHistory(store: Store): FollowUp[] {
    return store.db.prepare(`SELECT body FROM overlord_recoveries WHERE sequence IN
        (SELECT MAX(sequence) FROM overlord_recoveries GROUP BY case_key) ORDER BY sequence DESC LIMIT 100`)
        .all().map(row => JSON.parse(String(row.body)));
}

export function priorCase(store: Store, key: string): FollowUp | undefined {
    const row = store.db.prepare('SELECT body FROM overlord_recoveries WHERE case_key=? ORDER BY sequence DESC LIMIT 1').get(key);
    return row && JSON.parse(String(row.body));
}

function write(store: Store, row: FollowUp) {
    store.db.prepare('INSERT INTO overlord_recoveries(case_key,updated_at,body) VALUES(?,?,?)')
        .run(row.key, row.at, JSON.stringify(row));
    return row;
}

/** A previously closed row showing up as blocked again invalidates its old outcome.
 * Retain the receipt for inspection, never repeat a completed action to conceal drift. */
export function recheckCase(store: Store, item: RecoveryCase) {
    const row = priorCase(store, item.key);
    if (!row) return;
    const interrupted = row.state === 'waiting' && row.attempt >= 3 && !store.activeClaims().some(c => c.id === row.claim);
    if (row.state !== 'verified' && !interrupted) return row;
    const reason = interrupted ? 'Final check interrupted. Inspect the original receipts before another attempt.'
        : 'Work blocked again after verification. Inspect the original proof and changed evidence.';
    return write(store, { ...row, state: 'held', reason, nextAt: null, at: store.clock.now().toISOString(),
        ...(!interrupted ? { withdrawn: true as const } : {}) });
}

/** A repeat wake reads the prior decision. A process interruption spends the attempt.
 * Only a read-only recheck may be scheduled again, and only until its budget is spent. */
export function due(row: FollowUp | undefined, item: RecoveryCase, now: Date) {
    if (!row) return true;
    if (row.state === 'verified' || row.withdrawn) return false;
    if (row.state === 'held') {
        // One material referral per planning stop. A changed account of the same episode
        // cannot recast a worker mistake as a harness problem or supersede the first receipt.
        if (row.route === 'planningWorker' || row.route === 'planningHarness') return false;
        if (row.route === 'planningRestart' && row.competing && row.nextAt)
            return Date.parse(row.nextAt) <= +now;
        return row.evidence !== item.evidence;
    }
    return row.state === 'waiting' && row.attempt < 3 && row.nextAt !== null && Date.parse(row.nextAt) <= +now;
}

export function reserveCases(store: Store, batch: RecoveryCase[], release: string) {
    const now = store.clock.now();
    if (!batch.length || !batch.every(item => due(priorCase(store, item.key), item, now))) return [];
    return store.transaction(() => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: 'overlord-recovery' },
            'Overlord', 'overlord-recovery', 'operations');
        if (!claim) return [];
        return batch.map(item => {
            const previous = priorCase(store, item.key);
            // A competing hold leaves its reserved read attempt available for the next check.
            const attempt = previous && (previous.state === 'waiting' || previous.evidence === item.evidence)
                ? previous.attempt + (previous.competing ? 0 : 1) : 1;
            return write(store, { ...item, release, attempt, owner: 'Overlord', claim: claim.id,
                at: now.toISOString(), state: 'waiting', reason: 'Checking original evidence. Reconcile the claim before another check.',
                nextAt: new Date(+now + 15 * 60000).toISOString() });
        });
    });
}

/** Record the domain receipt and its learning opportunity in the same local transaction.
 * A shared provider read teaches once, even if it settles several copies of a failure. */
export function finishCases(store: Store, batch: FollowUp[], result: Outcome) {
    const first = batch[0], now = store.clock.now();
    const verified = result.state === 'verified' && !!result.proof;
    if (result.state === 'verified' && !verified) throw Error('Recovery lacks a receipt');
    return store.transaction(() => {
        const active = store.activeClaims().find(row => row.id === first.claim);
        if (!active || active.stage !== 'overlord-recovery' || active.status !== 'running') throw Error('Inactive recovery claim');
        const saved = batch.map(item => {
            const row = priorCase(store, item.key);
            if (!row || row.claim !== first.claim || row.state !== 'waiting') throw Error('Recovery claim changed');
            const waiting = result.state === 'waiting' && row.attempt < 3;
            const exhausted = result.state === 'waiting' && !waiting;
            const reason = (exhausted ? 'Read budget spent. ' : '') + result.reason;
            return write(store, { ...item, ...result, state: exhausted ? 'held' : result.state,
                reason: reason.replace(/[^ -~]/g, ' ').slice(0, 160), at: now.toISOString(),
                nextAt: first.route === 'planningRestart' && result.competing ? new Date(+now + 30 * 60000).toISOString() :
                    waiting ? new Date(+now + (2 ** row.attempt) * 300000).toISOString() : null });
        });
        if (result.state === 'held' && (first.route === 'planningWorker' || first.route === 'planningHarness'))
            teachPlanning(store, first, first.route);
        else if (verified && first.route !== 'planningRestart') {
            const subject = { kind: first.route === 'reader' ? 'message' as const : 'maintenance' as const, id: first.id };
            const comparison = first.route === 'source' ? sourceLearning(store.state, batch, result.proof) : undefined;
            captureLearning(store, subject, '', 'overlord-reconciliation', first.key, {
                verified, check: first.route, decision: 'reconciled', proof: { digest: result.proof }, cases: saved.length,
                ...(comparison && { comparison }),
            }, result.reason, 'work', true);
        }
        store.finishClaim(first.claim, 'completed');
        store.emit('overlord-recovery', 'Overlord checked ' + batch.length + ' ' + first.route + ' case(s). ' + saved[0].reason, 'it');
        return saved;
    });
}
