import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { cases } from './cases';
import { reviewChoice } from './reply';
import type { Review } from './selection';

// The caller holds the pilot write transaction. Position is fixed by the
// requested case and approach. There is only one attempt at each position.
export function beginAttempt(db: DatabaseSync, review: Review, identity: string) {
    const { run, id, approach } = review;
    if (!run || !/^[a-f0-9]{32}$/.test(run) || !identity) throw Error('Invalid comparison');
    const account = createHash('sha256').update(run + identity).digest('hex');
    db.exec(`CREATE TABLE IF NOT EXISTS claude_reviews (
        run TEXT NOT NULL, case_id TEXT NOT NULL, approach TEXT NOT NULL,
        account TEXT NOT NULL, outcome TEXT, PRIMARY KEY (run, case_id, approach)
    )`);
    const prior = db.prepare('SELECT account, outcome FROM claude_reviews WHERE run = ?').all(run);
    const pair = Math.floor(prior.length / 2);
    const next = (pair + prior.length) % 2 === 0 ? 'native' : 'checklist';
    if (prior.length >= 20 || id !== cases[pair] || approach !== next ||
        prior.some(row => row.account !== account || !completed(row.outcome))) throw Error('Unavailable comparison position');

    db.prepare('INSERT INTO claude_reviews (run, case_id, approach, account) VALUES (?, ?, ?, ?)')
        .run(run, id, approach, account);
    const finish = (outcome?: string) => {
        if (!outcome || (outcome !== 'limit' && !completed(outcome))) throw Error('Unverified outcome');
        const write = db.prepare(`UPDATE claude_reviews SET outcome = ?
            WHERE run = ? AND case_id = ? AND approach = ? AND account = ? AND outcome IS NULL`);
        if (write.run(outcome, run, id, approach, account).changes !== 1) throw Error('Missing attempt');
    };
    return { startup: prior.length === 0, finish };
}

function completed(value: unknown) {
    return value === 'format-invalid' || reviewChoice.safeParse(value).success;
}
