import type { TicketJob, WorkTime } from '../../../../src/shared';
import { sanitize } from '../../../office/security';
import type { Store } from '../../../store/store';
import { quotaEffects } from './effects';
import { quotaOriginal } from './original';

/** Inspect retained replay evidence only. The original observer owns provider reads and settlements. */
export function quotaReplayBlocker(store: Store, job: TicketJob, work: WorkTime): string | undefined {
    try {
        const effect = quotaEffects({ store }, job, work).find(item =>
            ['prepared', 'dispatching', 'uncertain'].includes(item.status) || job.stage === 'implement' &&
            !!(item.dispatchedAt || item.status === 'verified') && ['git-push', 'github-pr-create'].includes(item.operation));
        if (effect) return `Original ${effect.operation} remains with its own read-back.`;
        quotaOriginal(store, job, work);
    } catch (error) {
        if (error instanceof SyntaxError) return 'Original writer evidence could not be parsed.';
        return error instanceof Error ? sanitize(error.message).slice(0, 400) : 'Original writer evidence could not be verified.';
    }
}
