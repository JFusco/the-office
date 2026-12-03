import type { WriterAttribution } from '../telemetry/writer-attribution';
import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { TicketJob, WorkTime, StageResult } from '../../src/shared';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { completedExecution } from './worker-completion';
import { permittedWriterRoute } from './writer-route-config';
import { boundCheckFiles } from './bound-checks';
import type { QuotaWriterProof } from './quota/writer-proof';
import type { BoundWriter } from './bound-writer';

/** Persisted native proof remains verifiable after the startup configuration is withdrawn. */
export function proveBoundWriter(store: Store, job: TicketJob, worker: WorkTime, binding: BoundWriter | undefined,
    provider: { writerRouteSha256?: string; model?: string; effort?: string },
    saved: { writerRouteSha256?: string; provider?: string; result: StageResult; checks?: unknown }, scope: 'published-target' | 'accessibility' | 'fresh-target' | QuotaWriterProof, attribution?: WriterAttribution) {
    const r = binding?.route;
    const quota = typeof scope === 'object';
    if (!binding || !r || !(quota ? scope.matches(store,job,worker,binding,saved.result) : permittedWriterRoute(r)) || r.project !== store.project.id || r.repository !== store.project.repository ||
        r.ticket !== job.key || r.job !== job.id || worker.claimId !== binding.claim || worker.provider !== r.provider ||
        worker.role !== 'developer' || worker.stage !== 'github-' + r.stage || worker.requestId !== job.id ||
        binding.cwd !== job.worktree || binding.branch !== job.branch || worker.requestedModel !== r.model ||
        worker.requestedEffort !== r.effort || provider.model !== r.model || provider.effort !== r.effort ||
        !worker.writerRouteSha256 || worker.writerRouteSha256 !== digest(binding) || provider.writerRouteSha256 !== worker.writerRouteSha256 ||
        saved.provider !== r.provider || saved.writerRouteSha256 !== worker.writerRouteSha256 || !completedExecution(store,worker))
        throw new Error('The developer result has no verified original writer binding');
    const usage = worker.accounting?.usage;
    if (!quota && (worker.observedModel && worker.observedModel !== r.model || worker.observedEffort && worker.observedEffort !== r.effort ||
        (usage?.observedModels.some(model => model !== r.model) || usage?.observedEfforts.some(effort => effort !== r.effort)) && !attribution?.matches(worker,r.model,r.effort)))
        throw new Error('Native provider evidence disagrees with the approved writer model or effort');
    const root = resolve(store.dataRoot,'ticket-work',job.id);
    if (scope === 'fresh-target') {
        const e=job.freshTarget;
        if (!e || binding.episode!==e.id || e.id!==digest(e.input) || e.writerClaim!==binding.claim || binding.head!==e.input.retained ||
            binding.target!==e.input.target || r.pr!==job.pr || r.acceptedHead!==e.input.published ||
            binding.outputs!==resolve(root,'writer-checks-'+worker.id)) throw new Error('The admitted fresh writer binding changed');
    } else if (scope === 'published-target') {
        const episode = job.publishedTargets?.at(-1);
        if (r.project !== 'cms-field-vocabulary' || !episode || episode.id !== binding.episode ||
            episode.input.job !== job.id || episode.input.baseline !== binding.head || job.staleDraftRefresh?.writerClaim !== binding.claim ||
            binding.outputs !== resolve(root,'published-target-' + episode.id))
            throw new Error('The original published-target writer binding changed');
    } else if (!quota && (r.project !== 'accessibility-standards' || binding.episode !== null || binding.outputs !== resolve(root,'writer-checks-' + worker.id) ||
        (r.stage === 'update-base' && (job.pr !== r.pr || binding.head !== r.acceptedHead || job.staleDraftRefresh || job.publishedTargets?.length)))) {
        throw new Error('The original Accessibility writer binding changed');
    }
    if (!isDeepStrictEqual(boundCheckFiles(store,binding,saved.result),saved.checks)) throw new Error('The original exact-head check output changed');
    return binding;
}
