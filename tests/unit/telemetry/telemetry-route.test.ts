import { afterEach, expect, test } from 'vitest';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { telemetryRoute } from '../../../server/telemetry/telemetry-route';
import { codexUsage } from '../../../server/telemetry/run-usage';
import { repairUsage } from '../../../server/telemetry/repair-usage';
import { codexCost } from '../../../server/telemetry/run-cost';
import { claudeAccounting } from '../../../server/telemetry/run-accounting';
import type { RepairAttempt } from '../../../server/workers/quota/repair-selection';
import type { WorkTime } from '../../../src/shared';

const stores: Store[] = [];
afterEach(() => stores.splice(0).forEach(s => s.close()));
const work = (id: string, ticket: string): WorkTime => ({ id, role: 'lead', task: 't', ticket, stage: 'review', requestId: '', sessionId: '', provider: 'codex', model: '', effort: '', status: 'completed', startedAt: new Date().toISOString(), lastHeartbeatAt: '', endedAt: '', elapsedMs: 1, queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '' });
function offices() {
    const map = new Map<string, Store>();
    for (const id of ['brain', 'cms-field-vocabulary']) { const s = new Store(':memory:', projectById(id)); stores.push(s); map.set(id, s); }
    map.get('brain')!.state.workLog = [work('a', 'GH-10')];
    map.get('cms-field-vocabulary')!.state.workLog = [work('b', 'GH-20')];
    return { stores: () => map };
}
const get = (query: string, context = offices()) => telemetryRoute(new Request(`http://127.0.0.1/api/telemetry?${query}`), new URL(`http://127.0.0.1/api/telemetry?${query}`), { offices: context });

test('the office-wide report covers every project and ignores other paths', async () => {
    const response = await get('scope=office&days=all');
    expect(response!.status).toBe(200);
    expect((await response!.json()).byProject.map((r: any) => r.id).sort()).toEqual(['brain', 'cms-field-vocabulary']);
    expect(await telemetryRoute(new Request('http://127.0.0.1/api/other'), new URL('http://127.0.0.1/api/other'), { offices: offices() })).toBeUndefined();
});

test('invalid scope, unknown project, ticket without project, bad key, and another project\'s ticket are rejected', async () => {
    for (const query of ['scope=team', 'days=90', 'scope=project&projectId=nope', 'scope=office&ticket=GH-10', 'scope=project&projectId=brain&ticket=CEC-1', 'scope=project&projectId=brain&ticket=GH-20'])
        expect((await get(query))!.status, query).toBe(400);
    expect((await get('scope=project&projectId=brain&ticket=GH-10'))!.status).toBe(200);
});

test('repair telemetry preserves requested vs observed settings, account gaps and unpriced usage', async () => {
    const context = offices(), project = context.stores().get('brain')!;
    const attempt: RepairAttempt = { id: 'worker', decisionId: 'decision', head: '1'.repeat(40), checkedAt: new Date().toISOString(),
        stage: 'investigate', status: 'reserved',
        route: { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', source: 'repair-policy', readOnly: true } };
    const model = 'unpriced-fixture', effort = 'high';
    const rollout = { threadId: 'thread', cliVersion: null, models: [model], efforts: [effort], gaps: [],
        requests: [{ model, effort, responseId: 'response', turnId: 'turn', input: 20, cachedInput: 2, cacheWrite: 0, output: 5, reasoningOutput: 2 }] };
    const accounting = { evidenceId: 'codex:thread', provenance: 'live' as const, acceptedAt: attempt.checkedAt,
        sourcePath: null, sourceSha256: null, usage: codexUsage(rollout), cost: codexCost(rollout) };
    const settings = repairUsage(attempt, 'thread', accounting);
    expect(settings).toMatchObject({ requestedModel: 'gpt-6.2-sol', requestedEffort: 'medium',
        observedModels: [model], observedEfforts: ['high'], pricing: 'unpriced', microUsd: null });
    expect(repairUsage(attempt, 'another', accounting)).toMatchObject({
        observedModels: [], observedEfforts: [], pricing: 'unknown', microUsd: null,
    });
    project.state.workLog = [{ ...work(attempt.id, ''), requestedModel: settings.requestedModel, requestedEffort: settings.requestedEffort, accounting }];
    const response = await get('scope=project&projectId=brain&days=all', context);
    expect((await response!.json()).totals).toMatchObject({ runs: 1, unpricedRuns: 1, tokens: { uncachedInput: 18, output: 5 } });
    const claude = claudeAccounting({ modelUsage: { 'claude-opus-5-5': { inputTokens: 1, outputTokens: 1 } } },
        { evidenceId: 'claude:worker', at: attempt.checkedAt, sourcePath: null, sourceSha256: null });
    const reader = { ...attempt, route: { ...attempt.route, provider: 'claude' as const, model: 'claude-opus-5-5' } };
    expect(repairUsage(reader, 'worker', claude)).toMatchObject({ requestedEffort: 'medium', observedEfforts: [], observedModels: ['claude-opus-5-5'] });
    expect(repairUsage(reader, 'worker')).toMatchObject({
        observedModels: [], observedEfforts: [], pricing: 'unknown', microUsd: null,
    });
});
