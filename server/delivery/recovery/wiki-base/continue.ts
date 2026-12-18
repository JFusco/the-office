import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { digest } from '../../../store/readback-evidence';
import { jobMayRun } from '../../../triage/work-authority';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { conflictRefreshesUsed } from '../../repairs/conflict-refresh-budget';
import { MAX_BASE_UPDATES } from '../../repairs/refresh-conflicted';
import { stoppedAt, stoppedCardEligible } from '../../stopped-card/eligible';
import { salvageRef, verifyLocalBase } from '../stale-base-update';
import { originalWikiChecks } from './checks';
import { verifyOwnershipCard } from './ownership-card';
import { assertWikiOwners, settledWikiEffects, verifyWikiRefs } from './verify';

const input = z.strictObject({request:z.uuid(),episode:z.uuid(),stop:z.iso.datetime(),binding:z.string().regex(/^[a-f0-9]{64}$/)});
const refusal = 'Error: The issue and PR both require fresh, clear ownership';

/** Recover only the gap between the first verified card return and the first writer dispatch. */
export async function continueWikiBase(delivery: GitHubDelivery, key: string, raw: unknown, fenced: () => boolean) {
    const {request,episode,stop,binding} = input.parse(raw);
    const {store} = delivery, co = store.state.coordination;
    const prior = co?.requests?.find(r => r.id === request);
    const wiki = prior?.wikiBase;
    const job = co?.jobs?.find(j => j.id === wiki?.selection.job);
    if (!job || !co || !prior || !wiki || store.project.provider !== 'github' || prior.key !== key || job.key !== key ||
        prior.action !== 'reconcile-base-update' || prior.status !== 'completed' || prior.head !== wiki.selection.worker || fenced())
        throw Error('A completed original wiki request is required');
    const recorded = prior.wikiOwnershipReturn;
    if (recorded) {
        if (recorded.episode !== episode || recorded.stop !== stop || recorded.binding !== binding)
            throw Error('The ownership return was already used');
        return {id:request,episode,at:recorded.at};
    }
    const {selection} = wiki;
    const snapshot = digest([job,prior]);
    const guard = () => {
        assertFeatureGate(store,key);
        const resume = job.baseRefreshResume, card = job.stoppedCard;
        if (fenced() || store.state.coordination !== co || !co.enabled || !co.requests?.includes(prior) ||
            digest([job,prior]) !== snapshot || !resume || resume.requestId !== request || digest(resume) !== binding ||
            !isDeepStrictEqual(resume.wikiBase,wiki) || resume.localHead !== selection.local ||
            job.head !== selection.published || resume.publishedHead !== job.head || job.stage !== 'update-base' ||
            job.repairReason !== 'conflicts' || job.repairCycle || job.mergeAttempt || job.mergeIntentId || job.mergeCommit ||
            job.baseBoardPreflight || job.existingPR || job.mergeApprovalRequired || job.prerequisites?.length || job.repairRelease ||
            job.stop?.at !== stop || job.stop.kind !== 'unclassified' || job.detail !== refusal ||
            card?.reason !== refusal || card.stage !== job.stage || card.stop !== stoppedAt(job) ||
            conflictRefreshesUsed(job) !== MAX_BASE_UPDATES || !jobMayRun(co,job) || !stoppedCardEligible(store,job) ||
            !assessDeliveryEligibility(store,job).eligible ||
            co.jobs?.some(j => j !== job && j.status !== 'cancelled' &&
                (j.key === job.key || j.pr === job.pr || j.branch === job.branch || j.worktree === job.worktree)) ||
            co.requests.some(r => r !== prior && r.key === key && (r.wikiBase || ['queued','working'].includes(r.status))) ||
            originalWikiChecks(store,job,selection.local) !== wiki.originalChecks)
            throw Error('The original pre-dispatch wiki ownership stop changed');
        settledWikiEffects(store,job,[request]);
        verifyOwnershipCard(store,job,selection.episode,episode,false);
    };
    guard();
    await verifyWikiRefs(delivery,job,{...selection,episode},'stopped');
    const ref = await delivery.execute('git',['rev-parse','--verify',salvageRef(job,selection.worker)],
        {cwd:job.worktree,readOnly:true,timeout:15000});
    if (ref.trim() !== selection.local) throw Error('The preserved local merge changed');
    await verifyLocalBase(delivery,job,selection.published);
    return store.transaction(() => {
        guard();
        assertWikiOwners(delivery,job);
        const at = store.clock.now().toISOString();
        prior.wikiOwnershipReturn = {episode,stop,binding,at};
        job.status = 'queued';
        job.detail = 'Ownership verified. Continue the preserved update after the stopped card returns.';
        store.emit('wiki-ownership-return',job.detail,'developer',key);
        store.save();
        return {id:request,episode,at};
    });
}
