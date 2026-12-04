import type { DatabaseSync } from 'node:sqlite';
import { historicalRepairRefusal, reviewRecoverySchema, type ReviewArtifact, type ReviewCompletion, type ReviewDecision, type ReviewRecovery } from './assignment';

export interface ReviewAttempt {
    project: string;
    id: string;
    job: string;
    claim: string;
    created_at: string;
    manifest: ReviewArtifact | null;
    completion: ReviewCompletion | null;
    decision: ReviewDecision | null;
    recovery: ReviewRecovery | null;
}

const table = 'technical_review_attempts';
type RawAttempt = Omit<ReviewAttempt, 'manifest' | 'completion' | 'decision' | 'recovery'> &
    Record<'manifest' | 'completion' | 'decision', string | null> & { recovery?: string | null };
function decode(row: RawAttempt): ReviewAttempt {
    return { ...row, manifest: row.manifest && JSON.parse(row.manifest), completion: row.completion && JSON.parse(row.completion),
        decision: row.decision && JSON.parse(row.decision),
        recovery: row.recovery ? reviewRecoverySchema.parse(JSON.parse(row.recovery)) : null };
}

export function startReviewAttempt(db: DatabaseSync, input: Pick<ReviewAttempt, 'project' | 'id' | 'job' | 'claim' | 'created_at'>) {
    db.prepare(`INSERT INTO ${table}(project,id,job,claim,created_at) VALUES (?,?,?,?,?)`)
        .run(input.project, input.id, input.job, input.claim, input.created_at);
}

export function readReviewAttempt(db: DatabaseSync, project: string, id: string): ReviewAttempt | undefined {
    const row = db.prepare(`SELECT * FROM ${table} WHERE project=? AND id=?`).get(project, id) as unknown as RawAttempt | undefined;
    return row && decode(row);
}

export function listReviewAttempts(db: DatabaseSync, project: string, job: string): ReviewAttempt[] {
    if (!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").get(table)) return [];
    const rows = db.prepare(`SELECT * FROM ${table} WHERE project=? AND job=? ORDER BY created_at,id`).all(project, job);
    return (rows as unknown as RawAttempt[]).map(decode);
}

export function recordReviewManifest(db: DatabaseSync, project: string, id: string, manifest: ReviewArtifact) {
    if (db.prepare(`UPDATE ${table} SET manifest=? WHERE project=? AND id=? AND manifest IS NULL AND decision IS NULL`)
        .run(JSON.stringify(manifest), project, id).changes !== 1) throw new Error('Review assignment was already issued or decided');
}

export function recordReviewCompletion(db: DatabaseSync, project: string, id: string, completion: ReviewCompletion) {
    if (db.prepare(`UPDATE ${table} SET completion=? WHERE project=? AND id=? AND manifest IS NOT NULL AND completion IS NULL AND decision IS NULL`)
        .run(JSON.stringify(completion), project, id).changes !== 1) throw new Error('Review completion was already recorded or refused');
}

export function recordReviewRecovery(db: DatabaseSync, attempt: ReviewAttempt, receipt: ReviewRecovery) {
    const recovery = reviewRecoverySchema.parse(receipt);
    if (!db.isTransaction || attempt.recovery || attempt.decision?.reason !== historicalRepairRefusal ||
        attempt.decision.disposition !== 'declined' || attempt.decision.unresolvedWrite ||
        attempt.id !== recovery.attemptId || attempt.completion?.resultSha256 !== recovery.resultSha256)
        throw new Error('The historical review recovery receipt is ineligible or conflicts');
    const columns = db.prepare(`PRAGMA table_info(${table})`).all();
    if (!columns.some(column => column.name === 'recovery')) db.exec(`ALTER TABLE ${table} ADD COLUMN recovery TEXT`);
    if (db.prepare(`UPDATE ${table} SET recovery=? WHERE project=? AND id=? AND recovery IS NULL AND decision=? AND completion=?`)
        .run(JSON.stringify(recovery), attempt.project, attempt.id, JSON.stringify(attempt.decision), JSON.stringify(attempt.completion)).changes !== 1)
        throw new Error('The original review was changed or recovered already');
}

export function recordReviewDecision(db: DatabaseSync, attempt: ReviewAttempt, decision: ReviewDecision) {
    if (!db.isTransaction) throw new Error('Review decisions must share a transaction with the delivery transition');
    if (db.prepare(`UPDATE ${table} SET decision=? WHERE project=? AND id=? AND decision IS NULL`)
        .run(JSON.stringify(decision), attempt.project, attempt.id).changes !== 1) throw new Error('Review decision already recorded');
}
