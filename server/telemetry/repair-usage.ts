import type { RunAccounting } from '../../src/contracts/telemetry';
import type { RepairAttempt } from '../workers/quota/repair-selection';

/** Display only. Report all provider observations, including helpers, without asserting worker identity. */
export function repairUsage(attempt: RepairAttempt, session: string, accounting?: RunAccounting) {
    const { provider, model, effort } = attempt.route;
    const bound = attempt.status === 'reserved' && !!session && accounting?.provenance === 'live' &&
        (provider === 'claude' ? session === attempt.id && accounting.usage.source === 'claude-result' :
            accounting.usage.source === 'codex-rollout' && session !== 'no-thread') &&
        accounting.evidenceId === provider + ':' + session ? accounting : undefined;
    return {
        attemptId: attempt.id, provider, requestedModel: model, requestedEffort: effort,
        observedModels: bound?.usage.observedModels ?? [],
        observedEfforts: provider === 'claude' ? [] : bound?.usage.observedEfforts ?? [],
        pricing: bound?.cost.completeness ?? 'unknown', microUsd: bound?.cost.microUsd ?? null,
    };
}
