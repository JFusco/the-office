import { expect, test } from 'vitest';
import { repairUsage } from '../../../server/telemetry/repair-usage';
import { claudeAccounting } from '../../../server/telemetry/run-accounting';
import { codexUsage } from '../../../server/telemetry/run-usage';
import { codexCost } from '../../../server/telemetry/run-cost';
import type { RepairAttempt } from '../../../server/workers/quota/repair-selection';
import type { RunAccounting } from '../../../src/contracts/telemetry';

const attempt: RepairAttempt = {
    id: 'reader', decisionId: 'decision', head: 'a'.repeat(40), checkedAt: '2026-01-01T00:00:00.000Z',
    stage: 'investigate', status: 'reserved',
    route: { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', source: 'repair-policy', readOnly: true },
};
const rollout = {
    threadId: 'review', cliVersion: null, models: ['fixture'], efforts: ['high'], gaps: [],
    requests: [{ model: 'fixture', effort: 'high', responseId: 'response', turnId: 'turn',
        input: 20, cachedInput: 2, cacheWrite: 0, output: 5, reasoningOutput: 2 }],
};
const accounting: RunAccounting = {
    evidenceId: 'codex:review', provenance: 'live', acceptedAt: attempt.checkedAt, sourcePath: null, sourceSha256: null,
    usage: codexUsage(rollout), cost: codexCost(rollout),
};
const unknown = { observedModels: [], observedEfforts: [], pricing: 'unknown', microUsd: null };

test('live Codex observations show actual settings separately from requests even without a price', () => {
    expect(repairUsage(attempt, 'review', accounting)).toEqual({
        attemptId: 'reader', provider: 'codex', requestedModel: 'gpt-6.2-sol', requestedEffort: 'medium',
        observedModels: ['fixture'], observedEfforts: ['high'], pricing: 'unpriced', microUsd: null,
    });
    expect(repairUsage(attempt, 'review')).toMatchObject(unknown);
});

test('unreserved attempts and imported evidence cannot establish observed usage', () => {
    for (const status of ['unavailable', 'unknown'] as const)
        expect(repairUsage({ ...attempt, status }, 'review', accounting)).toMatchObject(unknown);
    for (const provenance of ['helper-import', 'historical-import'] as const)
        expect(repairUsage(attempt, 'review', { ...accounting, provenance })).toMatchObject(unknown);
});

test('mismatched source, wrong thread and placeholder sessions lose observation and pricing', () => {
    const usage = { ...accounting.usage, source: 'claude-result' as const };
    expect(repairUsage(attempt, 'review', { ...accounting, usage })).toMatchObject(unknown);
    expect(repairUsage(attempt, 'another', accounting)).toMatchObject(unknown);
    for (const session of ['', 'no-thread'])
        expect(repairUsage(attempt, session, { ...accounting, evidenceId: 'codex:' + session })).toMatchObject(unknown);
});

test('Claude binds the invocation to the reserved attempt and never infers effort', () => {
    const route = { ...attempt.route, provider: 'claude' as const, model: 'claude-opus-5-5' };
    const worker = { ...attempt, route };
    const receipt = claudeAccounting({ modelUsage: { fixture: { inputTokens: 3, outputTokens: 1 } } },
        { evidenceId: 'claude:reader', sourcePath: null, sourceSha256: null, at: worker.checkedAt });
    receipt.usage.observedEfforts = ['high'];
    expect(repairUsage(worker, 'reader', receipt)).toMatchObject({
        observedModels: ['fixture'], requestedEffort: 'medium', observedEfforts: [],
    });
    expect(repairUsage({ ...worker, id: 'other' }, 'reader', receipt)).toMatchObject(unknown);
});
