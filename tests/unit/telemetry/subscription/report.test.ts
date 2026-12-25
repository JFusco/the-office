import { expect, test } from 'vitest';
import { claudeCost } from '../../../../server/telemetry/run-cost';
import { subscriptionReport, type Attempt } from '../../../../server/telemetry/subscription/report';
import { inventory } from '../../../../scripts/model-launches/inventory';
import { examples, rehearsal, replayTime } from '../../../../scripts/model-launches/rehearsal';

const report = (attempt: Attempt) => subscriptionReport(attempt, replayTime);

test('both providers require a mapped adapter and affirmative evidence, even in a rehearsal', () => {
    const rows = inventory();
    expect(() => examples(rows.filter(row => row.family !== 'discussion'))).toThrow('Unmapped');
    for (const provider of ['codex', 'claude'] as const) {
        const scenarios = examples(rows).filter(x => x.provider === provider);
        expect(scenarios.map(x => x.eligibility)).toEqual(['eligible for pilot', 'unknown', 'unknown', 'unknown',
            'excluded', 'excluded', 'excluded', 'excluded', 'excluded']);
        expect(scenarios[0]).toMatchObject({ profile: 'reader', boundaryMatches: true, login: 'subscription',
            effortVerified: true, overageEvidenceAgeMs: 300000, estimateMicroUsd: null });
        expect(scenarios.find(x => x.scenario === 'model conflict')).toMatchObject({
            observedModel: null, reason: 'Model evidence conflicts',
        });
        expect(scenarios.every(x => x.scope === 'offline' && x.authorized === false)).toBe(true);
    }
});

test('a native mismatch excludes the attempt even with a matching request and billing estimate', () => {
    const a = rehearsal('claude');
    const cost = claudeCost({ total_cost_usd: 0.25, modelUsage: { [a.work.requestedModel]: { costUSD: 0.25, costBasis: 'list' } } });
    const work = { ...a.work, accounting: { cost } };
    expect(report({ ...a, work, controls: undefined })).toMatchObject({ eligibility: 'unknown', estimateMicroUsd: 250000 });
    const settings = { ...a.settings, observedAssistantModels: ['other'] };
    expect(report({ ...a, work, settings })).toMatchObject({
        eligibility: 'excluded', observedModel: null, reason: 'Model evidence conflicts',
    });
    expect(report({ ...a, settings: { ...a.settings, observedAssistantModels: [] } }).eligibility).toBe('unknown');
    expect(report({ ...a, settings: { ...a.settings, observedEffort: null } })).toMatchObject({ eligibility: 'unknown', effortVerified: false });
    expect(report({ ...a, settings: { ...a.settings, observedEffort: 'high' } })).toMatchObject({
        eligibility: 'excluded', observedEffort: null, reason: 'Effort evidence conflicts', effortVerified: false,
    });
    expect(report({ ...a, work: { ...work, observedModel: null, model: a.work.requestedModel } })).toMatchObject({
        eligibility: 'unknown', observedModel: null, estimateMicroUsd: 250000 });
});

test('requested effort disagreement has its own reason when observed settings agree', () => {
    const a = rehearsal('claude');
    expect(report({ ...a, settings: { ...a.settings, requestedEffort: 'high' } })).toMatchObject({
        eligibility: 'excluded', reason: 'Requested settings conflict', observedEffort: a.work.observedEffort, authorized: false,
    });
});

test('completion diagnostics must agree with the recorded process and outcome', () => {
    const a = rehearsal('codex');
    const work = { ...a.work, processId: a.diagnostic.processGroup };
    const expected = { eligibility: 'unknown', reason: 'Completion unverified', effortVerified: false, authorized: false };
    expect(report({ ...a, work: { ...work, processId: 2 } })).toMatchObject(expected);
    expect(report({ ...a, work, diagnostic: { ...a.diagnostic, failureCategory: 'timeout' } })).toMatchObject(expected);
    const matching = report({ ...a, work });
    expect(matching).toMatchObject({ eligibility: 'eligible for pilot', effortVerified: true, authorized: false });
    expect(matching).toEqual(report(a));
});

