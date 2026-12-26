import { DatabaseSync } from 'node:sqlite';
import { beginAttempt } from './review/attempt';
import type { Review } from './review/selection';
import { lstatSync, mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';

// A manual CLI has no service scheduler. One per-user SQLite writer lock spans
// both clients and every checkout. Before spawn, replace it with a durable hold.
// A dead owner can free preflight, never authorize replay of a possible launch.
export function reserve(directory: string, now: () => number) {
    mkdirSync(directory, { recursive: true, mode: 0o700 });
    const path = join(directory, 'manual.sqlite');
    const dir = lstatSync(directory);
    if (realpathSync(directory) !== directory || dir.uid !== process.getuid?.() || (dir.mode & 0o077))
        throw Error('Unsafe reservation directory');
    const file = lstatSync(path, { throwIfNoEntry: false });
    if (file && (!file.isFile() || file.nlink !== 1 || file.uid !== dir.uid)) throw Error('Unsafe reservation file');
    const db = new DatabaseSync(path);
    try {
        db.exec('PRAGMA synchronous=FULL; BEGIN IMMEDIATE; CREATE TABLE IF NOT EXISTS pending(id INTEGER PRIMARY KEY CHECK(id=1))');
        if (db.prepare('SELECT id FROM pending').get()) throw Error('Outstanding launch');
    } catch (error) { db.close(); throw error; }
    const start = now();
    let dispatched = false;
    let finish: ReturnType<typeof beginAttempt> | undefined;
    return {
        assertCurrent() {
            const time = now();
            if (!db.isTransaction || dispatched || time < start || time >= start + 120_000) throw Error('Claim lost');
        },
        dispatch(comparison?: { review: Review; identity: string }) {
            this.assertCurrent();
            if (comparison) finish = beginAttempt(db, comparison.review, comparison.identity);
            db.exec('INSERT INTO pending VALUES(1); COMMIT');
            dispatched = true;
        },
        heldDirectory() {
            const current = lstatSync(directory);
            if (!dispatched || !current.isDirectory() || realpathSync(directory) !== directory ||
                current.dev !== dir.dev || current.ino !== dir.ino || current.uid !== dir.uid || (current.mode & 0o077))
                throw Error('Unsafe evidence directory');
            return directory;
        },
        release(outcome?: string) {
            if (!dispatched) throw Error('Cannot clear launch');
            // A failed write leaves the original hold and pending attempt intact.
            db.exec('BEGIN IMMEDIATE');
            finish?.(outcome);
            if (db.prepare('DELETE FROM pending WHERE id=1').run().changes !== 1)
                throw Error('Cannot clear launch');
            db.exec('COMMIT');
            dispatched = false;
        },
        close() { db.close(); },
    };
}
