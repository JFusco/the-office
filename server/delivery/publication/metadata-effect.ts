import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../harness/effect';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';
import type { PRMetadataRepair } from '../../../src/contracts/pr-metadata';

/** Match the actual intent and selected assessment before crediting any dispatch of a metadata repair. */
export function dispatchedMetadataEffect(store: Store, job: TicketJob, repair: PRMetadataRepair) {
    const key = `pr-metadata:${repair.id}`;
    const effect = store.getEffect<Record<string, unknown>>(activeEffectId(store, `harness:${job.id}:${key}`));
    return effect?.dispatchedAt && effect.operation === 'github-pr-metadata' && effect.target === repair.binding.url &&
        effect.work.projectId === repair.binding.projectId && effect.work.kind === 'delivery' && effect.work.id === job.id && effect.attemptId === job.id &&
        isDeepStrictEqual(effect.payload.binding, repair.binding) && effect.payload.origin === repair.origin &&
        !!repair.assessment && effect.payload.workerId === repair.assessment.workerId && effect.payload.resultSha256 === repair.assessment.resultSha256 &&
        effect.payload.proposalSha256 === repair.assessment.proposalSha256 && isDeepStrictEqual(effect.payload.selected, repair.assessment.selected) ? effect : undefined;
}
