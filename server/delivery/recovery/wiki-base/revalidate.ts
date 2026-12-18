import { z } from 'zod';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { digest } from '../../../store/readback-evidence';
import { jobMayRun } from '../../../triage/work-authority';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { shown } from '../../parking/metadata-park-words';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { stoppedCardEligible } from '../../stopped-card/eligible';
import { wikiMergeTree } from './merge';
import { pendingWikiMerge } from './pending-merge';
import { stoppedWriter } from './stopped-writer';
import { assertWikiOwners, settledWikiEffects, verifyWikiRefs } from './verify';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const input = z.strictObject({request:z.uuid(),worker:z.uuid(),episode:z.uuid(),stop:z.iso.datetime(),
    binding:z.string().regex(/^[a-f0-9]{64}$/),tree:sha,graphBlob:sha});

/** Only the untouched mechanical merge may supersede a mistaken graph override. No checkout mutation or retry here. */
export async function revalidateWikiBase(delivery: GitHubDelivery, key: string, raw: unknown, fenced: () => boolean) {
    const {request:id,...selected} = input.parse(raw);
    const {store} = delivery, co = store.state.coordination;
    const request = co?.requests?.find(r => r.id === id), wiki = request?.wikiBase;
    const job = co?.jobs?.find(j => j.id === wiki?.selection.job);
    if (!co || !job || !request || !wiki || store.project.provider !== 'github' || job.key !== key || request.key !== key || fenced())
        throw Error('A completed original wiki request is required');
    if (wiki.revalidation) {
        const {at,proof,...saved} = wiki.revalidation;
        if (digest(saved) !== digest(selected)) throw Error('The wiki revalidation was already used');
        return {id,at,proof};
    }
    const snapshot = digest([job,request]);
    const guard = () => {
        assertFeatureGate(store,key);
        if (fenced() || co !== store.state.coordination || !co.enabled || !co.requests?.includes(request) ||
            digest([job,request]) !== snapshot || job.stage !== 'update-base' || job.repairReason !== 'conflicts' ||
            job.mergeAttempt || job.mergeCommit || job.mergeIntentId || job.mergeApprovalRequired || job.repairRelease ||
            job.repairCycle || job.existingPR || job.baseBoardPreflight || job.prerequisites?.length ||
            job.stop?.kind !== 'unclassified' || job.stop.at !== selected.stop || job.stoppedCard?.reason !== shown(job.detail,2,480) ||
            job.detail !== 'Error: ' + job.steps.at(-1)?.result.blocker ||
            !stoppedCardEligible(store,job) || !jobMayRun(co,job) || !assessDeliveryEligibility(store,job).eligible ||
            co.jobs?.some(j => j !== job && j.status !== 'cancelled' &&
                (j.key === key || j.pr === job.pr || j.branch === job.branch || j.worktree === job.worktree)) ||
            co.requests.some(r => r !== request && r.key === key && (r.wikiBase || ['queued','working'].includes(r.status))))
            throw Error('The blocked wiki merge or its authority changed');
        settledWikiEffects(store,job,[id]);
        return stoppedWriter(store,job,request,selected);
    };
    const proof = guard();
    await verifyWikiRefs(delivery,job,{...wiki.selection,episode:selected.episode},'stopped');
    if (await wikiMergeTree(delivery,job,wiki.selection,selected) !== wiki.tree)
        throw Error('The previous selection no longer reconstructs the original tree');
    await pendingWikiMerge(delivery,job,wiki,selected.tree);
    await verifyWikiRefs(delivery,job,{...wiki.selection,episode:selected.episode},'stopped');
    return store.transaction(() => {
        if (guard() !== proof) throw Error('The original wiki evidence changed');
        assertWikiOwners(delivery,job);
        const at = store.clock.now().toISOString();
        wiki.revalidation = {...selected,proof,at};
        job.baseRefreshResume!.wikiBase = structuredClone(wiki);
        job.status = 'queued';
        job.detail = 'The staged merge matches the independent clean integration. Check the graph with repository identity before committing.';
        store.emit('wiki-merge-revalidated',job.detail,'developer',key);
        store.save();
        return {id,at,proof};
    });
}
