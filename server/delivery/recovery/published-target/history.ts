import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { hasForwardReceipt } from '../../publication/conditional-push';
import { isDeepStrictEqual } from 'node:util';
import { artifact, digest } from '../../../store/readback-evidence';
import { snapshotArtifacts } from '../stale-draft/evidence';
import { candidatePushes } from '../unsent-draft/admission';
import type { StaleDraftRefresh } from '../../../../src/contracts/stale-draft';
import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';

export function sealedRefresh(store: Store, job: TicketJob, r: StaleDraftRefresh, end: number) {
    const count = Number(!!r.writerStep) + Number(!!r.reviewStep);
    const begin = end - count;
    if (begin < 0 || digest(job.steps.slice(0, begin)) !== r.history) throw new Error('The sealed prior refresh history changed');
    const stages = [[r.writerStep, r.writerFiles, 'update-base', r.writerClaim],[r.reviewStep, r.reviewFiles, 'review', r.reviewClaim]] as const;
    for (const [index, [hash, files, stage, claim]] of stages.entries()) {
        if (!hash) continue;
        const step = job.steps[begin + index];
        const worker = store.state.workLog?.find(w => w.id === step?.workerId);
        retiredStageClaim(store, job, stage, claim);
        if (!worker || worker.status !== 'completed' || worker.executionStatus !== 'completed' ||
            worker.role !== (stage === 'review' ? 'lead' : 'developer') || worker.lane !== 'delivery' ||
            worker.stage !== 'github-' + stage || worker.ticket !== job.key || !worker.sessionId || !worker.endedAt ||
            !step || digest(step) !== hash || step.stage !== stage || worker?.claimId !== claim ||
            !claim || worker?.requestId !== job.id || !files?.length ||
            !isDeepStrictEqual(files, snapshotArtifacts(files.map(f => artifact(store,f.path)))))
            throw new Error('The retained stage, worker or owned evidence changed');
    }
}

export function sealedHistory(store: Store, job: TicketJob) {
    let previous = '';
    for (const episode of job.publishedTargets || []) {
        if (episode.input.previous !== previous || episode.id !== digest(episode.input) ||
            digest([episode.previousRefresh, episode.previousDraft ?? null]) !== episode.previousDigest)
            throw new Error('A prior published-target disposition changed');
        sealedRefresh(store, job, episode.previousRefresh, episode.historyLength);
        pushAnchor(store, job, episode.input.published, episode.input.push);
        previous = episode.id;
    }
}

export function pushAnchor(store: Store, job: TicketJob, published: string, push: string) {
    const candidates = [job.unsentDraftRecovery, ...(job.publishedTargets||[]).map(e => e.previousDraft)];
    const saved = candidates.find(s => s?.input.head === published && s.push?.id === push);
    const effects = candidatePushes(store,job,published);
    const effect = effects.length === 1 && store.getEffect(effects[0].id);
    const episode = job.publishedTargets?.find(e => e.input.target === saved?.input.target);
    const payload = episode ? { head:published,branch:job.branch,expectedOld:episode.input.published } : {head:published,branch:job.branch};
    retiredStageClaim(store,job,'draft',saved?.push?.claim);
    if (!saved || episode && !hasForwardReceipt(store,job,published,episode.input.published) ||
        !effect || effect.id !== push || push !== `harness:${job.id}:push:${published}` || effect.status !== 'verified' || !effect.dispatchedAt || !effect.verifiedAt || effect.authorization !== 'office-harness' ||
        !isDeepStrictEqual(effect.expectedState,{key:'push:'+published}) ||
        effect.work.projectId !== store.project.id || effect.work.kind !== 'delivery' || effect.work.id !== job.id || effect.operation !== 'git-push' ||
        effect.attemptId !== job.id || effect.target !== `${store.project.repository}:${job.branch}` || !isDeepStrictEqual(effect.payload,payload) ||
        !isDeepStrictEqual(effect.receipt,{head:published}))
        throw new Error('The published anchor has no unique original verified push and retired claim');
}
