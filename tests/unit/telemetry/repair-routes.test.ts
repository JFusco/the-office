import { expect, test } from 'vitest';
import { repairRoutes, type RepairTask, type RepairPolicy } from '../../../server/telemetry/repair-routes';
import { claudeRepairArguments } from '../../../server/workers/claude';
import { codexRepairArguments } from '../../../server/workers/codex';

const policy: RepairPolicy = { allowed: ['claude', 'codex'], proof: 'either' };
const review: RepairTask = { stage: 'review', writer: { provider: 'codex', session: 'writer', head: 'a'.repeat(40),
    model: 'gpt-6.2-sol', effort: 'medium' }, allowSameProvider: false };
function eligible(task: RepairTask, settings: RepairPolicy = policy) {
    const selection = repairRoutes(task, settings);
    if (selection.state !== 'eligible') throw new Error(selection.reason);
    return selection.routes;
}

test('work and risk choose one primary and at most one alternative', () => {
    expect(repairRoutes({ stage: 'check' }, policy)).toMatchObject({ state: 'no-model' });
    expect(eligible({ stage: 'investigate' })).toMatchObject([
        { provider: 'codex', model: 'gpt-6.2-sol', effort: 'medium', readOnly: true },
        { provider: 'claude', model: 'claude-opus-5-5', effort: 'medium', readOnly: true },
    ]);
    expect(eligible({ stage: 'repair', risk: 'isolated' })).toMatchObject([
        { model: 'claude-opus-5-5', effort: 'medium', readOnly: false }, { model: 'gpt-6.2-sol', effort: 'medium' },
    ]);
    for (const risk of ['multi-stage', 'failed-validation'] as const)
        expect(eligible({ stage: 'repair', risk })).toMatchObject([
            { model: 'claude-opus-5-5', effort: 'high' }, { model: 'gpt-6.2-astra', effort: 'high' },
        ]);
    expect(eligible({ stage: 'repair', risk: 'sensitive' })).toMatchObject([
        { model: 'gpt-6.2-astra', effort: 'high' }, { model: 'claude-opus-5-5', effort: 'high' },
    ]);
    expect(eligible(review)).toMatchObject([{ provider: 'claude', readOnly: true, effort: 'high' }]);
    expect(eligible({ ...review, allowSameProvider: true })).toMatchObject([{ provider: 'claude' }, { provider: 'codex' }]);
});

test('same-provider review requires positive Sol medium writer evidence and a distinct Astra high reviewer', () => {
    const task = { ...review, allowSameProvider: true };
    const only: RepairPolicy = { allowed: ['codex'], proof: 'codex-only' };
    expect(eligible(task, only)).toMatchObject([{ provider: 'codex', model: 'gpt-6.2-astra', effort: 'high', readOnly: true }]);
    expect(repairRoutes(review, only).state).toBe('blocked');
    expect(repairRoutes(task, { ...only, pin: { model: 'gpt-6.2-sol' } }).state).toBe('blocked');
    for (const patch of [{ model: undefined }, { model: 'unknown' }, { model: 'gpt-6.2-astra' }, { effort: null }, { effort: 'high' }])
        expect(repairRoutes({ ...task, writer: { ...task.writer, ...patch } }, only).state).toBe('blocked');
    expect(repairRoutes({ ...task, writer: { ...task.writer, provider: 'claude', model: 'claude-opus-5-5', effort: null } },
        { allowed: ['claude'], proof: 'either' }).state).toBe('blocked');
});

test('pins constrain every candidate, including alternatives, after permission and proof requirements', () => {
    const task = { stage: 'investigate' } as const;
    expect(eligible(task, { ...policy, pin: { provider: 'claude' } })).toMatchObject([{ provider: 'claude' }]);
    expect(eligible(task, { ...policy, pin: { model: 'gpt-6.2-astra', effort: 'high' } })).toMatchObject([
        { provider: 'codex', model: 'gpt-6.2-astra', effort: 'high' },
    ]);
    expect(eligible(task, { ...policy, pin: { effort: 'high' } }).map(route => route.effort)).toEqual(['high', 'high']);
    expect(eligible({ stage: 'repair', risk: 'unresolved-complex' }, { ...policy, pin: { effort: 'xhigh' } })[0].effort).toBe('xhigh');
    expect(eligible({ stage: 'repair', risk: 'isolated' }, { ...policy, proof: 'codex-only' })).toMatchObject([{ provider: 'codex' }]);
    for (const pin of [{ model: 'other' }, { provider: 'other' }, { provider: 'claude', model: 'gpt-6.2-sol' },
        { effort: 'low' }, { effort: 'xhigh' }, { efFort: 'medium' }, null]) {
        expect(repairRoutes(task, { ...policy, pin } as RepairPolicy)).toMatchObject({ state: 'blocked', reason: expect.any(String) });
    }
    expect(repairRoutes(review, { ...policy, pin: { effort: 'medium' } }).state).toBe('blocked');
    expect(repairRoutes(review, { ...policy, proof: 'codex-only' }).state).toBe('blocked');
    expect(repairRoutes(task, { ...policy, allowed: ['codex'], pin: { provider: 'claude' } }).state).toBe('blocked');
    expect(repairRoutes({ stage: 'repair' } as RepairTask, policy).state).toBe('blocked');
});

test('both adapters emit one explicit selection and a fresh restricted reader', () => {
    const [claude, codex] = eligible({ ...review, allowSameProvider: true });
    const c = claudeRepairArguments(claude, {}, 'fresh-session');
    expect(c[c.indexOf('--model') + 1]).toBe(claude.model);
    expect(c[c.indexOf('--effort') + 1]).toBe('high');
    expect(c[c.indexOf('--session-id') + 1]).toBe('fresh-session');
    expect(c[c.indexOf('--permission-mode') + 1]).toBe('plan');
    expect(c[c.indexOf('--tools') + 1]).toBe('Read,Glob,Grep');
    expect(c).not.toContain('--resume');
    expect(c).not.toContain('--fallback-model');
    const x = codexRepairArguments(codex, '/schema', '/candidate');
    expect(x[x.indexOf('--model') + 1]).toBe(codex.model);
    expect(x.filter(arg => arg.startsWith('model_reasoning_effort='))).toEqual(['model_reasoning_effort="high"']);
    expect(x[x.indexOf('--sandbox') + 1]).toBe('read-only');
    expect(x).toContain('approval_policy="never"');
    expect(x).not.toContain('resume');
    expect(() => claudeRepairArguments(codex, {}, 'id')).toThrow();
    expect(() => codexRepairArguments(claude, '/schema', '/candidate')).toThrow();
});
