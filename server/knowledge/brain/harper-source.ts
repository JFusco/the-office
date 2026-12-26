import { holdReason } from '../../office/project-holds';
import type { Store } from '../../store/store';
import { learningDigest } from '../digest';
import { previewEnabled, supportsPreview } from '../preview-store';
import { harperProfile } from './harper-lesson';
import { senderApproval, type Sender } from './harper-sender';

export const lifetime = 72 * 60 * 60 * 1000;
export const practiceIntent = (grantId: string, lessonSha256: string) => 'harper-inbox:' + learningDigest([grantId, lessonSha256]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

function sourceJob(store: Store, source: string) {
    const review = store.state.knowledge?.retrospectives.find(item => item.trigger === 'completed' &&
        learningDigest([store.project.id, item.id]) === source);
    const job = review && store.state.coordination?.jobs?.find(item => item.id === review.jobId);
    return job;
}

function witness(job: NonNullable<ReturnType<typeof sourceJob>>, request: string, created: number, entry: string) {
    return learningDigest([request, created, entry, job.id, job.key, job.detail, job.steps.at(-1)?.result]);
}

// Capture authorization only for the new reference, never at drain time.
// The private preview and completed review stay the authoritative source.
export function authorizeRequest(store: Store, sender: Sender, request: string, source: string, created: number) {
    if (senderApproval(store)?.binding !== sender.binding) return;
    const { db, project } = store;
    const row = db.prepare('SELECT entry FROM brain_preview WHERE project=? AND id=?').get(project.id, source);
    const job = sourceJob(store, source);
    if (!job || holdReason(project, job.key) || typeof row?.entry !== 'string') return;
    db.prepare('INSERT INTO harper_inbox_delivery(request,sender,witness) VALUES(?,?,?)')
        .run(request, sender.binding, witness(job, request, created, row.entry));
}

export function senderEnabled(store: Store) {
    const { state, db, project } = store;
    return previewEnabled() && supportsPreview(store) && !state.paused && !state.draining && !!state.knowledge?.enabled &&
        process.env.OFFICE_HARPER_INBOX === '1' && process.env.OFFICE_HARPER_SEND === '1' &&
        !!db.prepare("SELECT 1 FROM sqlite_schema WHERE type='table' AND name='harper_inbox_delivery'").get() &&
        db.prepare('SELECT enabled FROM brain_preview_settings WHERE project=?').get(project.id)?.enabled === 1;
}

// Reconstruct only fixed public choices. An edited, skipped, expired or
// ungrounded suggestion cannot authorize a send even after a restart.
function inspectRequest(store: Store, requestId: string, sender: Sender) {
    if (!uuid.test(requestId) || requestId === sender.grantId) return;
    const { db, project } = store;
    const row = db.prepare(`SELECT r.source,r.created,r.lesson,d.witness,p.entry FROM harper_inbox_requests r
        JOIN harper_inbox_delivery d USING(request)
        JOIN brain_preview p ON p.project=r.project AND p.id=r.source
        WHERE r.project=? AND r.request=? AND r.binding=? AND d.sender=? AND (p.rating IS NULL OR p.rating='Useful')`)
        .get(project.id, requestId, sender.grantBinding, sender.binding);
    const now = store.clock.now().getTime();
    if (!row || typeof row.created !== 'number' || row.created > now || row.created <= now - lifetime ||
        typeof row.source !== 'string' || typeof row.entry !== 'string') return;
    let entry;
    try { entry = JSON.parse(row.entry); } catch { return; }
    if (!entry || typeof entry !== 'object') return;
    if (entry.label !== 'Proposed practice' || row.source !== entry.key) return;
    const job = sourceJob(store, row.source);
    if (!job || witness(job, requestId, row.created, row.entry) !== row.witness ||
        job.status !== 'completed' || job.ciFollowupKey || job.improvementId || job.pr !== entry.pr ||
        job.head !== entry.candidate || job.mergeCommit !== entry.revision || job.stage !== 'closeout') return;
    const closeout = job.steps.at(-1);
    const index = job.steps.map(step => step.stage).lastIndexOf('validate');
    const validation = job.steps[index]?.result;
    if (closeout?.stage !== 'closeout' || closeout.result.commit !== job.mergeCommit || closeout.result.outcome !== 'passed' ||
        validation?.commit !== job.head || validation.outcome !== 'passed' ||
        entry.evidenceId !== `job:${job.id}:validate:${index + 1}:${learningDigest(validation)}`) return;
    const lesson = harperProfile(validation.summary)?.lesson(entry);
    if (!lesson) return;
    const lessonSha256 = learningDigest(lesson);
    if (lessonSha256 !== row.lesson) return;
    if (holdReason(project, job.key)) return 'held';
    return { sender, requestId, lessonSha256, lesson };
}

export function readRequest(store: Store, requestId: string) {
    if (!senderEnabled(store)) return;
    const sender = senderApproval(store);
    if (!sender) return;
    const value = inspectRequest(store, requestId, sender);
    if (value !== 'held') return value;
}
export type HarperRequest = NonNullable<ReturnType<typeof readRequest>>;

// Free sender capacity before admission. A staging-only row retains its
// original lifetime and cannot turn into a sender request.
// The local preview and Effects survive this deletion. A hold is temporary.
export function pruneRequests(store: Store, sender: Sender) {
    if (senderApproval(store)?.binding !== sender.binding || !store.db.isTransaction) return false;
    const { db, project } = store;
    db.exec(`CREATE TABLE IF NOT EXISTS harper_inbox_delivery (
        request TEXT PRIMARY KEY REFERENCES harper_inbox_requests(request) ON DELETE CASCADE,
        sender TEXT NOT NULL, witness TEXT NOT NULL, after INTEGER NOT NULL DEFAULT 0, status TEXT);
        CREATE TABLE IF NOT EXISTS harper_inbox_observed (
        practice TEXT PRIMARY KEY, project TEXT NOT NULL, scope TEXT NOT NULL)`);
    db.prepare('DELETE FROM harper_inbox_observed WHERE project=? AND scope<>?')
        .run(project.id, learningDigest(sender.grantId));
    const rows = db.prepare(`SELECT request, status FROM harper_inbox_requests JOIN harper_inbox_delivery USING(request)
        WHERE project=? LIMIT 12`).all(project.id);
    for (const row of rows) {
        try {
            if ((row.status == null || row.status === 'pending') && inspectRequest(store, String(row.request), sender)) continue;
            db.prepare('DELETE FROM harper_inbox_requests WHERE project=? AND request=?').run(project.id, row.request);
        } catch (error) { if (!db.isTransaction) throw error; }
    }
    return true;
}

// A pre-existing positive receipt proves intake, not authorship by a local
// Effect. Remember that distinction even when its queue slot is freed.
export function observedPractice(store: Store, practice: string) {
    return !!store.db.prepare('SELECT 1 FROM harper_inbox_observed WHERE project=? AND practice=?')
        .get(store.project.id, practice);
}

export function recordObservation(store: Store, practice: string, sender: Sender) {
    store.db.prepare('INSERT OR IGNORE INTO harper_inbox_observed(practice,project,scope) VALUES(?,?,?)')
        .run(practice, store.project.id, learningDigest(sender.grantId));
}
