import { workKey, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { intent, receipt } from '../board-block-effects';
import { completedBaseRequestClaim } from '../board-block-history';

/** Only the completed delivery claim containing this ownership stop may connect the two episodes. */
function stoppedClaim(store: Store, job: TicketJob, stop: string) {
    const at = Date.parse(stop);
    const work = workKey({ projectId: store.project.id, kind: 'delivery', id: job.id });
    const rows = store.db.prepare('SELECT id,body FROM work_claims WHERE work_key=?').all(work) as {id:string; body:string}[];
    const claims = rows.filter(row => {
        const claim: WorkClaim = JSON.parse(row.body);
        return Date.parse(claim.claimedAt) <= at && at <= Date.parse(claim.endedAt);
    });
    if (claims.length !== 1) throw Error('The wiki ownership stop requires one original delivery claim');
    return retiredStageClaim(store, job, 'update-base', claims[0].id);
}

/** Bind both episodes to the same issue, board field and lane pair, even after the original card was replaced. */
export function verifyOwnershipCard(store: Store, job: TicketJob, originalEpisode: string, stopEpisode: string, returned: boolean): void {
    const card = job.stoppedCard, resume = job.baseRefreshResume;
    const request = store.state.coordination?.requests?.find(r => r.id === resume?.requestId);
    if (!card || card.id !== stopEpisode || card.stage !== 'update-base' || originalEpisode === stopEpisode ||
        !request || request.status !== 'completed' || request.action !== 'reconcile-base-update' || request.lane !== 'delivery' ||
        request.key !== job.key || request.wikiBase?.selection.episode !== originalEpisode ||
        request.wikiBase.selection.job !== job.id || request.wikiBase.selection.worker !== request.head ||
        resume?.wikiBase?.selection.episode !== originalEpisode)
        throw Error('The ownership stop requires the original wiki decision and both card episodes');
    const last = store.state.workLog?.filter(w => w.requestId === job.id).at(-1);
    if (last?.id !== request.head || last.stage !== 'github-update-base' || last.status !== 'completed')
        throw Error('The original writer must still be the last worker on this job');
    const stop = JSON.parse(card.stop)?.[2];
    if (typeof stop !== 'string' || card.stop !== JSON.stringify(['update-base',job.head,stop]))
        throw Error('The wiki ownership stop no longer matches the candidate');
    const {route} = draftLaneReceipt(store, job, returned);
    if (!route.project || !route.item || !route.field || !route.source || !route.block || route.source === route.block)
        throw Error('The original stopped-card route is incomplete');
    const { project, item, field, source, block } = route;
    const target = (returning: boolean) => ({ project, item, field, option: returning ? source : block });
    const move = (episode: string, returning: boolean) =>
        intent(store, job, 'stopped-card:' + episode + (returning ? ':return' : ':block'), target(returning));
    const original = receipt(move(originalEpisode,false),target(false));
    const release = receipt(move(originalEpisode,true),target(true));
    const current = receipt(move(stopEpisode,false),target(false));
    const next = move(stopEpisode,true);
    const admission = completedBaseRequestClaim(store,request.id);
    const claim = stoppedClaim(store,job,stop);
    if (claim.status !== 'completed' || !(Date.parse(original.verifiedAt) <= Date.parse(request.requestedAt) &&
        Date.parse(request.requestedAt) <= Date.parse(admission.claimedAt) && Date.parse(admission.endedAt) <= Date.parse(release.at) &&
        Date.parse(release.verifiedAt) <= Date.parse(claim.claimedAt) && Date.parse(claim.endedAt) <= Date.parse(current.at)))
        throw Error('The wiki ownership stop requires ordered card receipts and claims');
    const decision = request.wikiOwnershipReturn;
    if (!returned) {
        if (next || decision) throw Error('The ownership return already has a decision or an intent');
        return;
    }
    const restored = receipt(next,target(true));
    if (decision?.episode !== stopEpisode || decision.stop !== stop ||
        !(Date.parse(current.verifiedAt) <= Date.parse(decision.at) && Date.parse(decision.at) <= Date.parse(restored.at)))
        throw Error('The second return must follow the ownership decision');
}
