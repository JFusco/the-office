import type { DatabaseSync } from 'node:sqlite';
import type { Team, InitiativeControl } from '../../src/contracts/initiative';
import type { Store } from '../store/store';
import { sanitizeObject } from '../office/security';
import { easternDay } from '../office/clock';

const controls = new WeakMap<Store, DatabaseSync>();
export function connectInitiative(store: Store, control: DatabaseSync) { controls.set(store, control); }
export function controlFor(store: Store) { return controls.get(store); }

// Separate project and control databases. Historical readers never create a table on a read.
function read<T extends Team | InitiativeControl>(db: DatabaseSync, fallback: T): T {
    if (!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='employee_initiative'").get()) return fallback;
    const row = db.prepare('SELECT body FROM employee_initiative WHERE id=1').get() as { body: string } | undefined;
    if (!row) return fallback;
    const data = JSON.parse(row.body);
    if (data.version !== 1 || data.repository !== ('repository' in fallback ? fallback.repository : undefined))
        throw Error('Employee records do not belong to this project or version');
    return data;
}
export function save(db: DatabaseSync, record: Team | InitiativeControl) {
    db.exec('CREATE TABLE IF NOT EXISTS employee_initiative(id INTEGER PRIMARY KEY CHECK(id=1), revision INTEGER, body TEXT)');
    const body = JSON.stringify(sanitizeObject({ ...record, revision: record.revision + 1 }));
    const result = record.revision === 0
        ? db.prepare('INSERT OR IGNORE INTO employee_initiative VALUES(1,1,?)').run(body)
        : db.prepare('UPDATE employee_initiative SET revision=revision+1,body=? WHERE id=1 AND revision=?').run(body, record.revision);
    if (!result.changes) throw Error('Employee records changed. Refresh and retry.');
    record.revision++;
}
export function teamFor(store: Store): Team {
    return read<Team>(store.db, { version: 1, revision: 0, repository: store.project.repository, mode: 'off', memories: [], inquiries: [] });
}
const reported = new WeakSet<Store>();
/** Optional UI and ordinary assignments degrade independently. Authority checks always read strictly. */
export function optionalTeam(store:Store) {
    try { return teamFor(store); }
    catch {
        if (!reported.has(store)) {
            reported.add(store);
            store.emit('initiative-unavailable','Employee records could not be loaded. Check the project binding and record version.');
        }
        return undefined;
    }
}
export function controlAt(db: DatabaseSync, now: Date): InitiativeControl {
    const day = easternDay(now), empty = { investigations: 0, meetings: 0, turns: 0 };
    const record = read<InitiativeControl>(db, { version: 1, revision: 0, day, used: empty, explored: false,
        paused: false, limits: { investigations: 3, meetings: 2, turns: 16 }, specialties: [] });
    if (record.day !== day) Object.assign(record, { day, used: empty, reservations: [], explored: false });
    return record;
}
