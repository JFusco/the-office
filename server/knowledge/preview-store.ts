import { z } from 'zod';
import type { Store } from '../store/store';
import { learningDigest } from './digest';

const projects = ['accessibility-standards', 'brain', 'cms-field-vocabulary', 'module-catalog', 'project-memory', 'ui-design-brain'];
const command = z.discriminatedUnion('action', [
    z.object({ action: z.literal('configure-brain-suggestions'), enabled: z.boolean() }).strict(),
    z.object({ action: z.literal('rate-brain-suggestion'), key: z.string().length(64), rating: z.enum(['Useful', 'Skip']).nullable() }).strict(),
]);

type Practice = { practice: string; when: string; why: string; check: string };
type Entry = { key: string; pr: number; date: string; revision: string; candidate: string; evidenceId: string } & (
    { label: 'excluded' | 'covered' | 'held' | 'duplicate' | 'none' } |
    Practice & { label: 'Proposed practice' | 'Verified outcome'; observed?: string });
type Rated = Entry & { rating?: 'Useful' | 'Skip' | null };

export const previewEnabled = () => process.env.OFFICE_HARPER_PREVIEW === '1';
export function supportsPreview({ project }: Store) {
    return projects.includes(project.id) && project.provider === 'github' && project.repository === 'JFusco/' + project.id;
}

// Private rows never enter Store.state or ordinary snapshots.
export function previewStore(store: Store) {
    const { db, project } = store;
    const { id, repository, name } = project;
    if (!supportsPreview(store)) throw Error('Unsupported project');
    const bound = () => store.project.id === id && store.project.repository === repository && store.project.provider === 'github';
    db.exec(`CREATE TABLE IF NOT EXISTS brain_preview_settings (project TEXT PRIMARY KEY, enabled INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS brain_preview (project TEXT, id TEXT PRIMARY KEY, wording TEXT, entry TEXT, rating TEXT)`);
    const enabled = () => bound() && db.prepare('SELECT enabled FROM brain_preview_settings WHERE project=?').get(id)?.enabled === 1;
    const rows = () => !bound() ? [] : db.prepare('SELECT entry, rating FROM brain_preview WHERE project=? ORDER BY rowid DESC').all(id)
        .map(row => ({ ...JSON.parse(String(row.entry)), rating: row.rating } as Rated));
    return { id, name, enabled, rows, owns: (owner: Store) => owner === store && bound(),
        save(entry: Entry) {
            if (!enabled()) return;
            const wording = 'practice' in entry ? learningDigest([entry.practice, entry.when]) : null;
            if (wording && db.prepare('SELECT 1 FROM brain_preview WHERE project=? AND wording=?').get(id, wording)) {
                const { key, pr, date, revision, candidate, evidenceId } = entry;
                entry = { key, pr, date, revision, candidate, evidenceId, label: 'duplicate' };
            }
            const inserted = db.prepare('INSERT INTO brain_preview(project,id,wording,entry) VALUES(?,?,?,?) ON CONFLICT(id) DO NOTHING')
                .run(id, entry.key, 'practice' in entry ? wording : null, JSON.stringify(entry));
            db.prepare('DELETE FROM brain_preview WHERE rowid IN (SELECT rowid FROM brain_preview WHERE project=? ORDER BY rowid DESC LIMIT -1 OFFSET 100)').run(id);
            return inserted.changes === 1 && entry.label === 'Proposed practice';
        },
        apply(input: unknown) {
            const parsed = command.safeParse(input);
            if (!bound() || !parsed.success) return false;
            const value = parsed.data;
            if (value.action === 'configure-brain-suggestions') {
                db.prepare('INSERT OR REPLACE INTO brain_preview_settings VALUES(?,?)').run(id, Number(value.enabled));
                return true;
            }
            return db.prepare('UPDATE brain_preview SET rating=? WHERE project=? AND id=? AND wording IS NOT NULL')
                .run(value.rating, id, value.key).changes === 1;
        },
    };
}

export type PreviewStore = ReturnType<typeof previewStore>;

export function suggestionPage(stores: PreviewStore[], project = '', offset = 0) {
    const selected = stores.filter(store => !project || store.id === project);
    if (!selected.length || !Number.isSafeInteger(offset) || offset < 0) throw Error('Invalid preview filter');
    const entries = selected.flatMap(store => store.rows().map(row => ({ ...row, project: store.name, projectId: store.id })));
    const visible = entries.filter(row => 'practice' in row).sort((a, b) => b.date.localeCompare(a.date));
    const count = (label: Entry['label']) => entries.filter(row => row.label === label).length;
    return {
        projects: stores.map(store => ({ id: store.id, name: store.name, enabled: store.enabled() })).sort((a,b) => a.name.localeCompare(b.name)),
        eligible: entries.length, total: visible.length, covered: count('covered'), held: count('held'),
        duplicates: count('duplicate'), excluded: count('excluded'), none: count('none'),
        useful: visible.filter(row => row.rating === 'Useful').length, skipped: visible.filter(row => row.rating === 'Skip').length,
        rows: visible.slice(offset, offset + 20).map(({ evidenceId, ...row }) => row),
    };
}
