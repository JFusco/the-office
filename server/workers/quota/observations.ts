import type { DatabaseSync } from 'node:sqlite';
import type { Store } from '../../store/store';
import type { QuotaObservation } from './refusal';

/** Office-wide storage. A repeated refusal from one worker retains its original deadline. */
export class QuotaObservations {
    constructor(private db: DatabaseSync) {
        db.exec(`CREATE TABLE IF NOT EXISTS claude_quota_observations
            (worker TEXT PRIMARY KEY, account TEXT NOT NULL, until TEXT NOT NULL, body TEXT NOT NULL);
            CREATE INDEX IF NOT EXISTS claude_quota_deadline ON claude_quota_observations(account,until);`);
    }
    record(event: QuotaObservation) {
        this.db.prepare('INSERT OR IGNORE INTO claude_quota_observations VALUES(?,?,?,?)')
            .run(event.worker,event.account,event.until,JSON.stringify(event));
    }
    /** Complete a local-to-control write cut short by process termination. Only new witnessed records qualify. */
    restore(store: Store) {
        for (const work of store.state.workLog ?? []) {
            const event = work.quotaRefusal;
            if (event && work.provider === 'claude' && work.id === work.sessionId && event.worker === work.id && event.project === store.project.id)
                this.record(event);
        }
    }
    anyActive(now: Date) {
        return !!this.db.prepare('SELECT 1 FROM claude_quota_observations WHERE until>? LIMIT 1').get(now.toISOString());
    }
    get(worker: string): QuotaObservation | undefined {
        const row = this.db.prepare('SELECT body FROM claude_quota_observations WHERE worker=?').get(worker) as {body:string} | undefined;
        return row && JSON.parse(row.body);
    }
    active(account: string, now: Date): QuotaObservation | undefined {
        const row = this.db.prepare('SELECT body FROM claude_quota_observations WHERE account=? AND until>? ORDER BY until DESC,worker LIMIT 1')
            .get(account,now.toISOString()) as {body:string} | undefined;
        return row && JSON.parse(row.body);
    }
}
