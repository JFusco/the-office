import { workKey, type EffectIntent, type TicketJob } from '../../src/shared';
import { activeEffectId } from '../delivery/harness/effect';
import type { Store } from '../store/store';

type PendingIntent = EffectIntent<Record<string, unknown>>;
type Row = { id: string; work_key: string; status: string; body: string };

/** Only an outstanding dispatch to the exact saved target can name a change. Never expose the raw payload. */
function description(effect: PendingIntent, job: TicketJob, repository: string, intents: Pick<Store, 'getEffect'>) {
    const number = Number(job.key.slice(3)), base = 'https://github.com/' + repository;
    const issue = base + '/issues/' + number, pr = base + '/pull/' + job.pr;
    const { payload, target, operation, id } = effect;
    if (!payload || !Number.isSafeInteger(number) || number <= 0 || job.key !== 'GH-' + number) return;
    const bound = (key: string) => {
        const base = 'harness:' + job.id + ':' + key;
        return id === base || id.startsWith(base + ':retry-') && id === activeEffectId(intents, base);
    };
    if (target === issue && payload.issue === number) {
        if (operation === 'github-issue-comment' && (
            job.stage === 'closeout' && bound('closeout-comment') && payload.marker === 'Office closeout ' + job.id ||
            job.stage === 'draft' && job.pr && payload.pr === job.pr && job.prUrl === pr &&
                bound('draft-link-comment:' + job.pr) && payload.marker === 'Office delivery ' + job.id))
            return 'the comment on ' + job.key;
        if (operation === 'github-issue-close' && job.stage === 'closeout' && bound('issue-close'))
            return 'the closure of ' + job.key;
    }
    if (job.pr && job.head && target === pr && job.prUrl === pr) {
        if (job.stage === 'merge' && operation === 'github-merge' && id === job.mergeIntentId && payload.sha === job.head)
            return 'the merge of PR #' + job.pr;
        if (job.stage === 'prepare-pr' && operation === 'github-pr-ready' && bound('pr-ready:' + job.head) && payload.pr === job.pr && payload.head === job.head)
            return 'whether PR #' + job.pr + ' is ready for review';
    }
    if (operation === 'github-project-status' && payload.head === job.head) {
        const move = job.boardUpdates?.find(b => b.uncertainEffect === id && b.stage === job.stage && b.head === job.head &&
            b.status === 'uncertain' && !b.readBack && b.project === payload.project && b.item === payload.item &&
            b.field === payload.field && b.option === payload.option && target === b.project + ':' + b.item);
        if (move?.target) return 'the move to ' + move.target + ' for ' + job.key;
    }
}

export type ChangeReader = (job: TicketJob) => string | undefined;

/** The recovery ledger also contains attempts from other projects, jobs, stages and revisions. */
export function pendingDeliveryChange(store: Pick<Store, 'db' | 'project' | 'state'>): ChangeReader {
    let rows: Row[] | undefined;
    return job => {
        if (!['blocked', 'interrupted'].includes(job.status) || !job.stop) return;
        // Enqueuing a repair refreshes the Outbox before the final deadline check.
        // Skip the ledger when this stage cannot name a change. Board moves can occur at any stage.
        if (!['closeout', 'draft', 'merge', 'prepare-pr'].includes(job.stage) &&
            !job.boardUpdates?.some(move => move.stage === job.stage && move.status === 'uncertain' && !move.readBack)) return;
        const saved = store.state.coordination?.jobs?.filter(j => j.id === job.id);
        if (saved?.length !== 1 || saved[0].key !== job.key || saved[0].stage !== job.stage ||
            saved[0].head !== job.head || saved[0].stop?.at !== job.stop.at) return;
        const identity = workKey({ kind: 'delivery', id: job.id, projectId: store.project.id });
        rows ??= store.db.prepare("SELECT id, work_key, status, body FROM effects WHERE status IN ('dispatching','uncertain')").all() as Row[];
        const changes = new Set<string>();
        const intents: Pick<Store, 'getEffect'> = {
            getEffect<T>(id: string) {
                const stored = store.db.prepare('SELECT status, body FROM effects WHERE id = ? AND work_key = ?').get(id, identity) as Pick<Row, 'status' | 'body'> | undefined;
                if (!stored) return;
                try {
                    const intent = JSON.parse(stored.body) as EffectIntent<T>;
                    if (intent?.id === id && intent.status === stored.status && intent.attemptId === job.id) return intent;
                } catch { /* Unreadable evidence cannot prove a retry. */ }
            },
        };
        for (const row of rows) {
            if (row.work_key !== identity) continue;
            let effect: PendingIntent;
            try { effect = JSON.parse(row.body); } catch { continue; }
            if (!effect?.work || effect.id !== row.id || effect.status !== row.status ||
                effect.work.projectId !== store.project.id || effect.work.kind !== 'delivery' || effect.work.id !== job.id ||
                effect.attemptId !== job.id || effect.notLandedAt || effect.verifiedAt ||
                !(Date.parse(job.requestedAt) <= Date.parse(effect.dispatchedAt) && Date.parse(effect.dispatchedAt) <= Date.parse(job.stop.at))) continue;
            const change = description(effect, job, store.project.repository, intents);
            if (change) changes.add(change);
        }
        return changes.size === 1 ? [...changes][0] : undefined;
    };
}
