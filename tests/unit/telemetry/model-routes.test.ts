import { expect, test } from 'vitest';
import { assertModelOverrides, resolveModelRoute } from '../../../server/telemetry/model-routes';
import { codexArguments } from '../../../server/workers/codex';

const policy = async () => JSON.stringify({ roles: { lead: { model: 'gpt-6-sol', reasoning_effort: 'medium' } } });

test('new assignments use the selected model and effort for each Office role', async () => {
    const astra = { provider: 'codex', model: 'gpt-6.3-astra', effort: 'high', source: 'default' };
    const sol = { provider: 'codex', model: 'gpt-6.2-sol', effort: 'high', source: 'default' };
    for (const role of ['lead', 'cto'] as const)
        expect(await resolveModelRoute(role, {}, policy)).toEqual({ ...astra, effort: 'xhigh' });
    for (const role of ['qa', 'it', 'analyst'] as const)
        expect(await resolveModelRoute(role, {}, policy, false)).toEqual(astra);
    for (const role of ['pm', 'knowledge'] as const)
        expect(await resolveModelRoute(role, {}, policy)).toEqual(sol);
    expect(await resolveModelRoute('developer', {}, policy)).toEqual({ provider: 'claude', model: 'claude-opus-5-6', effort: 'high', source: 'default' });
});

test('retained QA Team runs use their own lead policy', async () => {
    expect(await resolveModelRoute('qa', {}, policy)).toMatchObject({ provider: 'codex', model: 'gpt-6-sol', effort: 'medium', source: 'qa-policy' });
});

test('overrides pin Codex roles only and are validated', async () => {
    expect(await resolveModelRoute('lead', { lead: { model: 'gpt-6.1-sol', effort: 'xhigh' } }, policy)).toMatchObject({ model: 'gpt-6.1-sol', effort: 'xhigh', source: 'config' });
    expect(() => assertModelOverrides({ developer: { model: 'gpt-6-astra', effort: 'high' } })).toThrow();
    expect(() => assertModelOverrides({ pm: { model: 'gpt 6', effort: 'high' } })).toThrow();
    expect(() => assertModelOverrides({ pm: { model: 'gpt-6-astra', effort: 'turbo' } })).toThrow();
    expect(() => assertModelOverrides({ pm: { model: 'gpt-6-astra', effort: 'high' } })).not.toThrow();
});

test('Codex receives exactly one model and one effort setting', () => {
    const args = codexArguments('/schema.json', '/cwd', true, { model: 'gpt-6-sol', effort: 'medium' });
    expect(args.filter(arg => arg === '--model')).toHaveLength(1);
    expect(args.filter(arg => arg.startsWith('model_reasoning_effort='))).toEqual(['model_reasoning_effort="medium"']);
});

test('routine Office QA uses configured/default Codex directly without loading QA Team', async () => {
    const unavailable = async () => { throw new Error('QA Team is not installed'); };
    expect(await resolveModelRoute('qa', {}, unavailable, false)).toMatchObject({source:'default',model:'gpt-6.3-astra'});
    expect(await resolveModelRoute('qa', {qa:{model:'gpt-6.1-sol',effort:'high'}}, unavailable, false)).toMatchObject({source:'config',model:'gpt-6.1-sol'});
});
