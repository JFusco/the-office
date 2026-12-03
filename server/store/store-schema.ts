import type { DatabaseSync } from 'node:sqlite';
import { initializeWorkLedgerContinuity } from './work-ledger-continuity';
export function initializeStoreSchema(db: DatabaseSync): void {
    db.exec(`
    CREATE TABLE IF NOT EXISTS sign_in_return_tries (selection TEXT PRIMARY KEY, job TEXT NOT NULL, at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS technical_review_attempts (
        project TEXT NOT NULL, id TEXT NOT NULL, job TEXT NOT NULL, claim TEXT NOT NULL, created_at TEXT NOT NULL,
        manifest TEXT, completion TEXT, decision TEXT, PRIMARY KEY(project,id)
    );
    CREATE INDEX IF NOT EXISTS technical_review_job ON technical_review_attempts(project,job);
    CREATE TABLE IF NOT EXISTS feature_assessments (id TEXT PRIMARY KEY, project_id TEXT NOT NULL, ticket_key TEXT NOT NULL, body TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS feature_assessment_ticket ON feature_assessments(project_id,ticket_key);
    CREATE TABLE IF NOT EXISTS cms_source_handoff_observations (
        project_id TEXT NOT NULL, subject TEXT NOT NULL, run INTEGER NOT NULL, attempt INTEGER NOT NULL, body TEXT NOT NULL,
        PRIMARY KEY(project_id,subject,run,attempt)
    );
    CREATE TABLE IF NOT EXISTS feature_evidence_captures (project_id TEXT NOT NULL,target TEXT NOT NULL,body TEXT NOT NULL,PRIMARY KEY(project_id,target));
    CREATE TABLE IF NOT EXISTS checkpoint_disposition_cases (id TEXT PRIMARY KEY, approval TEXT NOT NULL, custody TEXT NOT NULL, evidence TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS checkpoint_disposition_evidence (id TEXT PRIMARY KEY, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1), body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS state_parts (key TEXT PRIMARY KEY, position INTEGER NOT NULL, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS event_journal_marker (
        id INTEGER PRIMARY KEY CHECK(id=1), generation TEXT NOT NULL, last_id INTEGER NOT NULL,
        discontinuous INTEGER NOT NULL CHECK(discontinuous IN (0,1))
    );
    UPDATE event_journal_marker SET discontinuous=1
        WHERE (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='events'
            AND name IN ('mark_event_append','mark_event_delete','mark_event_edit'))<>3;
    CREATE TRIGGER IF NOT EXISTS mark_event_append AFTER INSERT ON events
        BEGIN
            UPDATE event_journal_marker
                SET discontinuous=discontinuous OR NEW.id<>last_id+1, last_id=MAX(last_id,NEW.id)
                WHERE id=1;
        END;
    CREATE TRIGGER IF NOT EXISTS mark_event_delete AFTER DELETE ON events
        BEGIN
            UPDATE event_journal_marker SET discontinuous=1 WHERE id=1;
        END;
    -- Store.emit finalizes the newly allocated ID without changing the other body fields.
    CREATE TRIGGER IF NOT EXISTS mark_event_edit AFTER UPDATE ON events
        WHEN COALESCE(CASE WHEN json_valid(OLD.body)
            THEN OLD.id=NEW.id AND json_extract(OLD.body,'$.id')=0 AND NEW.body=json_set(OLD.body,'$.id',NEW.id)
            ELSE 0 END,0)=0
        BEGIN
            UPDATE event_journal_marker SET discontinuous=1 WHERE id=1;
        END;
    INSERT INTO event_journal_marker(id,generation,last_id,discontinuous)
        SELECT 1,lower(hex(randomblob(16))),COALESCE((SELECT seq FROM sqlite_sequence WHERE name='events'),0),0
        WHERE NOT EXISTS (SELECT 1 FROM event_journal_marker WHERE id=1);
    CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, ticket TEXT NOT NULL, stage TEXT NOT NULL, status TEXT NOT NULL, session TEXT, body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS lock (name TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS effects (id TEXT PRIMARY KEY, work_key TEXT NOT NULL, status TEXT NOT NULL, body TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS effects_work_key ON effects(work_key);
    CREATE TABLE IF NOT EXISTS work_claims (id TEXT PRIMARY KEY, work_key TEXT NOT NULL, status TEXT NOT NULL, body TEXT NOT NULL);
    CREATE UNIQUE INDEX IF NOT EXISTS active_work_claim ON work_claims(work_key) WHERE status IN ('running','stopping');
    CREATE TABLE IF NOT EXISTS goal_review_applications (review_id TEXT NOT NULL, project_id TEXT NOT NULL, goal_id TEXT NOT NULL, at TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(review_id,project_id,goal_id));
    CREATE INDEX IF NOT EXISTS goal_application_history ON goal_review_applications(project_id,goal_id,at);
    CREATE TABLE IF NOT EXISTS queue_observations (work_key TEXT NOT NULL,stage TEXT NOT NULL,enqueued_at TEXT NOT NULL,ready_at TEXT NOT NULL,PRIMARY KEY(work_key,stage));
    CREATE TABLE IF NOT EXISTS queue_timings (claim_id TEXT PRIMARY KEY,work_key TEXT NOT NULL,body TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS queue_timing_journal_marker (
        id INTEGER PRIMARY KEY CHECK(id=1), generation TEXT NOT NULL, append_count INTEGER NOT NULL,
        discontinuous INTEGER NOT NULL CHECK(discontinuous IN (0,1))
    );
    UPDATE queue_timing_journal_marker SET discontinuous=1
        WHERE (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='queue_timings'
            AND name IN ('mark_queue_timing_append','mark_queue_timing_delete','mark_queue_timing_update'))<>3;
    CREATE TRIGGER IF NOT EXISTS mark_queue_timing_append AFTER INSERT ON queue_timings
        BEGIN
            UPDATE queue_timing_journal_marker SET append_count=append_count+1 WHERE id=1;
        END;
    CREATE TRIGGER IF NOT EXISTS mark_queue_timing_delete AFTER DELETE ON queue_timings
        BEGIN
            UPDATE queue_timing_journal_marker SET discontinuous=1 WHERE id=1;
        END;
    CREATE TRIGGER IF NOT EXISTS mark_queue_timing_update AFTER UPDATE ON queue_timings
        BEGIN
            UPDATE queue_timing_journal_marker SET discontinuous=1 WHERE id=1;
        END;
    INSERT INTO queue_timing_journal_marker(id,generation,append_count,discontinuous)
        SELECT 1,lower(hex(randomblob(16))),(SELECT COUNT(*) FROM queue_timings),0
        WHERE NOT EXISTS (SELECT 1 FROM queue_timing_journal_marker WHERE id=1);
    CREATE TABLE IF NOT EXISTS admissions (seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ref TEXT NOT NULL, at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS admission_journal_marker (
        id INTEGER PRIMARY KEY CHECK(id=1), generation TEXT NOT NULL, last_seq INTEGER NOT NULL, discontinuous INTEGER NOT NULL CHECK(discontinuous IN (0,1))
    );
    CREATE TABLE IF NOT EXISTS admission_journal_handoffs (
        generation TEXT PRIMARY KEY, successor TEXT UNIQUE, last_seq INTEGER NOT NULL,
        discontinuous INTEGER NOT NULL CHECK(discontinuous IN (0,1)), body TEXT NOT NULL
    );
    CREATE TRIGGER IF NOT EXISTS preserve_admission_handoff BEFORE DELETE ON admission_journal_marker
        BEGIN
            INSERT INTO admission_journal_handoffs(generation,last_seq,discontinuous,body)
                SELECT OLD.generation,OLD.last_seq,OLD.discontinuous,
                    json_group_array(json_object('seq',seq,'kind',kind,'ref',ref,'at',at))
                FROM (SELECT seq,kind,ref,at FROM admissions ORDER BY seq);
        END;
    CREATE TRIGGER IF NOT EXISTS mark_unguarded_admission_handoff AFTER DELETE ON admission_journal_marker
        WHEN (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='admissions'
            AND name IN ('mark_admission_append','guard_admission_identity'))<>2
        BEGIN
            UPDATE admission_journal_handoffs SET discontinuous=1 WHERE generation=OLD.generation;
        END;
    CREATE TRIGGER IF NOT EXISTS bind_admission_handoff AFTER INSERT ON admission_journal_marker
        BEGIN
            UPDATE admission_journal_handoffs SET successor=NEW.generation WHERE successor IS NULL;
        END;
    CREATE TRIGGER IF NOT EXISTS fence_admission_handoff BEFORE INSERT ON admissions
        WHEN NOT EXISTS (SELECT 1 FROM admission_journal_marker WHERE id=1)
            AND NOT EXISTS (
                SELECT 1 FROM admission_journal_handoffs AS handoff, json_each(handoff.body) AS saved
                WHERE handoff.successor IS NULL AND handoff.discontinuous=0
                    AND json_array_length(handoff.body)=handoff.last_seq
                    AND NEW.seq BETWEEN 1 AND handoff.last_seq AND NEW.seq=json_extract(saved.value,'$.seq')
                    AND NEW.kind=json_extract(saved.value,'$.kind') AND NEW.ref=json_extract(saved.value,'$.ref')
                    AND NEW.at=json_extract(saved.value,'$.at')
            )
        BEGIN
            SELECT RAISE(ABORT,'Only exact saved admissions can be restored during a journal handoff');
        END;
    UPDATE admission_journal_marker SET discontinuous=1
        WHERE (SELECT COUNT(*) FROM sqlite_schema WHERE type='trigger' AND tbl_name='admissions'
            AND name IN ('mark_admission_append','guard_admission_identity'))<>2;
    CREATE TRIGGER IF NOT EXISTS mark_admission_append AFTER INSERT ON admissions
        BEGIN
            UPDATE admission_journal_marker
                SET discontinuous=discontinuous OR NEW.seq<>last_seq+1, last_seq=MAX(last_seq,NEW.seq)
                WHERE id=1;
        END;
    CREATE TRIGGER IF NOT EXISTS guard_admission_identity BEFORE UPDATE ON admissions
        WHEN OLD.seq IS NOT NEW.seq OR OLD.kind IS NOT NEW.kind OR OLD.ref IS NOT NEW.ref OR OLD.at IS NOT NEW.at
        BEGIN
            SELECT RAISE(ABORT,'Retained admission identity cannot be changed');
        END;
    INSERT OR IGNORE INTO admission_journal_marker(id,generation,last_seq,discontinuous)
        VALUES(1,lower(hex(randomblob(16))),COALESCE((SELECT seq FROM sqlite_sequence WHERE name='admissions'),0),0);
    CREATE TABLE IF NOT EXISTS github_write_routes (project_id TEXT NOT NULL, operation TEXT NOT NULL, activation_effect_id TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('active','revoked')), PRIMARY KEY(project_id,operation));
    CREATE INDEX IF NOT EXISTS effects_app_writer ON effects(json_extract(body,'$.writer.operation')) WHERE json_extract(body,'$.writer.principal')='app';
  `);
    initializeWorkLedgerContinuity(db);
}