test('complete single-request Codex usage can contradict selected settings', () => {
    const a = rehearsal('codex');
    const usage = { source: 'codex-rollout', completeness: 'complete', requests: 1 };
    const withUsage = (usage: unknown) => ({
        ...a.work, accounting: { cost: { completeness: 'unpriced', microUsd: null }, usage },
    });
    const modelConflict = report({ ...a, work: withUsage({ ...usage, observedModels: ['gpt-6-sol'] }) });
    const effortConflict = report({ ...a, work: withUsage({ ...usage, observedEfforts: ['low'] }) });
    const excluded = { eligibility: 'excluded', effortVerified: false, authorized: false };
    expect(modelConflict).toMatchObject({ ...excluded, reason: 'Model evidence conflicts', observedModel: null });
    expect(effortConflict).toMatchObject({ ...excluded, reason: 'Effort evidence conflicts', observedEffort: null });
    expect(JSON.stringify(modelConflict)).not.toContain('gpt-6-sol');
    expect(JSON.stringify(effortConflict)).not.toContain('"low"');
    const matching = withUsage({ ...usage, observedModels: [a.work.observedModel], observedEfforts: [a.work.observedEffort] });
    expect(report({ ...a, work: matching })).toEqual(report(a));
    expect(report({ ...a, work: matching, settings: { ...a.settings, observedModel: null } })).toMatchObject({
        eligibility: 'unknown', reason: 'Native model unverified', effortVerified: false,
    });
    const aggregate = withUsage({ ...usage, requests: 2, observedModels: ['gpt-6-sol'], observedEfforts: ['low'] });
    expect(report({ ...a, work: aggregate })).toEqual(report(a));
});

test('missing, stale, cross-context or unrecognized records cannot supply evidence', () => {
    const a = rehearsal('codex');
    for (const key of ['spawn', 'work', 'policy', 'settings', 'diagnostic', 'controls'])
        expect(report({ ...a, [key]: undefined }).eligibility, key).toBe('unknown');
    for (const key of ['requestedModel', 'requestedEffort', 'observedModel', 'observedEffort']) {
        expect(report({ ...a, work: { ...a.work, [key]: undefined } }).eligibility, key).toBe('unknown');
        expect(report({ ...a, settings: { ...a.settings, [key]: null } }).eligibility, key).toBe('unknown');
    }
    for (const key of ['clientVersion', 'accountRevision', 'contextRevision', 'settingsRevision', 'termsRevision',
        'workerId', 'model', 'provider', 'effort'])
        expect(report({ ...a, controls: { ...a.controls, [key]: 'changed' } }).eligibility, key).toBe('unknown');
    for (const change of [{ expiresAt: new Date(replayTime).toISOString() }, { checkedAt: '2026-12-01T14:59:01Z' },
        { checkedAt: '2026-12-01T04:52:00Z' }, { checkedAt: '2026-11-30T15:00:00Z' }, { checkedAt: 'invalid' },
        { checkedAt: '2026-12-01T15:12:00Z' }, { login: 'unknown' }, { hardStop: 'true' }, { extra: 'private' }])
        expect(report({ ...a, controls: { ...a.controls, ...change } }).eligibility).toBe('unknown');
    expect(report({ ...a, policy: { ...a.policy, workerId: 'foreign' } }).eligibility).toBe('unknown');
    expect(report({ ...a, spawn: { ...a.spawn, requestChecked: false } }).eligibility).toBe('unknown');
    expect(report({ ...a, diagnostic: { ...a.diagnostic, outcome: 'failed' } }).eligibility).toBe('unknown');
    expect(subscriptionReport(a, Number.NaN).eligibility).toBe('unknown');
});

test('neither a billed route nor effective tools qualify', () => {
    const a = rehearsal('codex');
    for (const change of [{ login: 'key' }, { login: 'gateway' }, { permitted: false }, { triggerApproved: false },
        { attributable: false }, { pinnedOrRefused: false }, { hardStop: false }])
        expect(report({ ...a, controls: { ...a.controls, ...change } }).eligibility).toBe('excluded');
    for (const change of [{ hooks: true }, { plugins: true }, { mcp: true }, { helpers: true }, { substitution: true },
        { managedPolicyPreserved: false }, { endpoint: 'gateway' }]) {
        const configuration = { ...a.spawn.configuration, ...change };
        expect(report({ ...a, spawn: { ...a.spawn, configuration } }).eligibility).toBe('excluded');
    }
    expect(report({ ...a, work: { ...a.work, quotaWriter: true } }).eligibility).toBe('excluded');
});

test('private input is kept out of both valid and refused reports', () => {
    const a = rehearsal('claude'), secret = 'PrivateMarker', before = structuredClone(a);
    const work = { ...a.work, task: secret, ticket: secret, sessionId: secret };
    const policy = { ...a.policy, workspaceRoot: '/' + secret };
    const ordinary = report({ ...a, work, policy, settings: { ...a.settings, detail: secret, providerModelUsage: { [secret]: {} } } });
    expect(ordinary.eligibility).toBe('eligible for pilot');
    const malformed = report({ ...a, work: { ...work, requestedModel: secret, observedModel: secret,
        requestedEffort: secret, observedEffort: secret }, spawn: { ...a.spawn, child: { ...a.spawn.child, env: { API_KEY: secret } } } });
    expect(malformed.eligibility).not.toBe('eligible for pilot');
    const bad = report({ ...a, work: { ...work, provider: secret }, settings: { observedModel: secret } });
    expect(JSON.stringify([ordinary, malformed, bad])).not.toContain(secret);
    expect(a).toEqual(before);
});
