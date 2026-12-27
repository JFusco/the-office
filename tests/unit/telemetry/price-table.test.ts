import { expect, test } from 'vitest';
import { codexPricedModels, codexPriceRef } from '../../../server/telemetry/price-table';

test('price rows are exact-model; an alias or unknown model never borrows another row', () => {
    expect(codexPricedModels().sort()).toEqual(['gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol', 'gpt-6.2-sol', 'gpt-6.3-astra']);
    expect(codexPriceRef('gpt-6-astra', 'short', null)?.rates).toEqual({ input: 10, cachedInput: 1, cacheWrite: null, output: 50 });
    expect(codexPriceRef('gpt-6-astra', 'long', null)?.rates).toEqual({ input: 20, cachedInput: 2, cacheWrite: null, output: 75 });
    for (const model of ['gpt-6', 'gpt-6-astra-law', 'codex-auto-review', 'constructor', '__proto__']) expect(codexPriceRef(model, 'short', null)).toBeNull();
});

test('the new Office routes carry their own short and long standard estimates', () => {
    const rates = (model: string, band: 'short' | 'long') => {
        const shortWrite = codexPriceRef(model, band, '30m')!;
        expect(shortWrite.asOf).toBe('2026-12-26');
        const { input, cachedInput, output, cacheWrite } = shortWrite.rates;
        return [input, cachedInput, output, cacheWrite, codexPriceRef(model, band, '12h')!.rates.cacheWrite];
    };
    expect(rates('gpt-6.3-astra', 'short')).toEqual([8, 0.4, 40, 10, 20]);
    expect(rates('gpt-6.3-astra', 'long')).toEqual([16, 0.8, 60, 20, 40]);
    expect(rates('gpt-6.2-sol', 'short')).toEqual([2, 0.1, 10, 2.5, 5]);
    expect(rates('gpt-6.2-sol', 'long')).toEqual([4, 0.2, 15, 5, 10]);
});

test('a snapshot names its source, date, tier, band and region so history is never repriced', () => {
    expect(codexPriceRef('gpt-6-sol', 'short', '12h')).toMatchObject({
        id: 'openai:gpt-6-sol:standard:short:12h:global:2026-11-07', tier: 'standard', region: 'global',
        sourceUrl: 'https://developers.openai.com/api/docs/pricing', asOf: '2026-11-07', rates: { cacheWrite: 5 },
    });
});
