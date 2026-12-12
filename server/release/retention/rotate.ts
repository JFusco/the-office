import { realpathSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { approvedReview, approvedTargets } from './approved-targets';
import { previewRetention } from './preview';
import { fingerprint, readInventory } from './read-inventory';
import { removeStaged } from './remove-staged';
import { prove, reviewRetention, type VerifiedSet } from './review';
import { reviewDependencies } from './review-dependencies';
import { RotationLock } from './rotation-lock';
import { RotationJournal, type RotationReceipt } from './rotation-receipt';

function verify(root: string, location: string, expected: VerifiedSet) {
    const directory = join(location, expected.operation);
    const current = readInventory(root, directory, expected.operation);
    if (!isDeepStrictEqual(prove(root, current, directory), expected)) throw Error('Backup proof changed');
}

export function recoverRotation(root: string) {
    const lock = new RotationLock(root);
    try { return new RotationJournal(root, lock).recover(); }
    finally { lock.close(); }
}

/** One explicit operator decision. The input file alone grants no authority. */
export function rotateBackups(root: string, input: unknown, approvedSha256: string, now = new Date()) {
    root = resolve(root);
    const reviewed = approvedReview(input, approvedSha256);
    if (!reviewed.candidates.length || reviewed.rootSha256 !== fingerprint(realpathSync(root))) throw Error('No approved local targets');
    const lock = new RotationLock(root);
    try {
        const journal = new RotationJournal(root, lock);
        if (journal.read()) throw Error('Recover the pending rotation first');
        const prior = journal.read(approvedSha256);
        if (prior) return prior;
        const current = reviewRetention(root, now, lock);
        const pairs = approvedTargets(input, approvedSha256, current);
        if (!pairs.length) throw Error('No approved sets remain eligible');
        const before = previewRetention(root, now, lock);
        if (before.holds.length || before.previewSha256 !== current.previewSha256) throw Error('Changed backup preview');

        const pending: RotationReceipt = {
            version: 1, policyVersion: current.policy.version, reviewSha256: approvedSha256, rootSha256: current.rootSha256,
            status: 'pending', startedAt: now.toISOString(), removing: null, removed: [], restored: [],
            approved: pairs.map(({ target, survivor }) => ({ operation: target.operation, inventorySha256: target.inventorySha256,
                survivor: survivor.operation, survivorSha256: survivor.inventorySha256 })),
        };
        const staged = new Set<string>();
        const identities = (rows: typeof before.sets) => rows.map(s => [s.operation, s.inventorySha256, s.deployed, s.reasons.includes('active-release')]);
        const check = () => {
            const preview = previewRetention(root, now, lock);
            const expected = before.sets.filter(s => !staged.has(s.operation));
            if (preview.holds.length || !isDeepStrictEqual(identities(expected), identities(preview.sets)))
                throw Error('Protected deployment or changed inventory');
            const dependencies = reviewDependencies(root);
            if (pairs.some(p => dependencies.has(p.target.operation) || dependencies.has(p.survivor.operation)))
                throw Error('New incident or deployment dependency');
            lock.check(root);
        };
        const verifyPair = ({ target, survivor }: typeof pairs[number]) => {
            verify(root, journal.directory, target);
            verify(root, join(root, 'backups'), survivor);
        };
        journal.begin(pending);
        try {
            for (const { target } of pairs) {
                check();
                journal.stage(target.operation);
                staged.add(target.operation);
            }
            for (const pair of pairs) verifyPair(pair);
            for (const pair of pairs) {
                let canCancelRemoval = false;
                try {
                    removeStaged(root, pair.target, lock, () => {
                        check();
                        pending.removing = pair.target.operation;
                        journal.save(pending);
                        canCancelRemoval = true;
                        verifyPair(pair);
                        check();
                    }, () => {
                        journal.checkPending();
                        canCancelRemoval = false;
                    });
                } catch (error) {
                    if (canCancelRemoval) {
                        pending.removing = null;
                        journal.save(pending);
                    }
                    throw error;
                }
                pending.removed.push(pair.target.operation);
                pending.removing = null;
                journal.save(pending);
            }
            pending.status = 'completed';
            pending.finishedAt = new Date().toISOString();
            journal.save(pending);
            return pending;
        } catch (error) {
            journal.recover();
            throw error;
        }
    } finally { lock.close(); }
}
