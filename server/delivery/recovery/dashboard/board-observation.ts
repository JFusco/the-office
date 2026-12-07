import { originalBoardWrite } from '../../board/original-status-readback';
import { statusField, projectCards } from '../../board/project-graphql';
import { priorMove } from '../../stopped-card/board-write';
import { statusRevision } from '../../stopped-card/status-revision';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

/** Older option-only writes and a revision from a later GET cannot establish continuous ownership. */
export async function dashboardBoard(delivery: GitHubDelivery, job: TicketJob) {
    const { store, execute } = delivery, updates = job.boardUpdates || [], [first, second] = updates;
    const card = job.stoppedCard, last = card?.route, parked = job.parked;
    if (!first || first.target !== 'In progress' || first.stage !== 'implement' ||
        updates.some(row => row.status !== 'verified' || row.head || row.project !== first.project || row.field !== first.field || row.item !== first.item))
        throw new Error('Missing verified original pickup board history');
    const history = card && !parked && card.stage === 'implement' && card.phase === 'commented' && card.repository === store.project.repository &&
        !!last && updates.length === 1 && last.project === first.project && last.field === first.field && last.item === first.item && last.source === first.option;
    const legacy = !card && parked?.published && parked.stage === 'implement' && updates.length === 2 && second.target === 'Block' && second.stage === 'implement';
    if (!history && !legacy) throw new Error('The completed original stop or parking board history is unavailable');
    const field = await statusField(store, execute);
    const lane = (name: string) => field.options.filter(option => option.name === name);
    if (field.projectId !== first.project || field.fieldId !== first.field || ['Backlog', 'In progress', 'Block'].some(n => lane(n).length !== 1) ||
        first.option !== lane('In progress')[0].id || (history ? last!.block : second.option) !== lane('Block')[0].id)
        throw new Error('Original project Status options changed');
    const cards = await projectCards(store, execute, first.project, [{ kind: 'Issue', number: Number(job.key.slice(3)) }]);
    if (cards.length !== 1 || cards[0].id !== first.item) throw new Error('The original issue board item changed');
    const current = await statusRevision(store, execute, first.item, first.field);
    if (!current.option || !current.revision) throw new Error('Current issue field revision is unavailable');
    const effect = history ? priorMove(store, job, card!, false) : undefined;
    const receipt = effect?.receipt as { item?: string; option?: string; revision?: string } | undefined;
    const pendingNative = effect && ['dispatching', 'uncertain'].includes(effect.status) && originalBoardWrite(job, effect);
    if (history && (!pendingNative && effect?.status !== 'verified' || receipt?.item !== first.item || receipt.option !== last?.block || !receipt.revision))
        throw new Error('The original Block Effect needs its own verified read-back');
    const changed = card?.humanMoved || current.option !== lane('Block')[0].id || receipt && current.revision !== receipt.revision;
    return { project: first.project, field: first.field, item: first.item, option: current.option, revision: current.revision,
        disposition: changed ? 'preserved-current-field-changed' : 'preserved-no-continuous-ownership-or-conditional-write' };
}
