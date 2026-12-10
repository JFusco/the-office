import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkTime, StageResult } from '../../src/shared';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { completedExecution } from './worker-completion';
import { boundCheckFiles } from './bound-checks';
import type { QuotaWriterProof } from './quota/writer-proof';
import type { BoundWriter } from './bound-writer';

/** Persisted native proof remains verifiable after the startup configuration is withdrawn. */
export function proveBoundWriter(store: Store, job: TicketJob, worker: WorkTime, binding: BoundWriter | undefined,
    provider: { writerRouteSha256?: string; model?: string; effort?: string },
    saved: { writerRouteSha256?: string; provider?: string; result: StageResult; checks?: unknown }, scope: QuotaWriterProof) {
    const r = binding?.route;
    if (!binding || !r || !scope.matches(store,job,worker,binding,saved.result) || r.project !== store.project.id || r.repository !== store.project.repository ||
        r.ticket !== job.key || r.job !== job.id || worker.claimId !== binding.claim || worker.provider !== r.provider ||
        worker.role !== 'developer' || worker.stage !== 'github-' + r.stage || worker.requestId !== job.id ||
        binding.cwd !== job.worktree || binding.branch !== job.branch || worker.requestedModel !== r.model ||
        worker.requestedEffort !== r.effort || provider.model !== r.model || provider.effort !== r.effort ||
        !worker.writerRouteSha256 || worker.writerRouteSha256 !== digest(binding) || provider.writerRouteSha256 !== worker.writerRouteSha256 ||
        saved.provider !== r.provider || saved.writerRouteSha256 !== worker.writerRouteSha256 || !completedExecution(store,worker))
        throw new Error('The developer result has no verified original writer binding');
    if (!isDeepStrictEqual(boundCheckFiles(store,binding,saved.result),saved.checks)) throw new Error('The original exact-head check output changed');
    return binding;
}
