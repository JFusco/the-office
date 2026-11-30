import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../../store/store';
import { statusField } from '../../board/project-graphql';
import { resolveLane } from '../../board/move-lane';
import { priorMove, assertFieldSettled } from '../../stopped-card/board-write';
import { originalGit, localGitRunner } from '../../publication/original-git';
import { stoppedAt } from '../../stopped-card/eligible';
import { statusRevision } from '../../stopped-card/status-revision';
import { verifyDiagnosisCandidate } from '../repair-diagnosis/verify-candidate';
import { readValidationProviderContext, validationProviderVersion } from '../validation/validation-provider-context';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { HarnessRequest, TicketJob } from '../../../../src/shared';

/** Office may resume its own exact parked issue card; a later return to Block is a different revision. */
export function ownedQACard(store: Store, job: TicketJob) {
    const card = job.stoppedCard, route = card?.route;
    if (!card || !route || card.phase !== 'commented' || card.humanMoved || card.stage !== 'validate' ||
        card.repository !== store.project.repository || card.stop !== stoppedAt(job))
        throw new Error('The original Office-owned Block card is required');
    const move = priorMove(store,job,card,false);
    if (!move || move.status !== 'verified' || !move.dispatchedAt || move.operation !== 'github-project-status' ||
        move.work.kind !== 'delivery' || move.work.id !== job.id || move.work.projectId !== store.project.id || move.attemptId !== job.id ||
        move.target !== route.project+':'+route.item || !isDeepStrictEqual(move.payload,{project:route.project,item:route.item,field:route.field,option:route.block}) ||
        priorMove(store,job,card,true)) throw new Error('The Office Block move has no exact verified receipt');
    assertFieldSettled(store,route,move.id);
    return {route, move};
}

export async function caseProvider(delivery: GitHubDelivery, job: TicketJob, request: HarnessRequest) {
    const { store, execute } = delivery, {route, move} = ownedQACard(store,job);
    const field = await statusField(store, execute);
    const block = resolveLane(field, 'Block');
    if (field.projectId !== route.project || field.fieldId !== route.field || block.id !== route.block)
        throw new Error('The original blocking Status option or field changed');
    const observed = await readValidationProviderContext(delivery, job.key, { item: route.item, name: block.name });
    const revision = await statusRevision(store,execute,route.item,route.field);
    if (revision.option !== route.block || !revision.revision || !isDeepStrictEqual(move.receipt,{item:route.item,...revision}))
        throw new Error('The original Office Block Status revision changed');
    const family = (await originalGit(execute,job.worktree)(['rev-list','--parents','-n','1',job.head])).trim().split(/\s+/);
    if (!isDeepStrictEqual(family,[job.head,request.qaCaseSelection!.parent])) throw new Error('The comparison is not the direct parent of the QA candidate');
    return { version:validationProviderVersion(observed), revision, candidate:await verifyDiagnosisCandidate(delivery,job,localGitRunner(execute)),
        scope: {issue:observed.issue,comments:observed.comments}, move:move.id };
}
