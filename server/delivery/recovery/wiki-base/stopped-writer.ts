import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { HarnessRequest, StageResult, TicketJob } from '../../../../src/shared';
import { digest, ownedPath, rootArtifact, sha } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { completedExecution } from '../../../workers/worker-completion';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { METADATA_FINDING } from '../../publication/metadata-admission';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { intent, receipt } from '../board-block-effects';
import { continuationWorkerProof } from '../implementation/continuation-evidence';
import { originalWikiChecks } from './checks';

type Decision = NonNullable<NonNullable<HarnessRequest['wikiBase']>['revalidation']>;
export type Selection = Omit<Decision,'proof'|'at'>;

/** Seal the original request, both writers, stopped claim and returned lane. Never convert the refusal into passed checks. */
export function stoppedWriter(store: Store, job: TicketJob, request: HarnessRequest, selected: Selection, appended?: StageResult) {
    const resume = job.baseRefreshResume, wiki = resume?.wikiBase, card = job.stoppedCard;
    const {worker, episode, stop, binding, tree, graphBlob} = selected;
    const steps = appended && job.steps.at(-1)?.result === appended ? job.steps.slice(0,-1) : job.steps;
    const blocked = steps.at(-1), result = blocked?.result;
    const workers = store.state.workLog?.filter(w => w.requestId === job.id) ?? [];
    const original = workers.findIndex(w => w.id === request.head);
    const writer = workers[original + 1];
    const saved = workers[original];
    if (!resume || !wiki || !card || !isDeepStrictEqual(wiki,request.wikiBase) || resume.requestId !== request.id ||
        request.key !== job.key || request.status !== 'completed' || request.action !== 'reconcile-base-update' || request.lane !== 'delivery' ||
        request.head !== wiki.selection.worker || wiki.selection.job !== job.id || wiki.selection.local !== resume.localHead ||
        wiki.selection.published !== job.head || resume.publishedHead !== job.head || tree === wiki.tree || graphBlob === wiki.selection.graphBlob ||
        card.id !== episode || card.stage !== 'update-base' || card.stop !== JSON.stringify(['update-base',job.head,stop]) ||
        !saved || saved.status !== 'completed' || saved.stage !== 'github-update-base' || !completedExecution(store,saved) ||
        !writer || writer.id !== worker || writer.stage !== 'github-update-base' || writer.role !== 'developer' ||
        writer.status !== 'blocked' || writer.quotaWriter || !completedExecution(store,writer) || !appended && workers.at(-1) !== writer ||
        blocked?.stage !== 'update-base' || !result || result.outcome !== 'blocked' || result.commit !== resume.localHead ||
        result.branch !== job.branch || result.worktree !== job.worktree || result.prId !== job.pr || result.resolution ||
        result.prerequisites?.length || steps.some(step => hasUncertainEffects(step.stage,step.result)) ||
        conflictRefreshesUsed({...job,steps}) !== MAX_BASE_UPDATES + 1)
        throw Error('The exact blocked wiki writer and original request are required');
    const {revalidation, ...previous} = wiki;
    const proof = continuationWorkerProof(store,job,writer,false,job.worktree);
    const claim = retiredStageClaim(store,job,'update-base',writer.claimId);
    const mismatch = result.findings.filter(f => f.status === 'open' && !f.advisory && f.id !== METADATA_FINDING);
    if (binding !== digest({...resume,wikiBase:previous}) || request.wikiOwnershipReturn && request.wikiOwnershipReturn.binding !== binding ||
        !isDeepStrictEqual(proof.result,result) || claim.status !== 'completed' ||
        !isDeepStrictEqual(proof.assignment.candidate,{head:job.head,branch:job.branch,worktree:job.worktree}) ||
        !result.blocker || mismatch.length !== 1 || !mismatch[0].expected.includes(wiki.tree) ||
        !mismatch[0].expected.includes(wiki.selection.graphBlob) || !mismatch[0].actual.includes(tree) || !mismatch[0].actual.includes(graphBlob) ||
        originalWikiChecks(store,{...job,steps},resume.localHead,result) !== wiki.originalChecks)
        throw Error('Only the mismatch between the original and independently verified merge identities can be corrected');
    const dir = resolve(store.dataRoot,'ticket-work',job.id,'wiki-checks-'+writer.claimId);
    ownedPath(store,dir);
    const checks = result.evidence.filter(e => e.kind === 'checks' && e.commit === resume.localHead).map(e => rootArtifact(dir,e.path));
    if (!checks.length || checks.some(c => c.sha256 === sha(''))) throw Error('The stopped writer diagnostics are unavailable');
    const {route} = draftLaneReceipt(store,job,!!revalidation);
    const {project,item,field,source,block} = route;
    const move = (id: string, returning: boolean) => {
        const target = {project,item,field,option:returning ? source : block};
        return receipt(intent(store,job,'stopped-card:'+id+(returning ? ':return' : ':block'),target),target);
    };
    const returned = move(request.wikiOwnershipReturn?.episode ?? wiki.selection.episode,true);
    const stopped = move(episode,false);
    if (!(Date.parse(returned.verifiedAt) <= Date.parse(claim.claimedAt) && Date.parse(claim.claimedAt) <= Date.parse(stop) &&
        Date.parse(stop) <= Date.parse(claim.endedAt) && Date.parse(claim.endedAt) <= Date.parse(stopped.at)) ||
        revalidation && !(Date.parse(stopped.verifiedAt) <= Date.parse(revalidation.at) &&
            Date.parse(revalidation.at) <= Date.parse(move(episode,true).at)))
        throw Error('Verified card returns must surround the exact blocked wiki writer');
    const hash = digest([worker,episode,stop,binding,tree,graphBlob,request.id,request.wikiOwnershipReturn,steps,claim,proof,checks,returned,stopped]);
    if (revalidation && hash !== revalidation.proof) throw Error('The revalidated wiki evidence changed');
    return hash;
}
