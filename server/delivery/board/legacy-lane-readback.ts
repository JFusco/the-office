import { revisionTime } from '../recovery/board-block-effects';
import { workKey, type BoardUpdate, type EffectIntent, type TicketJob } from '../../../src/shared';
import type { StoppedCard } from '../../../src/contracts/stopped-card';
import type { Store } from '../../store/store';

type Route = NonNullable<StoppedCard['route']>;

/** Any lane Effect of this job sent to this row's card, field, option and head, in any status, could own the row. */
function hasLaneEffect(store: Store, job: TicketJob, row: BoardUpdate) {
    const suffix = ':lane:' + row.item;
    const rows = store.db.prepare('SELECT body FROM effects WHERE work_key=?')
        .all(workKey({ projectId: store.project.id, kind: 'delivery', id: job.id })) as { body: string }[];
    return rows.some(({ body }) => {
        const effect: EffectIntent = JSON.parse(body);
        const key = (effect.expectedState as { key?: unknown } | null)?.key;
        const payload = effect.payload as Partial<Record<'project' | 'item' | 'field' | 'option' | 'head', unknown>> | null;
        return effect.operation === 'github-project-status' &&
            [typeof key === 'string' ? key : '', effect.id.replace(/:retry-\d+$/, '')].some(name => name.endsWith(suffix)) &&
            payload?.project === row.project && payload.item === row.item && payload.field === row.field &&
            payload.option === row.option && payload.head === row.head;
    });
}

/**
 * Reads back the job's own earlier move of the stopped card that was saved without an Effect (the direct lane write).
 * Only a card showing that move's lane, with its Status set in or after the move's second, verifies the row.
 * Anything else leaves the row as it was: nothing is marked, rejected or resent.
 */
export function readBackLegacyLane(store: Store, job: TicketJob, route: Route, current: { option?: string; revision: string }, guard: () => void) {
    if (!current.option || job.retry?.binding && job.retry.binding.stop === (job.stop?.at ?? '') || job.baseBoardPreflight) return;
    const own = (job.boardUpdates ?? []).filter(row => row.status === 'uncertain' && !row.uncertainEffect && !row.readBack &&
        row.stage === job.stage && row.head === job.head && row.project === route.project && row.item === route.item &&
        row.field === route.field && row.option === current.option);
    if (!own.length) return;
    const edited = Math.floor(revisionTime(current.revision) / 1000);
    const rows = own.filter(row => edited >= Math.floor(Date.parse(row.at) / 1000) && !hasLaneEffect(store, job, row));
    if (!rows.length) return;
    guard();
    for (const row of rows) {
        row.status = 'verified';
        row.detail = 'Original board transition verified by read-back; no mutation repeated.';
    }
    store.save();
}
