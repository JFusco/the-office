import { randomUUID } from 'node:crypto';
import type { Store } from '../../store/store';
import { learningDigest } from '../digest';
import { harperGrant } from './harper-grant';
import { harperProfile, type SuggestionText } from './harper-lesson';

const lifetime = 72 * 60 * 60 * 1000;

// The review owns the transaction. A rolled-back review cannot leave an
// outbound request. Only durable references and hashes go in this private table.
export function harperOffer(store: Store, summary: string) {
    const approval = harperGrant(store);
    if (!approval) return;
    const profile = harperProfile(summary);
    if (!profile) return;
    return {
        instruction: profile.instruction,
        record(entry: SuggestionText & { key: string }) {
            const { db, project } = store;
            const lesson = profile.lesson(entry);
            if (!lesson || !db.isTransaction || harperGrant(store)?.binding !== approval.binding) return;
            try {
                db.exec(`CREATE TABLE IF NOT EXISTS harper_inbox_requests (
                    project TEXT NOT NULL, source TEXT PRIMARY KEY, request TEXT UNIQUE NOT NULL,
                    binding TEXT NOT NULL, lesson TEXT NOT NULL, created INTEGER NOT NULL,
                    UNIQUE(project, binding, lesson))`);
                const now = store.clock.now().getTime();
                db.prepare(`DELETE FROM harper_inbox_requests WHERE project=? AND
                    (created<=? OR source NOT IN (SELECT id FROM brain_preview WHERE project=?))`)
                    .run(project.id, now - lifetime, project.id);
                db.prepare(`INSERT INTO harper_inbox_requests(project,source,request,binding,lesson,created)
                    SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM harper_inbox_requests WHERE project=?) < 12
                    ON CONFLICT DO NOTHING`)
                    .run(project.id, entry.key, randomUUID(), approval.binding, learningDigest(lesson), now, project.id);
            } catch {
                // Optional staging cannot turn a successful retrospective into another model call.
            }
        },
    };
}
