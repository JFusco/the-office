import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import type { StageResult, TicketJob, WorkTime } from '../../../src/shared';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { QuotaAttribution } from '../../telemetry/quota-writer-attribution';
import type { BoundWriter } from '../bound-writer';
import type { QuotaObservations } from './observations';

/** Match the immutable launch witness and the billed writer to the completed assignment. */
export class QuotaWriterProof {
    private constructor(private native: QuotaAttribution, private observations: QuotaObservations) {}
    /** Missing settings can only be installed with the complete bound result in one recovery transaction. */
    static async missing(worker: WorkTime, observations: QuotaObservations | undefined) {
        if (!observations || worker.quotaSettingsSha256 !== undefined || worker.observedModel != null || worker.observedEffort != null)
            throw Error('Only a wholly missing quota settings receipt can be reconstructed');
        const native = await QuotaAttribution.read(worker);
        return { proof: new QuotaWriterProof(native, observations), settings: { quotaSettingsSha256: digest(native.receipt),
            observedModel: native.receipt.model, observedEffort: native.receipt.effort } };
    }
    matchesResult(result: StageResult) { return this.native.matchesResult(result); }
    static async read(worker: WorkTime, observations: QuotaObservations | undefined) {
        if (!observations) throw new Error('Quota observation store unavailable for writer read-back');
        const native = await QuotaAttribution.read(worker);
        if (digest(native.receipt) !== worker.quotaSettingsSha256 ||
            worker.observedModel !== native.receipt.model || worker.observedEffort !== native.receipt.effort)
            throw new Error('The original verified quota writer settings are required');
        return new QuotaWriterProof(native,observations);
    }
    matches(store: Store, job: TicketJob, worker: WorkTime, binding: BoundWriter, result: StageResult): boolean {
        const route = binding.route, receipt = this.native.receipt;
        const writers = store.state.workLog?.filter(w => w.requestId === job.id && ['github-implement','github-update-base','github-scope-repair'].includes(w.stage)) ?? [];
        if (writers.filter(w => w.id === worker.id || w.claimId === worker.claimId).length !== 1 ||
            writers.some(w => w !== worker && !(Date.parse(w.endedAt) <= Date.parse(worker.startedAt)))) return false;
        if (!('kind' in route) || route.kind !== 'quota' || !worker.quotaWriter || worker.id !== receipt.worker ||
            !worker.claimId || receipt.claim !== worker.claimId || worker.sessionId !== receipt.session ||
            worker.writerRouteSha256 !== receipt.route || binding.cwd !== receipt.cwd ||
            route.model !== receipt.model || route.effort !== receipt.effort || worker.observedModel !== route.model ||
            worker.observedEffort !== route.effort || !worker.accounting || receipt.usage !== digest(worker.accounting.usage) ||
            receipt.cost !== digest(worker.accounting.cost) || worker.quotaSettingsSha256 !== digest(receipt) ||
            binding.episode !== null || binding.outputs !== resolve(store.dataRoot,'ticket-work',job.id,'writer-checks-' + worker.id) ||
            !this.native.matchesResult(result) || !this.native.current()) return false;
        const event = route.observation && this.observations.get(route.observation.worker);
        if (!event || !isDeepStrictEqual(event,route.observation) || route.role !== 'developer' || route.provider !== 'codex' ||
            Date.parse(event.until) <= Date.parse(worker.startedAt) || Date.parse(event.at) > Date.parse(worker.startedAt)) return false;
        if (route.stage === 'implement') return !route.pr && !job.pr && !route.acceptedHead &&
            (result.outcome !== 'passed' || result.evidence.filter(e => e.kind === 'pr').length === 1);
        return route.stage === 'update-base' && !!job.pr && route.pr === job.pr && route.acceptedHead === binding.head;
    }
}
