import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { approvedTargets } from '../../../../server/release/retention/approved-targets';
import { reviewRetention } from '../../../../server/release/retention/review';
import { fixture } from './fixture';
import { reviewFixture } from './review-fixture';

test('a repeated local review binds the candidate, newer survivor and complete deployment proof', async () => {
    const { root, now, sets, control } = await reviewFixture();
    const original = reviewRetention(root, now);
    expect(original.holds).toEqual([]);
    expect(original.candidates.map(c => c.target.operation)).toEqual([sets[1].operation, sets[0].operation]);
    expect(original.candidates.every(c => c.survivor.operation === sets[6].operation)).toBe(true);
    expect(reviewRetention(root, now)).toEqual(original);
    expect(JSON.stringify(original)).not.toContain(root);
    const db = new DatabaseSync(control);
    try {
        db.prepare('INSERT INTO incidents(id,body) VALUES(?,?)').run('fix', JSON.stringify({ release: { operation: sets[1].operation } }));
    } finally { db.close(); }
    const fresh = reviewRetention(root, now);
    expect(approvedTargets(original, original.reviewSha256, fresh).map(c => c.target.operation)).toEqual([sets[0].operation]);
    writeFileSync(join(root, 'deploy.lock'), 'held');
    expect(reviewRetention(root, now)).toMatchObject({ candidates: [], holds: ['deployment-lock'] });
});

test('changed same-size bytes fail the drill, including when the newest verified copy must be retained instead', async () => {
    const { root, now, sets } = await reviewFixture();
    for (const set of sets.slice(2)) {
        const db = join(set.directory, 'office-control.sqlite');
        const bytes = readFileSync(db);
        bytes[0] ^= 1;
        writeFileSync(db, bytes);
    }
    const result = reviewRetention(root, now);
    expect(result.holds).toEqual([]);
    expect(result.candidates).toMatchObject([{ target: { operation: sets[0].operation }, survivor: { operation: sets[1].operation } }]);
    expect(result.kept).toContainEqual({ operation: sets[1].operation, reasons: ['newest-verified-layout'] });
    writeFileSync(sets[1].outcome, '{}');
    expect(reviewRetention(root, now).candidates).toEqual([]);
});

test('metadata-only legacy sets never qualify even without any Office ledgers', () => {
    const { root, add } = fixture();
    for (let n = 0; n < 7; n++) add(n);
    const result = reviewRetention(root, new Date('2026-12-12T12:00:00Z'));
    expect(result.candidates).toEqual([]);
    expect(result.kept.every(item => item.reasons.includes('legacy-unverified'))).toBe(true);
});
