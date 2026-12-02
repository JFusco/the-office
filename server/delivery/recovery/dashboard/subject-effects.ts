import { activeEffectId } from '../../harness/effect';
import { originalBoardWrite } from './board-readback';
import type { Store } from '../../../store/store';
import type { EffectIntent, TicketJob } from '../../../../src/shared';

const unsettled = ['prepared', 'dispatching', 'uncertain'];

export function dashboardEffects(store: Store, job: TicketJob) {
    const url = 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3);
    const suffix = job.stoppedCard ? 'stopped-card:' + job.stoppedCard.id + ':comment' : 'park-comment:' + job.steps.length;
    const comment = store.getEffect(activeEffectId(store, 'harness:' + job.id + ':' + suffix));
    const receipt = comment?.receipt as { id?: number; url?: string } | undefined;
    if (comment?.work.projectId !== store.project.id || comment.work.kind !== 'delivery' || comment.work.id !== job.id ||
        comment.status !== 'verified' || comment.operation !== 'github-issue-comment' || comment.target !== url ||
        !Number.isSafeInteger(receipt?.id) || receipt!.url !== url + '#issuecomment-' + receipt!.id)
        throw new Error('The original verified stop comment receipt is required');
    const scoped = subjectEffects(store, job), pending = scoped.filter(effect => unsettled.includes(effect.status));
    if (scoped.some(effect => ['git-push', 'github-pr-create'].includes(effect.operation) && (effect.status === 'verified' || effect.dispatchedAt)))
        throw new Error('The original candidate has a saved publication');
    if (pending.some(effect => effect.status === 'prepared' || !originalBoardWrite(job, effect)))
        throw new Error('A scoped Effect still awaits its original read-back');
    // A crash between native read-back and cancellation may change only these settlement fields.
    const effects = scoped.map(effect => originalBoardWrite(job, effect) && ['dispatching', 'uncertain', 'verified'].includes(effect.status)
        ? { ...effect, status: 'native-board-receipt', verifiedAt: '', error: '' } : effect);
    return { pending, effects };
}

/** Look beyond the job work key: assignment, accounting and board work can have their own work and attempt IDs. */
export function subjectEffects(store: Pick<Store, 'db' | 'project'>, job: TicketJob, additional: string[] = [],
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
