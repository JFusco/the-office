import type { Store } from '../../store/store';
import type { EffectIntent, TicketJob } from '../../../src/shared';

/** Look beyond the job work key: assignment, accounting and board work can have their own work and attempt IDs. */
export function subjectEffects(store: Pick<Store, 'db' | 'project'>, job: Pick<TicketJob, 'id' | 'key' | 'branch' | 'head' | 'worktree' | 'boardUpdates'>, additional: string[] = [],
    { populatedOnly = false, boardAliases = true, boardHeadAlias = true } = {}) {
    const url = 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3);
    const ids = new Set([job.key, job.id, job.branch, job.worktree, url, ...additional]);
    if (boardAliases) for (const update of job.boardUpdates || []) {
        ids.add(update.item);
        ids.add(update.project + ':' + update.item);
    }
    if (populatedOnly) ids.delete('');
    // Multiple jobs can write different cards from the same commit.
    const statusIds = boardHeadAlias ? ids : new Set([...ids].filter(id => id !== job.head));
    const rows = store.db.prepare('SELECT body FROM effects ORDER BY id').all() as { body: string }[];
    return rows.map(r => JSON.parse(r.body) as EffectIntent).filter(e => {
        if (e.work.projectId !== store.project.id) return false;
        const candidates = e.operation === 'github-project-status' ? statusIds : ids;
        const hasIdentity = (v: unknown): boolean => typeof v === 'string' ? candidates.has(v) || v.startsWith(url + '#') :
            !!v && typeof v === 'object' && Object.values(v).some(hasIdentity);
        return hasIdentity(e.work.id) || e.work.kind === 'issue' && e.work.id === job.key.slice(3) || hasIdentity(e.attemptId) ||
            hasIdentity(e.target) || hasIdentity(e.payload) || hasIdentity(e.expectedState);
    });
}
