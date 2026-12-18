import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { HarnessRequest, StageResult, TicketJob } from '../../../../src/shared';
import { rootArtifact, sha } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { currentAssignment } from '../../../workers/assignment-context';
import { subjectEffects } from '../../harness/subject-effects';
import { openJobOwner, verifyOwnedIssueStatus } from '../../intake/open-job-owner';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { remoteRefs } from '../../publication/marker-publication';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { verifyConflictTarget } from '../conflict-target';

type Selection = NonNullable<HarnessRequest['wikiBase']>['selection'];

export function hasWikiContinuation(store: Store, job: TicketJob): boolean {
    const resume = job.baseRefreshResume;
    return !!resume && (!!resume.wikiBase || !!store.state.coordination?.requests?.some(r => r.id === resume.requestId && r.wikiBase));
}

export function checkedFiles(delivery: GitHubDelivery, job: TicketJob, result: StageResult) {
    const root = resolve(delivery.store.dataRoot,'ticket-work',job.id);
    const files = result.evidence.filter(e => e.kind === 'checks' && e.commit === result.commit && e.path)
        .map(e => rootArtifact(root,e.path));
    if (!files.length) throw Error('Saved checks on this exact head are required');
    return files;
}

/** Read current subject writes, including those issued by the original or resumed writer. */
export function settledWikiEffects(store: Store, job: TicketJob, additional: string[] = []) {
    const route = job.stoppedCard?.route;
    const workers = (store.state.workLog || []).filter(w => w.requestId === job.id);
    const effects = subjectEffects(store, job, [job.prUrl, store.project.repository + ':' + job.branch,
        ...(route ? [route.item, route.project + ':' + route.item] : []),
        ...workers.flatMap(w => [w.id, w.claimId || '']), ...additional], { populatedOnly: true });
    if (effects.some(e => e.status !== 'verified' && !(e.status === 'rejected' && (!e.dispatchedAt || e.notLandedAt))))
        throw Error('All wiki continuation subject writes must be settled');
    return effects;
}

/** Confirm both provider views. The original lane revision is needed until the writer starts. */
export async function verifyWikiRefs(delivery: GitHubDelivery, job: TicketJob, selection: Selection,
    phase: 'stopped' | 'returned' | 'result', ownId?: string) {
    const {store,execute,sessionBridge} = delivery;
    const {published,target,episode} = selection;
    const pr = await delivery.verifyPR(job,true);
    if (pr.number !== job.pr || pr.html_url !== job.prUrl || pr.state !== 'open' || pr.draft !== false || pr.merged_at !== null ||
        pr.head?.ref !== job.branch || pr.head.sha !== published || pr.head.repo?.full_name !== store.project.repository ||
        pr.base?.ref !== store.project.target || pr.base.repo?.full_name !== store.project.repository ||
        phase === 'stopped' && (pr.mergeable !== false || pr.mergeable_state !== 'dirty'))
        throw Error('The original open PR or required conflict changed');
    if (phase === 'stopped') await verifyConflictTarget(delivery,job,pr,target);
    if (phase === 'result') {
        // The ordinary base-update lane move may have advanced the original return revision.
        if (!await openJobOwner(store,execute,job,true)) throw Error('The admitted issue owner changed');
    } else {
        const {route,option,revision} = draftLaneReceipt(store,job,phase === 'returned');
        assertFieldSettled(store,route,'');
        if (job.stoppedCard?.id !== episode || !await verifyOwnedIssueStatus(store,execute,job,{...route,option},revision))
            throw Error('The admitted owner or stopped card changed');
    }
    const refs = await remoteRefs(execute,job,store.project.target);
    if (refs.candidate !== published || refs.target !== target || (await delivery.api('commits/' + store.project.target)).sha !== target)
        throw Error('The approved published head or target moved');
    await sessionBridge?.refresh();
    for (const key of [job.key,'GH-' + job.pr]) {
        const owner = sessionBridge?.forProject(store,key,ownId);
        if (!owner?.fresh || !owner.complete || owner.project !== store.project.id || owner.key !== key || owner.ownership.status !== 'clear')
            throw Error('The issue and PR both require fresh, clear ownership');
    }
}

/** Protect the selected tree and both parents even if the writer returns a different valid-looking merge. */
export async function verifyWikiResult(delivery: GitHubDelivery, job: TicketJob, result: StageResult, currentTarget: string) {
    const resume = job.baseRefreshResume;
    if (!resume) return;
    const admitted = delivery.store.state.coordination?.requests?.find(r => r.id === resume.requestId);
    const wiki = admitted?.wikiBase;
    if (!wiki && !resume.wikiBase) return;
    if (!wiki || !isDeepStrictEqual(wiki,resume.wikiBase) || admitted.status !== 'completed' ||
        admitted.head !== wiki.selection.worker || admitted.key !== job.key || wiki.selection.job !== job.id ||
        wiki.selection.local !== resume.localHead || wiki.selection.published !== job.head || !/^[a-f0-9]{40}$/.test(result.commit))
        throw Error('The original wiki decision changed');
    const {local,target} = wiki.selection;
    const actual = await delivery.execute('git',['show','-s','--format=%T %P',result.commit],
        {cwd:job.worktree,readOnly:true,env:{GIT_NO_REPLACE_OBJECTS:'1'}});
    if (actual.trim() !== [wiki.tree,local,target].join(' ') || currentTarget !== target)
        throw Error('The final merge must match the checked integration tree, saved merge and approved target');
    // Acceptance saves this result before validating it. Every earlier step remains historical evidence.
    const history = job.steps.at(-1)?.result === result ? job.steps.slice(0,-1) : job.steps;
    const earlierPaths = new Set(history.flatMap(s => s.result.evidence.filter(e => e.path).map(e => resolve(e.path))));
    if (!history.some(s => s.stage === 'update-base' && s.result.commit === local) ||
        !checkedFiles(delivery,job,result).some(f => f.sha256 !== sha('') && !earlierPaths.has(f.path)))
        throw Error('The new head requires fresh nonempty developer checks');
    await delivery.engine.maintenance.verifyCandidate({ issue: Number(job.key.slice(3)), worktree: job.worktree,
        branch: job.branch, head: result.commit, summary: 'Read back the approved wiki merge' });
    await verifyWikiRefs(delivery,job,wiki.selection,'result',job.id);
    settledWikiEffects(delivery.store,job,[admitted.id,currentAssignment()?.claim.id || '']);
}
