import { randomUUID } from 'node:crypto';
import { holdReason } from '../../office/project-holds';
import type { Store } from '../../store/store';
import { learningDigest } from '../digest';
import { harperGrant } from './harper-grant';
import { harperProfile, type SuggestionText } from './harper-lesson';
import { senderApproval } from './harper-sender';
import { authorizeRequest, lifetime, observedPractice, practiceIntent, pruneRequests } from './harper-source';

// The review owns the transaction. A rolled-back review cannot leave an
// outbound request. Only durable references and hashes go in this private table.
export function harperOffer(store: Store, summary: string, jobKey?: string) {
    const held = () => jobKey && holdReason(store.project, jobKey);
    const approval = harperGrant(store);
    if (!approval || held()) return;
    const profile = harperProfile(summary);
    if (!profile) return;
    const sender = senderApproval(store);
    return {
        instruction: profile.instruction,
        record(entry: SuggestionText & { key: string }) {
            const { db, project } = store;
            const lesson = profile.lesson(entry);
            if (!lesson || held() || !db.isTransaction || harperGrant(store)?.binding !== approval.binding) return;
            try {
                db.exec(`CREATE TABLE IF NOT EXISTS harper_inbox_requests (
                    project TEXT NOT NULL, source TEXT PRIMARY KEY, request TEXT UNIQUE NOT NULL,
                    binding TEXT NOT NULL, lesson TEXT NOT NULL, created INTEGER NOT NULL,
                    UNIQUE(project, binding, lesson))`);
                const now = store.clock.now().getTime();
                db.prepare(`DELETE FROM harper_inbox_requests WHERE project=? AND
                    (created<=? OR source NOT IN (SELECT id FROM brain_preview WHERE project=?))`)
                    .run(project.id, now - lifetime, project.id);
                const hash = learningDigest(lesson);
                const active = sender && pruneRequests(store, sender) ? sender : undefined;
                if (active) {
                    // A later rewording cannot occupy a second slot for a
                    // practice that already has a durable intent.
                    const practice = practiceIntent(active.grantId, hash);
                    if (store.getEffect(practice) || observedPractice(store, practice)) return;
                }
                const request = randomUUID();
                const inserted = db.prepare(`INSERT INTO harper_inbox_requests(project,source,request,binding,lesson,created)
                    SELECT ?,?,?,?,?,? WHERE (SELECT count(*) FROM harper_inbox_requests WHERE project=?) < 12
                    ON CONFLICT DO NOTHING`)
                    .run(project.id, entry.key, request, approval.binding, hash, now, project.id);
                if (active && inserted.changes === 1) authorizeRequest(store, active, request, entry.key, now);
            } catch (error) {
                if (!db.isTransaction) throw error;
                // Optional staging cannot turn a successful retrospective into another model call.
            }
        },
    };
}
