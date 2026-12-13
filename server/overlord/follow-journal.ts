import type { Store } from '../store/store';
import type { Follow } from './follow-repair';

/** At most one incomplete progression, in the same backed-up Store as its original Effects. */
export function followJournal(store: Store) {
    const db = store.db;
    db.exec('CREATE TABLE IF NOT EXISTS overlord_follow (id TEXT PRIMARY KEY, body TEXT NOT NULL)');
    const row = (body: unknown) => JSON.parse(String(body)) as Follow;
    const find = (key: string) => {
        const saved = db.prepare('SELECT body FROM overlord_follow WHERE id=?').get(key);
        return saved ? row(saved.body) : undefined;
    };
    const active = () => {
        const ongoing = db.prepare("SELECT body FROM overlord_follow WHERE json_extract(body,'$.stage') NOT IN ('held','done')").all();
        if (ongoing.length > 1) throw Error('Competing repairs');
        return ongoing[0] && row(ongoing[0].body);
    };
    const save = (next: Follow) => {
        const current = active();
        if (current && current.key !== next.key) throw Error('Another repair owns the checkpoint');
        db.prepare('INSERT OR REPLACE INTO overlord_follow(id,body) VALUES(?,?)').run(next.key, JSON.stringify(next));
    };
    return { find, active, save };
}
