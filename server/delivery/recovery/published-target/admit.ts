import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { z } from 'zod';
import { digest, artifact } from '../../../store/readback-evidence';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import { unsettledFor } from '../../attempts/draft-retry';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import { originalGit, type Execute } from '../../publication/original-git';
import { remoteRefs } from '../../publication/marker-publication';
import { assertDraftLane, draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { refreshRequirements } from '../stale-draft/stage';
import { publishedOwnership } from './ownership';
import { descendantTarget } from './refs';
import { sealedHistory, sealedRefresh, pushAnchor } from './history';
import { resumeEpisode } from './resume';
import type { Store } from '../../../store/store';
import type { ReleaseIdentity } from '../../../office/release-identity';

const sha = z.string().regex(/^[a-f0-9]{40}$/);
const packet = z.object({ job:z.string().uuid(),stop:z.string().uuid(),failureAt:z.string().datetime(),previous:z.union([z.literal(''),z.string().regex(/^[0-9a-f]{64}$/)]),
    pr:z.number().int().positive(),published:sha,push:z.string().min(1),baseline:sha,oldTarget:sha,target:sha,snapshot:sha,
    revision:z.string().min(1),owner:z.string().trim().min(1),release:sha }).strict();

/** Morgan grants one integration against authenticated live refs, never an allowance for arbitrary future targets. */
export async function integratePublishedTarget(store: Store, key: string, value: unknown, execute: Execute, release: () => ReleaseIdentity) {
    const input = packet.parse(value), id = digest(input);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') || [];
    const job = jobs[0];
    if (jobs.length !== 1 || job.id !== input.job) throw new Error('One original delivery is required');
    const prior = () => job.publishedTargets?.find(e => e.id === id);
    if (prior()) { await resumeEpisode(store,job,id,execute,release); return prior(); }
    const previous = job.publishedTargets?.at(-1), r = job.staleDraftRefresh, d = job.unsentDraftRecovery;
    if (!r || r.input.job !== job.id || r.project !== store.project.id || r.repository !== store.project.repository ||
        r.branch !== job.branch || r.worktree !== job.worktree || r.targetBranch !== store.project.target) throw new Error('Original recovered PR identity is required');
    const failure = d?.failure || r.failure;
    const refused = previous?.refusedPush;
    const latestHead = d?.push && !refused ? d.input.head : previous?.input.published;
    const latestPush = refused ? previous.input.push : d?.push?.id ?? previous?.input.push;
    const check = () => {
        const serving = release();
        if (serving.status !== 'verified' || serving.commit !== input.release || input.target === input.oldTarget ||
            (previous?.id || '') !== input.previous || previous !== job.publishedTargets?.at(-1) ||
            r !== job.staleDraftRefresh || d !== job.unsentDraftRecovery || input.oldTarget !== r.input.target ||
            input.published !== latestHead || input.push !== latestPush || !isDeepStrictEqual(job.stop,r.originalStop) ||
            d && (!r.completedAt || d.input.head !== r.integrated || d.accepted !== r.reviewStep ||
                !isDeepStrictEqual(d.input,{...r.input,head:r.integrated}) || d.repository !== r.repository ||
                d.project !== r.project || d.worktree !== r.worktree || d.branch !== r.branch ||
                !isDeepStrictEqual(d.card,r.card) || !isDeepStrictEqual(d.originalStop,r.originalStop)) ||
            !failure || failure.at !== input.failureAt || input.stop !== r.input.stop || input.stop !== job.stoppedCard?.id ||
            input.pr !== job.pr || input.pr !== r.input.pr || input.baseline !== job.head ||
            (r.integrated || r.input.head) !== job.head || job.stage !== 'draft' || !['blocked','interrupted'].includes(job.status) ||
            !previous && (!r.completedAt || !d?.push || d.push.id !== input.push || d.input.head !== input.published ||
                failure.detail !== 'Error: The authorized PR or target changed during publication') ||
            previous && !previous.supersededAt && (!d?.push || d.push.id !== input.push || d.input.head !== input.published ||
                failure.detail !== 'Error: The authorized PR or target changed during publication') ||
            d?.completedAt || d?.continuation && !d.failure || job.parked || job.prMetadataRepair || job.repairCycle ||
            job.mergeAttempt || job.mergeApprovalRequired || job.prerequisites?.length || job.dependsOnPR ||
            !assessDeliveryEligibility(store,job).eligible || store.state.coordination?.requests?.some(x=>x.key===key && ['queued','working'].includes(x.status)) ||
            unsettledFor(store,job,unsettledEffects(store)) || job.boardUpdates?.some(x=>x.status!=='verified'))
            throw new Error('The original stopped publication, retired episode and authority must match');
        if (refused) {
            retiredStageClaim(store,job,'draft',d?.push?.claim);
            const effect = store.getEffect(refused.effect);
            const capture = artifact(store,resolve(store.dataRoot,'ticket-work',job.id,'push-' + refused.head,'intent.json'));
            if (refused.effect !== d?.push?.id || refused.claim !== d.push.claim || refused.head !== d.input.head ||
                refused.expectedOld !== previous.input.published || digest(capture) !== refused.intent ||
                effect?.status !== 'rejected' || !effect.dispatchedAt ||
                !isDeepStrictEqual(effect.payload,{head:refused.head,branch:job.branch,expectedOld:refused.expectedOld}) ||
                !isDeepStrictEqual(effect.receipt,{kind:'refused-before-native',episode:previous.id,...refused}))
                throw new Error('The native pre-command refusal changed');
        }
        sealedHistory(store,job); sealedRefresh(store,job,r,job.steps.length); pushAnchor(store,job,input.published,input.push);
        const lane = draftLaneReceipt(store,job,true);
        assertFieldSettled(store,lane.route,'');
        if (lane.revision !== input.revision || store.db.prepare("SELECT 1 FROM effects WHERE instr(id,?)=1 AND instr(id,':in-review:lane:')>0 LIMIT 1")
            .get(`harness:${job.id}:draft:${input.published}:`)) throw new Error('The returned issue revision or final move changed');
        return serving;
    };
    check();
    const before = digest(job), {pr,fingerprint} = await publishedOwnership(store,job,execute,input.owner);
    if (pr.head.sha !== input.published || pr.base.sha !== input.snapshot) throw new Error('The provider PR snapshot changed');
    await descendantTarget(store,input.oldTarget,input.target,execute);
    await descendantTarget(store,input.snapshot,input.target,execute);
    await verifyRepairCandidate(store.project,job,execute);
    await originalGit(execute,job.worktree)(['merge-base','--is-ancestor',input.published,input.baseline]);
    await assertDraftLane(store,job,execute,true);
    const refs = await remoteRefs(execute,job,store.project.target);
    if (refs.target !== input.target || refs.candidate !== input.published) throw new Error('The live refs changed');
    return store.transaction(() => {
        if (prior()) return prior();
        const serving = check();
        if (digest(job) !== before || store.state.coordination?.jobs?.find(j=>j.id===input.job)!==job) throw new Error('Delivery changed during admission');
        const previousRefresh = structuredClone(r), previousDraft = d && structuredClone(d);
        const e = { id,input,ownership:fingerprint,historyLength:job.steps.length,previousRefresh,previousDraft,
            previousDigest:digest([previousRefresh,previousDraft??null]) };
        (job.publishedTargets ??= []).push(e);
        job.staleDraftRefresh = { input:{...r.input,head:input.baseline,target:input.target,published:input.published,snapshot:input.snapshot,release:input.release},
            project:r.project,repository:r.repository,branch:r.branch,worktree:r.worktree,targetBranch:r.targetBranch,
            loadedHash:serving.hash,originalStop:structuredClone(r.originalStop),card:structuredClone(r.card),
            history:digest(job.steps),requirements:refreshRequirements(store,job),accepted:digest(job.steps.at(-1)),previousTarget:input.oldTarget,
            admittedAt:store.clock.now().toISOString() };
        delete job.unsentDraftRecovery;
        job.stop=structuredClone(r.originalStop); job.stage='update-base'; job.status='integrating-published';
        job.detail='Morgan admitted a fresh target on the original published candidate. Alex owns the integration.';
        store.emit('published-target-admitted',job.detail,'pm',key);
        return e;
    });
}
