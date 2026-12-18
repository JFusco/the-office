import type { DatabaseSync } from 'node:sqlite';
export function initializeStoreSchema(db: DatabaseSync): void {
    db.exec(`
    CREATE TABLE IF NOT EXISTS investigation_log (sequence INTEGER PRIMARY KEY, thread TEXT NOT NULL, body TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS investigation_thread ON investigation_log(thread, sequence DESC);
    CREATE TABLE IF NOT EXISTS investigation_controls (
        sequence INTEGER PRIMARY KEY, thread TEXT NOT NULL, at TEXT NOT NULL, paused INTEGER NOT NULL CHECK(paused IN (0,1))
    );
    CREATE INDEX IF NOT EXISTS investigation_control_thread ON investigation_controls(thread, sequence DESC);
    CREATE TABLE IF NOT EXISTS overlord_recoveries (
        sequence INTEGER PRIMARY KEY, case_key TEXT NOT NULL, updated_at TEXT NOT NULL, body TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS recovery_case ON overlord_recoveries(case_key, sequence DESC);
    CREATE TABLE IF NOT EXISTS sign_in_return_tries (selection TEXT PRIMARY KEY, job TEXT NOT NULL, at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS technical_review_attempts (
        project TEXT NOT NULL, id TEXT NOT NULL, job TEXT NOT NULL, claim TEXT NOT NULL, created_at TEXT NOT NULL,
        manifest TEXT, completion TEXT, decision TEXT, recovery TEXT, PRIMARY KEY(project,id)
    );
    CREATE INDEX IF NOT EXISTS technical_review_job ON technical_review_attempts(project,job);
    CREATE TABLE IF NOT EXISTS feature_assessments (id TEXT PRIMARY KEY, project_id TEXT NOT NULL, ticket_key TEXT NOT NULL, body TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS feature_assessment_ticket ON feature_assessments(project_id,ticket_key);
    CREATE TABLE IF NOT EXISTS cms_source_handoff_observations (
        project_id TEXT NOT NULL, subject TEXT NOT NULL, run INTEGER NOT NULL, attempt INTEGER NOT NULL, body TEXT NOT NULL,
        PRIMARY KEY(project_id,subject,run,attempt)
    );
    CREATE TABLE IF NOT EXISTS feature_evidence_captures (project_id TEXT NOT NULL,target TEXT NOT NULL,body TEXT NOT NULL,PRIMARY KEY(project_id,target));
    CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS state_parts (key TEXT PRIMARY KEY, position INTEGER NOT NULL, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, ticket TEXT NOT NULL, stage TEXT NOT NULL, status TEXT NOT NULL, session TEXT, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS lock (name TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS effects (id TEXT PRIMARY KEY, work_key TEXT NOT NULL, status TEXT NOT NULL, body TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS effects_work_key ON effects(work_key);
    CREATE TABLE IF NOT EXISTS work_claims (id TEXT PRIMARY KEY, work_key TEXT NOT NULL, status TEXT NOT NULL, body TEXT NOT NULL);
    CREATE UNIQUE INDEX IF NOT EXISTS active_work_claim ON work_claims(work_key) WHERE status IN ('running','stopping');
    CREATE INDEX IF NOT EXISTS unfinished_work_claim ON work_claims(work_key) WHERE status <> 'completed';
    CREATE TABLE IF NOT EXISTS goal_review_applications (review_id TEXT NOT NULL, project_id TEXT NOT NULL, goal_id TEXT NOT NULL, at TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(review_id,project_id,goal_id));
    CREATE INDEX IF NOT EXISTS goal_application_history ON goal_review_applications(project_id,goal_id,at);
    CREATE TABLE IF NOT EXISTS queue_observations (work_key TEXT NOT NULL,stage TEXT NOT NULL,enqueued_at TEXT NOT NULL,ready_at TEXT NOT NULL,PRIMARY KEY(work_key,stage));
    CREATE TABLE IF NOT EXISTS queue_timings (claim_id TEXT PRIMARY KEY,work_key TEXT NOT NULL,body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS admissions (seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ref TEXT NOT NULL, at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS github_write_routes (project_id TEXT NOT NULL, operation TEXT NOT NULL, activation_effect_id TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('active','revoked')), PRIMARY KEY(project_id,operation));
    CREATE INDEX IF NOT EXISTS effects_app_writer ON effects(json_extract(body,'$.writer.operation')) WHERE json_extract(body,'$.writer.principal')='app';
  `);
}
